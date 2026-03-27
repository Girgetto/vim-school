# nvim-school Design Spec

**Date:** 2026-03-27
**Goal:** A modular Neovim learning path with exercises and explanations to help developers code at max speed.

---

## Context

Empty repo. Clean slate. The learning path should be usable by anyone regardless of starting level.

---

## Requirements

- **Structure:** Flat numbered module folders — one topic per folder, fully standalone
- **Format per module:** `README.md` (theory + cheatsheet) + `exercise.ts` (hands-on practice)
- **Language:** TypeScript/JavaScript for all exercise files (realistic code)
- **Navigation:** Modular — pick any topic independently, not forced linear
- **Exercises:** `// TASK:` comments in exercise files, `// SOLUTION:` immediately after each task block
- **Task count:** Each `exercise.ts` contains 6–10 numbered tasks, covering both isolated command use and combined-command patterns
- **TypeScript setup:** A `tsconfig.json` and `package.json` are included at the repo root so LSP (e.g., `ts_ls`) works out of the box — required for module 10. Minimal content:
  - `tsconfig.json`: `{ "compilerOptions": { "target": "ES2020", "module": "ESNext", "strict": true }, "include": ["**/*.ts"] }`
  - `package.json`: `{ "name": "nvim-school", "version": "1.0.0", "devDependencies": { "typescript": "^5.0.0" } }`

---

## Repo Structure

```
nvim-school/
  README.md                  ← index/map of all modules
  package.json               ← minimal TS project so LSP works
  tsconfig.json
  01-motions/
    README.md
    exercise.ts
  02-operators/
    README.md
    exercise.ts
  03-text-objects/
    README.md
    exercise.ts
  04-visual-mode/
    README.md
    exercise.ts
  05-search-and-replace/
    README.md
    exercise.ts
  06-jumps-and-marks/
    README.md
    exercise.ts
  07-registers/
    README.md
    exercise.ts
  08-macros/
    README.md
    exercise.ts
  09-splits-and-tabs/
    README.md
    exercise.ts
    exercise-b.ts            ← navigation target only; contains realistic TS code but no TASK comments
  10-coding-workflow/
    README.md
    exercise.ts
```

---

## Module README Template

```markdown
# [Topic Name]

## Why this matters
One paragraph on why this skill speeds up coding.

## Core commands
| Command | What it does |
|---------|-------------|
| ...     | ...         |

## Tips & patterns
2-3 non-obvious tricks (e.g., combining operators with text objects)

## Practice
Open exercise.ts and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
```

---

## exercise.ts Template

- Realistic TypeScript code (functions, objects, imports)
- 6–10 numbered `// TASK:` comments with specific instructions and the target command
- Each `// SOLUTION N:` comment placed immediately after the code block it refers to (collocated, not at the end of the file), separated by a blank line — so a learner can check one solution without spoiling the next task

Example (from `03-text-objects/exercise.ts`):
```ts
// TASK 1: Use `ciw` to rename `getUserData` to `fetchUser`
function getUserData(id: string) {
  const result = await fetch(`/api/users/${id}`)
  return result.json()
}
// SOLUTION 1: ciw then type fetchUser

// TASK 2: Use `da{` to delete the entire function body above
// SOLUTION 2: position cursor inside the braces, then da{
```

---

## Root README Structure

```markdown
# nvim-school

Modular exercises to code at max speed in Neovim.
Pick any topic — each module is self-contained. Do them in any order.

## Modules

| # | Topic | Key skills |
|---|-------|-----------|
| 01 | Motions | h/j/k/l, w/b/e, f/t, 0/$ |
| 02 | Operators | d/c/y/>, =, combined with motions |
| 03 | Text Objects | iw/aw, i{/a{, i"/a", it/at |
| 04 | Visual Mode | v/V/^V, selecting + acting |
| 05 | Search & Replace | /, ?, *, :%s, cgn |
| 06 | Jumps & Marks | Ctrl-o/i, m/\`, '', g;/g,, % |
| 07 | Registers | "ayy, "ap, :reg, clipboard |
| 08 | Macros | qa, @a, @@, recursive macros |
| 09 | Splits & Tabs | :sp/:vs, Ctrl-w moves, :tabnew |
| 10 | Coding Workflow | LSP (gd/gr/K), quickfix, diagnostics |

## How to use

cd into any module folder and open the exercise file:
  cd 03-text-objects && nvim exercise.ts

For module 09 (splits & tabs), open both exercise files:
  cd 09-splits-and-tabs && nvim exercise.ts exercise-b.ts
```

---

## Module 06 — Jumps & Marks (key skills clarification)

Module 06 covers native Vim jump commands only — no LSP required:
- `Ctrl-o` / `Ctrl-i` — jump back/forward through jump list
- `m{a-z}` / `` `{a-z} `` — set and jump to marks
- `''` — jump to last position before a jump
- `g;` / `g,` — navigate through change list
- `%` — jump to matching bracket/brace

LSP-based jumps (`gd` go-to-definition, `gi` go-to-implementation, `gr` references) are covered exclusively in module 10.

---

## Out of Scope

- Plugin-specific configuration (LazyVim, kickstart, etc.)
- Neovim config / Lua scripting
- Git integration (fugitive, etc.)
- Testing workflows
