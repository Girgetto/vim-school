# 05 — Search & Replace

## Why this matters
Search and replace is something you do dozens of times a session — renaming variables, fixing typos, updating values. Vim's `:%s` is fast but `cgn` is even faster for selective replacements: find, change once, then `.` to apply the same change to each subsequent match one at a time.

## Core commands

| Command | What it does |
|---------|-------------|
| `/{pattern}` | Search forward |
| `?{pattern}` | Search backward |
| `n` | Jump to next match |
| `N` | Jump to previous match |
| `*` | Search for word under cursor (forward) |
| `#` | Search for word under cursor (backward) |
| `:%s/old/new/g` | Replace all in file |
| `:%s/old/new/gc` | Replace all, confirm each |
| `:s/old/new/g` | Replace all on current line |
| `cgn` | Change next match (then use `.` to repeat) |
| `:noh` | Clear search highlight |

## Tips & patterns

1. **`*` + `cgn` + `.` = surgical rename.** Press `*` on a word to search for it, press `cgn` to change the first match, type the replacement, press `<Esc>`, then press `.` for each subsequent match you want to change. Skip matches by pressing `n` instead of `.`.
2. **`\v` for very magic mode.** In a pattern, `\v` means most special characters don't need escaping: `\v(foo|bar)` instead of `\(foo\|bar\)`.
3. **`:%s/old/new/gc` for safety.** The `c` flag asks for confirmation on each replacement — useful when you're not sure a global replace is safe.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
