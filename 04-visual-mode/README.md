# 04 — Visual Mode

## Why this matters
Visual mode lets you select text and then act on it — indent, delete, replace, reformat. Characterwise visual (`v`) is for small selections. Linewise visual (`V`) is for whole lines. Block visual (`Ctrl-V`) is for columns — invaluable for adding or removing a prefix from multiple lines at once.

## Core commands

| Command | What it does |
|---------|-------------|
| `v` | Enter characterwise visual mode |
| `V` | Enter linewise visual mode |
| `Ctrl-V` | Enter blockwise (column) visual mode |
| `o` | Swap cursor to other end of selection |
| `gv` | Reselect last visual selection |
| `~` | Toggle case of selection |
| `u` | Lowercase selection |
| `U` | Uppercase selection |
| `>` | Indent selection |
| `<` | Dedent selection |
| `=` | Auto-indent selection |
| `d` | Delete selection |
| `c` | Change selection (delete + insert) |
| `y` | Yank selection |
| `:norm {cmd}` | Run normal command on each selected line |
| `Ctrl-V` + `I` | Insert at start of each selected line (block insert) |
| `Ctrl-V` + `A` | Append at end of each selected line |

## Tips & patterns

1. **`Ctrl-V` + `I` for multi-line prefix.** Select a column block, press `I`, type your prefix (e.g. `// `), press `<Esc>` — all lines get the prefix.
2. **`gv` to reapply after a mistake.** If you indent and need to indent more, press `gv` to reselect the last visual selection, then `>` again.
3. **`o` to extend from the other end.** While in visual mode, `o` moves the cursor to the other end of the selection so you can adjust where it starts without leaving visual mode.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
