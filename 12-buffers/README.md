# 12 — Buffers

## Why this matters
A *buffer* is an in-memory copy of a file. A *window* is a viewport onto a buffer. A *tab* is a layout of windows. Most Vim users conflate these and end up relying on splits for everything — which gets cluttered fast. Once you treat buffers as your file list and windows as temporary viewports, you can keep your layout clean while having dozens of files open and switching between them in two keystrokes.

## Core commands

| Command | What it does |
|---------|-------------|
| `:ls` | List all open buffers (with status flags) |
| `:bn` / `:bp` | Next / previous buffer |
| `:b {name}` | Jump to buffer by partial name (tab-completes) |
| `:b#` | Jump to the alternate (last-used) buffer |
| `Ctrl-^` | Same as `:b#` — fastest way to toggle two files |
| `:bd` | Delete (close) current buffer |
| `:e {file}` | Open a file into a new buffer |
| `:wall` | Write all modified buffers |
| `:{range}bufdo {cmd}` | Run a command across all (or ranged) buffers |

## Tips & patterns

1. **`Ctrl-^` is your two-file toggle.** Editing a test file and its implementation? `Ctrl-^` flips between the two instantly — faster than any split workflow.
2. **`:b <Tab>` completes by filename.** Type `:b user<Tab>` to cycle through all buffers whose path contains "user". No need to remember buffer numbers.
3. **`:bufdo %s/old/new/g | w` for project-wide rename.** Applies a substitution to every open buffer and saves. More surgical than a grep-replace when you only want to touch already-open files.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
