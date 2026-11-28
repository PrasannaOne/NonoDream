import {calculateClues, createRng, solveLogically} from '../web-port/puzzle-engine.js';
function masks(length, clues) {
 const out=[];
 const runs=clues[0]===0?[]:clues;
 function rec(i,start,mask){ if(i===runs.length){out.push(mask);return;} let tail=runs.slice(i).reduce((a,b)=>a+b,0)+(runs.length-i-1); for(let s=start;s<=length-tail;s++) rec(i+1,s+runs[i]+1,mask|(((1<<runs[i])-1)<<s)); }
 if(!runs.length)return [0]; rec(0,0,0); return out;
}
function tryFour(clues, board, h,w, budget=50000){
 let checks=0;
 const rows=clues.rows.map((clue,r)=>masks(w,clue).filter(m=>board[r].every((v,c)=>v===-1||v===Number(!!(m&(1<<c))))));
 const cols=clues.columns.map((clue,c)=>masks(h,clue).filter(m=>board.every((row,r)=>row[c]===-1||row[c]===Number(!!(m&(1<<r))))));
 function axis(primary,perp,count){
  for(let a=0;a<primary.length-3;a++)for(let b=a+1;b<primary.length-2;b++)for(let c=b+1;c<primary.length-1;c++)for(let d=c+1;d<primary.length;d++){
   const ds=[primary[a],primary[b],primary[c],primary[d]];
   if(ds.some(x=>!x.length||x.length>7))continue;
   const combos=ds.reduce((x,y)=>x*y.length,1);
   if(combos*count>budget-checks) return null;
   const support=perp.map(domain=>{let states=0;for(const m of domain){let s=0;for(let k=0;k<4;k++)s|=Number(!!(m&(1<<[a,b,c,d][k])))<<k;states|=1<<s;}return states;});
   const viable=[new Set(),new Set(),new Set(),new Set()];
   for(const x of ds[0])for(const y of ds[1])for(const z of ds[2])for(const q of ds[3]){
    let ok=true;for(let cross=0;cross<count;cross++){checks++;let state=Number(!!(x&(1<<cross)))|(Number(!!(y&(1<<cross)))<<1)|(Number(!!(z&(1<<cross)))<<2)|(Number(!!(q&(1<<cross)))<<3);if(!(support[cross]&(1<<state))){ok=false;break;}}
    if(ok)[x,y,z,q].forEach((m,i)=>viable[i].add(m));
   }
   if(viable.some(s=>!s.size))continue;
   const removed=ds.map((dom,i)=>dom.filter(m=>viable[i].has(m)));
   const forced=[];
   for(let i=0;i<4;i++)for(let off=0;off<(primary===rows?w:h);off++){
    const val=Number(!!(removed[i][0]&(1<<off)));
    if(removed[i].every(m=>Number(!!(m&(1<<off)))===val)){
     const cell=primary===rows?{r:[a,b,c,d][i],c:off,v:val}:{r:off,c:[a,b,c,d][i],v:val};
     if(board[cell.r][cell.c]===-1)forced.push(cell);
    }
   }
   if(forced.length)return {forced, lines:[a,b,c,d],checks,domainSizes:ds.map(x=>x.length), removed:ds.map((x,i)=>x.length-removed[i].length)};
  }
  return false;
 }
 return axis(rows,cols,w)||axis(cols,rows,h)||false;
}
const rng=createRng('nonodream-four-line-search-v1');
for(let i=0;i<20000;i++){
 const n=5+(i%11); const sol=Array.from({length:n},()=>Array.from({length:n},()=>rng()<0.48)); const clues=calculateClues(sol);
 const board=sol.map(row=>row.map(v=>rng()<0.10?Number(v):-1));
 const result=solveLogically(clues,n,n,{initialBoard:board,maxThreeLineChecks:50000,maxPairedLineChecks:0,maxContradictionProbes:0,maxForcingPairProbes:0,maxLinePatternProbes:0});
 if(result.status==='contradiction')continue;
 const found=tryFour(clues,result.board,n,n,50000);
 if(found){console.log(JSON.stringify({i,n,solution:sol,clues,initialBoard:board,threeLineBoard:result.board,threeLineStatus:result.status,found},null,2));process.exit(0);}
 if(i%1000===0)console.error('searched',i);
}
console.log('NO_FIXTURE');
