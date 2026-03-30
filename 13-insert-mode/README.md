# 13 — Insert mode shortcuts

## Why this matters
Most Vim users treat Insert mode as a dumb typing zone and escape to Normal mode for every small correction. That's slow. Insert mode has its own set of shortcuts that let you delete a word, paste a register, run a single Normal-mode motion, or adjust indentation — all without leaving Insert mode. Using these cuts down on the constant `<Esc>` → action → `i` cycle that slows down editing flow.

## Core commands

| Command | What it does |
|---------|-------------|
| `Ctrl-w` | Delete the word before the cursor |
| `Ctrl-u` | Delete all characters back to line start |
| `Ctrl-r {reg}` | Insert the contents of `{reg}` (e.g. `Ctrl-r "` pastes clipboard) |
| `Ctrl-r =` | Insert the result of an expression (e.g. `Ctrl-r = 3*7 <Enter>`) |
| `Ctrl-o {motion}` | Execute one Normal-mode command then return to Insert |
| `Ctrl-t` | Indent current line one level (while in Insert) |
| `Ctrl-d` | Dedent current line one level (while in Insert) |
| `Ctrl-a` | Insert the text from the last Insert session again |
| `Ctrl-n` / `Ctrl-p` | Next / previous keyword completion |

## Tips & patterns

1. **`Ctrl-o` for one-shot Normal moves.** Made a typo two words back? `Ctrl-o b` jumps back one word, fix it, and you're back in Insert — no `<Esc>` needed.
2. **`Ctrl-r "` pastes without leaving Insert.** After a `yiw` yank, re-enter Insert mode and `Ctrl-r "` drops the yanked text right where your cursor is.
3. **`Ctrl-r =` is a calculator.** Type `Ctrl-r = 1024 * 8 <Enter>` and `8192` appears inline — great for constants and byte calculations in code.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
