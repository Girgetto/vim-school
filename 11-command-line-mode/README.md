# 11 — Command-line mode

## Why this matters
The `:` command line is where Vim's real power lives. Ranges let you act on arbitrary line sets without selecting them. `:g` and `:v` let you run any command on every line that matches (or doesn't match) a pattern — collapsing multi-step find-and-fix workflows into a single command. `:norm` lets you replay Normal-mode keystrokes across a range. Mastering these transforms editing from character-by-character work into bulk transformations.

## Core commands

| Command | What it does |
|---------|-------------|
| `:{range}` | Restrict the next command to a range of lines |
| `.` | Current line (as range) |
| `$` | Last line (as range) |
| `%` | All lines (shorthand for `1,$`) |
| `1,5` | Lines 1 through 5 |
| `'<,'>` | Visual selection (inserted automatically) |
| `:g/pattern/cmd` | Run `cmd` on every line matching `pattern` |
| `:v/pattern/cmd` | Run `cmd` on every line NOT matching `pattern` |
| `:norm {keys}` | Execute Normal-mode keys on each line in range |
| `q:` | Open command history window (edit & re-run) |
| `Ctrl-f` | Open command history window from command line |

## Tips & patterns

1. **`:g/TODO/d` is instant bulk delete.** Any line containing "TODO" is deleted in one command — no macro, no visual selection needed.
2. **`:%norm I// ` comments out every line.** `I` in Normal mode inserts at line start. Combine with a range to comment a block without visual mode.
3. **`q:` for command history.** After entering `q:` you get a buffer of your past commands — navigate with `j/k`, edit them, press `<Enter>` to run. Great for iterating on complex substitutions.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
