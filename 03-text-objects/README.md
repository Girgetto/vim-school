# 03 — Text Objects

## Why this matters
Text objects let you operate on semantic units — the word under the cursor, the string in quotes, the block inside braces — without having to position the cursor precisely at the start or end. `ci"` changes what's inside quotes from anywhere inside them. `da{` deletes an entire block including its braces. This is where Vim editing starts to feel like magic.

## Core commands

| Command | What it does |
|---------|-------------|
| `iw` | Inner word (no surrounding spaces) |
| `aw` | A word (includes surrounding space) |
| `i"` `i'` `` i` `` | Inner string (contents only) |
| `a"` `a'` `` a` `` | A string (includes delimiters) |
| `i(` or `ib` | Inner parentheses |
| `a(` or `ab` | A parentheses pair (includes parens) |
| `i{` or `iB` | Inner curly braces |
| `a{` or `aB` | A curly brace block (includes braces) |
| `i[` | Inner square brackets |
| `a[` | A square bracket pair (includes brackets) |
| `it` | Inner HTML/JSX tag |
| `at` | A tag (includes opening and closing tags) |

Prefix any text object with `d`, `c`, `y`, `v`, `>`, `=`, etc.

## Tips & patterns

1. **`ci"` is the most used combo.** Change the contents of a string without touching the quotes. Works from anywhere inside the string.
2. **`da{` vs `di{`.** `di{` deletes the contents and leaves the braces. `da{` deletes the contents and the braces too. Choose based on whether you want to keep the delimiters.
3. **Text objects work across lines.** `ci{` on a multi-line block selects everything inside the braces, regardless of how many lines.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
