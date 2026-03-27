# 02 — Operators

## Why this matters
Operators are verbs: delete, change, yank (copy). Motions are nouns: word, line, end of line. Combine them and you get a language for editing. `dw` = delete word. `c$` = change to end of line. `y3j` = yank 3 lines down. Once this clicks, editing stops feeling like typing and starts feeling like thinking.

## Core commands

| Command | What it does |
|---------|-------------|
| `d{motion}` | Delete (cut) |
| `dd` | Delete current line |
| `D` | Delete from cursor to end of line |
| `c{motion}` | Change (delete + enter insert mode) |
| `cc` | Change entire line |
| `C` | Change from cursor to end of line |
| `y{motion}` | Yank (copy) |
| `yy` | Yank current line |
| `p` | Paste after cursor |
| `P` | Paste before cursor |
| `>{motion}` | Indent |
| `<{motion}` | Dedent |
| `={motion}` | Auto-indent |
| `u` | Undo |
| `Ctrl-r` | Redo |
| `.` | Repeat last change |

## Tips & patterns

1. **`.` is your most powerful key.** Make a change, then repeat it with `.` anywhere else. `ciwfoo<Esc>` then `.` on any word replaces it with "foo".
2. **`D` and `C` are shortcuts for `d$` and `c$`.** Learn them — they come up constantly.
3. **`dd` + `p` = move line down. `dd` + `P` = move line up.** No visual selection needed.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
