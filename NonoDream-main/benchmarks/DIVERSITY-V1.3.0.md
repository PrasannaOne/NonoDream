# NonoDream v1.3.0 · Long-journey diversity diagnostics

The sequential solution-pattern benchmark generated **132/132 puzzles**: twelve successive puzzles at each of the eleven supported sizes (5×5–15×15), using a rolling history of 32 canonical solution signatures. It recorded zero exact symmetry-equivalent repeats, zero near-repeat violations and zero generation failures.

The history is local and bounded. It recognises exact rotated/reflected versions of the same binary solution and a conservative near-repeat band on larger grids. It does not classify objects, themes or semantic content. This is intentionally a conventional Nonogram game.

A zero-violation result on a 132-puzzle seeded run is a regression signal, not proof that no repetitive experience can ever occur. The current 32-puzzle window means older solutions can eventually reappear. Run `npm run bench:diversity`.
