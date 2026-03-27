# 01 — Motions

## Why this matters
Every editing command starts with getting the cursor to the right place. If you reach for the arrow keys or click with the mouse, you're paying a tax on every edit. Vim motions let you think in terms of words, lines, and characters — and jump there instantly.

## Core commands

| Command | What it does |
|---------|-------------|
| `h` `j` `k` `l` | Left / down / up / right |
| `w` | Forward to start of next word |
| `W` | Forward to start of next WORD (space-delimited) |
| `b` | Backward to start of current/previous word |
| `e` | Forward to end of current/next word |
| `0` | Start of line |
| `^` | First non-blank character of line |
| `$` | End of line |
| `gg` | Top of file |
| `G` | Bottom of file |
| `{N}G` | Jump to line N |
| `f{char}` | Jump forward to next occurrence of char on line |
| `F{char}` | Jump backward to previous occurrence of char on line |
| `t{char}` | Jump forward to just before char |
| `T{char}` | Jump backward to just after char |
| `;` | Repeat last f/F/t/T forward |
| `,` | Repeat last f/F/t/T backward |
| `{N}{motion}` | Repeat motion N times (e.g. `3w` = 3 words forward) |

## Tips & patterns

1. **Count + motion is faster than repeating.** `5j` moves down 5 lines; `3w` jumps 3 words. Count before the motion.
2. **`f` and `;` are your inline search.** Instead of `llllll` to reach a `(`, type `f(`. Then `;` to jump to the next one.
3. **`0` vs `^`.** `0` always goes to column 1. `^` goes to the first non-blank character — usually what you want for indented code.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
