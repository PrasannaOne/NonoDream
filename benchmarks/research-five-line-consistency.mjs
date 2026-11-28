import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';
import { countSolutionsIndependentlyDetailed } from './independent-row-mask-oracle.js';

function getMasks(length, clue) {
  const result = [];
  if (clue.length === 1 && clue[0] === 0) return [0];
  const runs = clue;
  function place(index, start, mask) {
    if (index === runs.length) { result.push(mask); return; }
    const remaining = runs.slice(index).reduce((sum, value) => sum + value, 0) + (runs.length - index - 1);
    for (let offset = start; offset <= length - remaining; offset++) {
      const runMask = ((1 << runs[index]) - 1) << offset;
      place(index + 1, offset + runs[index] + 1, mask | runMask);
    }
  }
  place(0, 0, 0);
  return result;
}
const maskCache = new Map();
function masksFor(length, clue) {
  const key = `${length}:${clue.join(',')}`;
  if (!maskCache.has(key)) maskCache.set(key, getMasks(length, clue));
  return maskCache.get(key);
}
function domainsFor(clues, board, n) {
  const rows = clues.rows.map((clue, r) => masksFor(n, clue).filter(mask => board[r].every((value, c) => value < 0 || Number(Boolean(mask & (1 << c))) === value)));
  const cols = clues.columns.map((clue, c) => masksFor(n, clue).filter(mask => board.every((row, r) => row[c] < 0 || Number(Boolean(mask & (1 << r))) === row[c])));
  return { rows, cols };
}
function chooseFive(primary, perpendicular, perpendicularCount, axis, budget, maxDomainSize, board) {
  const count = primary.length;
  let checks = 0;
  for (let a=0; a<count-4; a++) for (let b=a+1; b<count-3; b++) for (let c=b+1; c<count-2; c++) for (let d=c+1; d<count-1; d++) for (let e=d+1; e<count; e++) {
    const indices = [a,b,c,d,e];
    const domains = indices.map(index => primary[index]);
    if (domains.some(domain => !domain.length || domain.length > maxDomainSize)) continue;
    const combinations = domains.reduce((product, domain) => product * domain.length, 1);
    const worstCase = combinations * perpendicularCount;
    if (worstCase > budget - checks) continue;
    const support = perpendicular.map(domain => {
      const states = new Set();
      for (const mask of domain) {
        let state = 0;
        for (let bit=0; bit<5; bit++) if (mask & (1 << indices[bit])) state |= 1 << bit;
        states.add(state);
      }
      return states;
    });
    const viable = Array.from({length:5}, () => new Set());
    for (const x0 of domains[0]) for (const x1 of domains[1]) for (const x2 of domains[2]) for (const x3 of domains[3]) for (const x4 of domains[4]) {
      const values = [x0,x1,x2,x3,x4];
      let ok = true;
      for (let crossing=0; crossing<perpendicularCount; crossing++) {
        checks++;
        let state = 0;
        for (let bit=0; bit<5; bit++) if (values[bit] & (1 << crossing)) state |= 1 << bit;
        if (!support[crossing].has(state)) { ok = false; break; }
      }
      if (ok) for (let bit=0; bit<5; bit++) viable[bit].add(values[bit]);
    }
    if (viable.some(set => !set.size)) continue;
    const next = domains.map((domain, bit) => domain.filter(mask => viable[bit].has(mask)));
    const removed = domains.map((domain, bit) => domain.length - next[bit].length);
    const totalRemoved = removed.reduce((sum, n) => sum+n, 0);
    if (!totalRemoved) continue;
    const forced=[];
    for (let bit=0; bit<5; bit++) {
      const line = indices[bit];
      const lineLength = axis === 'rows' ? perpendicularCount : count;
      for (let offset=0; offset<lineLength; offset++) {
        const value = Number(Boolean(next[bit][0] & (1 << offset)));
        if (next[bit].every(mask => Number(Boolean(mask & (1 << offset))) === value)) {
          const cell = axis === 'rows' ? {row:line,col:offset,value} : {row:offset,col:line,value};
          if (board[cell.row][cell.col] === -1) forced.push(cell);
        }
      }
    }
    if (!forced.length) continue;
    return {axis,lines:indices,domainSizes:domains.map(d=>d.length),removed, totalRemoved, forced, checks,worstCase};
  }
  return {none:true,checks};
}
function findFive(clues, board, n, budget=50000, maxDomainSize=7) {
  const {rows,cols}=domainsFor(clues,board,n);
  const row=chooseFive(rows,cols,n,'rows',budget,maxDomainSize,board);
  if (row && !row.none) return row;
  const col=chooseFive(cols,rows,n,'columns',budget-(row?.checks||0),maxDomainSize,board);
  if (col && !col.none) return col;
  return {none:true,rowChecks:row?.checks||0,columnChecks:col?.checks||0};
}

const rng = createRng('nonodream-five-line-random-research-v2');
const summary = {samples:0,stalledAfterFour:0,checkedFive:0,withFreshForced:0,ambiguous:0,uniqueConfirmed:0};
const started = performance.now();
for (let index=0; index<50000; index++) {
  const size = [8,9,10][index % 3];
  const density = [0.25,0.30,0.35,0.42,0.48,0.54,0.60,0.66,0.72,0.78][Math.floor(index/3)%10];
  const knownRate = [0.00,0.03,0.06,0.10,0.15,0.22,0.30,0.40][Math.floor(index/30)%8];
  const solution = Array.from({length:size},()=>Array.from({length:size},()=>rng()<density));
  const clues = calculateClues(solution);
  const initialBoard = solution.map(row=>row.map(value=>rng()<knownRate?Number(value):-1));
  const four = solveLogically(clues,size,size,{initialBoard,maxThreeLineChecks:50000,maxFourLineChecks:50000,includeTrace:false});
  summary.samples++;
  if (four.status !== 'stalled') continue;
  summary.stalledAfterFour++;
  const found = findFive(clues,four.board,size,50000,7);
  summary.checkedFive++;
  if (found.none) continue;
  summary.withFreshForced++;
  const exact = countSolutionsIndependentlyDetailed(clues,size,size,2,500_000,null);
  if (exact.exhausted || exact.count !== 1) { summary.ambiguous++; continue; }
  summary.uniqueConfirmed++;
  const opposite = [];
  for (const cell of found.forced) {
    const assumed = four.board.map(row=>row.slice());
    assumed[cell.row][cell.col] = 1-cell.value;
    const proof = countSolutionsIndependentlyDetailed(clues,size,size,1,500_000,assumed);
    opposite.push({cell:[cell.row,cell.col,cell.value],count:proof.count,exhausted:proof.exhausted,nodes:proof.nodes});
    if (proof.exhausted || proof.count !== 0) throw new Error('Independent oracle did not prove a five-line forced value.');
  }
  console.log(JSON.stringify({index,size,density,knownRate,solution,clues,initialBoard,fourLineBoard:four.board,fourLineStatus:four.status,fourLineChecks:four.fourLineChecks,fourLinePatternRemovals:four.fourLinePatternRemovals,fourLineBudgetExhausted:four.proofBudgetExhausted,fiveLine:found,independentExact:{count:exact.count,nodes:exact.nodes,orientation:exact.orientation},opposite},null,2));
  console.error('SUMMARY '+JSON.stringify({...summary,elapsedMs:Math.round(performance.now()-started)}));
  process.exit(0);
}
console.error('SUMMARY '+JSON.stringify({...summary,elapsedMs:Math.round(performance.now()-started)}));
