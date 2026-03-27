# nvim-school Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a modular Neovim learning path with 10 standalone topic modules, each containing a theory README and hands-on TypeScript exercise file.

**Architecture:** Flat numbered module folders at repo root. Each module is self-contained with no dependencies on other modules. Root README serves as the index/map. A minimal TypeScript project at root enables LSP for module 10.

**Tech Stack:** Markdown, TypeScript (exercise files only — no compilation needed, just LSP support)

---

## File Map

| File | Purpose |
|------|---------|
| `README.md` | Root index — module table + how-to-use |
| `package.json` | Minimal TS project for LSP |
| `tsconfig.json` | TS config for LSP |
| `01-motions/README.md` | Motions theory + cheatsheet |
| `01-motions/exercise.ts` | Motions hands-on tasks |
| `02-operators/README.md` | Operators theory + cheatsheet |
| `02-operators/exercise.ts` | Operators hands-on tasks |
| `03-text-objects/README.md` | Text objects theory + cheatsheet |
| `03-text-objects/exercise.ts` | Text objects hands-on tasks |
| `04-visual-mode/README.md` | Visual mode theory + cheatsheet |
| `04-visual-mode/exercise.ts` | Visual mode hands-on tasks |
| `05-search-and-replace/README.md` | Search & replace theory + cheatsheet |
| `05-search-and-replace/exercise.ts` | Search & replace hands-on tasks |
| `06-jumps-and-marks/README.md` | Jumps & marks theory + cheatsheet |
| `06-jumps-and-marks/exercise.ts` | Jumps & marks hands-on tasks |
| `07-registers/README.md` | Registers theory + cheatsheet |
| `07-registers/exercise.ts` | Registers hands-on tasks |
| `08-macros/README.md` | Macros theory + cheatsheet |
| `08-macros/exercise.ts` | Macros hands-on tasks |
| `09-splits-and-tabs/README.md` | Splits & tabs theory + cheatsheet |
| `09-splits-and-tabs/exercise.ts` | Splits & tabs hands-on tasks |
| `09-splits-and-tabs/exercise-b.ts` | Navigation target (no TASK comments) |
| `10-coding-workflow/README.md` | Coding workflow theory + cheatsheet |
| `10-coding-workflow/exercise.ts` | Coding workflow hands-on tasks |

---

## Task 1: Repo Foundation

**Files:**
- Create: `README.md`
- Create: `package.json`
- Create: `tsconfig.json`

- [ ] **Step 1: Create root README.md**

```markdown
# nvim-school

Modular exercises to code at max speed in Neovim.
Pick any topic — each module is self-contained. Do them in any order.

## Modules

| # | Topic | Key skills |
|---|-------|-----------|
| 01 | [Motions](01-motions/README.md) | h/j/k/l, w/b/e, f/t, 0/$ |
| 02 | [Operators](02-operators/README.md) | d/c/y/>, =, combined with motions |
| 03 | [Text Objects](03-text-objects/README.md) | iw/aw, i{/a{, i"/a", it/at |
| 04 | [Visual Mode](04-visual-mode/README.md) | v/V/^V, selecting + acting |
| 05 | [Search & Replace](05-search-and-replace/README.md) | /, ?, *, :%s, cgn |
| 06 | [Jumps & Marks](06-jumps-and-marks/README.md) | Ctrl-o/i, m/`, '', g;/g,, % |
| 07 | [Registers](07-registers/README.md) | "ayy, "ap, :reg, clipboard |
| 08 | [Macros](08-macros/README.md) | qa, @a, @@, recursive macros |
| 09 | [Splits & Tabs](09-splits-and-tabs/README.md) | :sp/:vs, Ctrl-w moves, :tabnew |
| 10 | [Coding Workflow](10-coding-workflow/README.md) | LSP (gd/gr/K), quickfix, diagnostics |

## How to use

cd into any module folder and open the exercise file:

```bash
cd 03-text-objects && nvim exercise.ts
```

For module 09 (splits & tabs), open both exercise files:

```bash
cd 09-splits-and-tabs && nvim exercise.ts exercise-b.ts
```
```

- [ ] **Step 2: Create package.json**

```json
{
  "name": "nvim-school",
  "version": "1.0.0",
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
```

- [ ] **Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "strict": true
  },
  "include": ["**/*.ts"]
}
```

- [ ] **Step 4: Commit**

```bash
git init
git add README.md package.json tsconfig.json
git commit -m "feat: init repo with root README and TS config"
```

---

## Task 2: Module 01 — Motions

**Files:**
- Create: `01-motions/README.md`
- Create: `01-motions/exercise.ts`

- [ ] **Step 1: Create 01-motions/README.md**

```markdown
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
```

- [ ] **Step 2: Create 01-motions/exercise.ts**

```typescript
// nvim-school — Module 01: Motions
// Open this file in Neovim and complete the tasks below.
// Each TASK tells you which command to use. Check the SOLUTION to verify.

import { readFileSync } from "fs";
import { join } from "path";

// ─────────────────────────────────────────────
// TASK 1: Use `$` to jump to the end of this comment line, then `0` to return.
// SOLUTION 1: Press `$` — cursor jumps to the last character. Press `0` to go back to column 1.

function processUserData(userId: string, options: { timeout: number; retries: number }) {
  // TASK 2: Use `w` repeatedly (or `3w`) to move from `processUserData` to `options`.
  // SOLUTION 2: Starting on `processUserData`, press `3w` to land on `options`.

  const filePath = join("/var/data", userId, "profile.json");
  const raw = readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

// TASK 3: Use `f(` to jump to the opening parenthesis on the function line above.
// SOLUTION 3: Press `f(` from anywhere on the `function processUserData(` line.

const endpoints = {
  users: "/api/v1/users",
  products: "/api/v1/products",
  orders: "/api/v1/orders",
  invoices: "/api/v1/invoices",
  payments: "/api/v1/payments",
};

// TASK 4: Use `G` to jump to the bottom of the file, then `gg` to return to the top.
// SOLUTION 4: Press `G` — jumps to last line. Press `gg` — jumps to first line.

// TASK 5: Use `{N}G` to jump directly to line 30 of this file.
// SOLUTION 5: Press `30G` — cursor jumps to line 30.

async function fetchEndpoint(name: keyof typeof endpoints, params: Record<string, string>) {
  const base = endpoints[name];
  const query = new URLSearchParams(params).toString();
  const url = query ? `${base}?${query}` : base;

  // TASK 6: Use `f"` then `;` to jump between the three string literals on the lines above.
  // SOLUTION 6: Press `f"` to land on the first `"`, then `;` to jump to the next, `;` again for the third.

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

// TASK 7: Use `^` to jump to the first non-blank character on the indented `const base` line.
// SOLUTION 7: Move to the `const base` line, press `^` — lands on `c` of `const`.

function buildConfig(env: "development" | "staging" | "production") {
  const configs = {
    development: { debug: true,  logLevel: "verbose", apiUrl: "http://localhost:3000" },
    staging:     { debug: false, logLevel: "info",    apiUrl: "https://staging.example.com" },
    production:  { debug: false, logLevel: "error",   apiUrl: "https://api.example.com" },
  };
  return configs[env];
}

// TASK 8: Use `t,` to jump just before the first comma inside the `buildConfig` call below.
// Then use `;` to jump to the next comma.
// SOLUTION 8: Press `t,` — cursor lands on the character before `,`. Press `;` to jump to next `,`.

const config = buildConfig("development");
const result = fetchEndpoint("users", { page: "1", limit: "20" });
```

- [ ] **Step 3: Commit**

```bash
git add 01-motions/
git commit -m "feat: add module 01 — motions"
```

---

## Task 3: Module 02 — Operators

**Files:**
- Create: `02-operators/README.md`
- Create: `02-operators/exercise.ts`

- [ ] **Step 1: Create 02-operators/README.md**

```markdown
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
```

- [ ] **Step 2: Create 02-operators/exercise.ts**

```typescript
// nvim-school — Module 02: Operators
// Open this file in Neovim and complete the tasks below.

type UserRole = "admin" | "editor" | "viewer";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  // TASK 1: Use `dd` to delete this comment line.
  // SOLUTION 1: Position cursor on the line above this one, press `dd`.
  updatedAt: Date;
}

// TASK 2: Use `D` to delete from the `TODO` word to end of line on the next line.
// Keep the leading `//` — just delete from `TODO` onwards.
// TODO: remove this after migration is complete and tests are green

function getUser(id: string): User | null {
  // TASK 3: Use `C` to change the return statement below to `return null;`
  return { id, name: "placeholder", email: "placeholder@example.com", role: "viewer", createdAt: new Date(), updatedAt: new Date() };
  // SOLUTION 3: Move cursor to `return`, press `C`, type `return null;`, press `<Esc>`.
}

const userCache = new Map<string, User>();
const sessionCache = new Map<string, string>();
const tokenCache = new Map<string, string>();

// TASK 4: Use `yy` to copy the `userCache` line, then `p` to paste it below the `tokenCache` line.
// SOLUTION 4: Move to `userCache` line, press `yy`, move to `tokenCache` line, press `p`.

function updateUser(id: string, patch: Partial<User>): void {
  const user = userCache.get(id);
  if (!user) return;
  const updated = { ...user, ...patch, updatedAt: new Date() };
  userCache.set(id, updated);
}

// TASK 5: Use `>>` to indent the block below by one level (it was accidentally dedented).
// SOLUTION 5: Select the 3 lines with `3>>` or visually select and press `>`.
const defaults = {
role: "viewer" as UserRole,
createdAt: new Date(),
};

// TASK 6: Use `dw` to delete the word `redundant` from the comment below (including the trailing space).
// Leave the rest of the comment intact.
// This function is redundant and should be removed after the refactor.
// SOLUTION 6: Position cursor on `redundant`, press `dw`.

function deleteUser(id: string): boolean {
  // TASK 7: Use `.` to repeat the delete after making the first deletion.
  // First use `dw` to delete `userCache` on the line below, then move to `sessionCache` and press `.`
  userCache.delete(id);
  sessionCache.delete(id);
  tokenCache.delete(id);
  return true;
}
```

- [ ] **Step 3: Commit**

```bash
git add 02-operators/
git commit -m "feat: add module 02 — operators"
```

---

## Task 4: Module 03 — Text Objects

**Files:**
- Create: `03-text-objects/README.md`
- Create: `03-text-objects/exercise.ts`

- [ ] **Step 1: Create 03-text-objects/README.md**

```markdown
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
```

- [ ] **Step 2: Create 03-text-objects/exercise.ts**

```typescript
// nvim-school — Module 03: Text Objects
// Open this file in Neovim and complete the tasks below.

// TASK 1: Use `ciw` to rename `getUserData` to `fetchUserProfile`.
// Position cursor anywhere on the word `getUserData` below.
function getUserData(id: string) {
  return { id, name: "unknown" };
}
// SOLUTION 1: cursor on `getUserData`, press `ciw`, type `fetchUserProfile`, press `<Esc>`.

const apiUrl = "http://localhost:3000/api";

// TASK 2: Use `ci"` to change the URL above to `"https://api.example.com"`.
// Position cursor anywhere inside the string (between the quotes).
// SOLUTION 2: cursor inside the string, press `ci"`, type new URL, press `<Esc>`.

function formatMessage(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
}

// TASK 3: Use `di(` to delete the arguments inside the `replace` call above,
// leaving just `template.replace()`.
// SOLUTION 3: cursor inside the parentheses of `replace(...)`, press `di(`.

const config = {
  host: "localhost",
  port: 5432,
  database: "myapp",
  ssl: false,
};

// TASK 4: Use `da{` to delete the entire `config` object including the braces.
// Position cursor anywhere inside the object body.
// SOLUTION 4: cursor inside the `{}` block, press `da{`.

type Status = "pending" | "active" | "inactive" | "deleted";

// TASK 5: Use `ci'` to change `"pending"` to `"queued"` in the type above.
// (Note: these are regular `"` in TypeScript — use `ci"` here.)
// SOLUTION 5: cursor inside `"pending"`, press `ci"`, type `queued`, press `<Esc>`.

async function loadUsers(
  filters: { role: string; limit: number },
  options: { timeout: number }
): Promise<void> {
  // TASK 6: Use `di{` to delete the contents of the `filters` parameter object,
  // leaving `filters: {}` intact (braces stay).
  // SOLUTION 6: cursor inside the `{ role: string; limit: number }` block, press `di{`.

  const url = `https://api.example.com/users?role=${filters.role}`;
  // TASK 7: Use `ci`` ` to change the template literal URL to just a plain empty string ``.
  // SOLUTION 7: cursor inside the backtick string, press `ci`` ` (ci + backtick).
}

// TASK 8: Use `yiw` to copy the word `loadUsers` above, then `p` to paste it somewhere below.
// SOLUTION 8: cursor on `loadUsers`, press `yiw` to copy the word, move to target, press `p`.
```

- [ ] **Step 3: Commit**

```bash
git add 03-text-objects/
git commit -m "feat: add module 03 — text objects"
```

---

## Task 5: Module 04 — Visual Mode

**Files:**
- Create: `04-visual-mode/README.md`
- Create: `04-visual-mode/exercise.ts`

- [ ] **Step 1: Create 04-visual-mode/README.md**

```markdown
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
```

- [ ] **Step 2: Create 04-visual-mode/exercise.ts**

```typescript
// nvim-school — Module 04: Visual Mode
// Open this file in Neovim and complete the tasks below.

// TASK 1: Use `V` to select this line and the two lines below it (3 lines total), then press `>` to indent them.
const alpha = 1;
const beta = 2;
const gamma = 3;
// SOLUTION 1: cursor on `const alpha`, press `V`, press `2j` to extend 2 lines, press `>`.

function calculateTotal(items: { price: number; quantity: number }[]): number {
  // TASK 2: Use `Ctrl-V` to select the `//` at the start of the next 4 comment lines,
  // then press `d` to delete just those `//` characters (uncomment the block).
  // const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  // const tax = subtotal * 0.1;
  // const shipping = subtotal > 100 ? 0 : 9.99;
  // return subtotal + tax + shipping;
  // SOLUTION 2: cursor on first `//`, Ctrl-V, select down 3 lines (`3j`), extend right 1 char (`l`), press `d`.
  return 0;
}

const STATUS_PENDING = "pending";
const STATUS_ACTIVE = "active";
const STATUS_DELETED = "deleted";

// TASK 3: Use `Ctrl-V` + `$` + `A` to append ` as const` to the end of each of the 3 STATUS lines above.
// SOLUTION 3: cursor at start of STATUS_PENDING line, Ctrl-V, `2j` to select 3 lines, `$` to extend to EOL, `A`, type ` as const`, `<Esc>`.

function logEvent(type: string, payload: unknown) {
  console.log(type, payload);
}

function logError(type: string, payload: unknown) {
  console.log(type, payload);
}

function logWarning(type: string, payload: unknown) {
  console.log(type, payload);
}

// TASK 4: Use `V` to select all 3 function bodies above (lines with `console.log`),
// then `:norm` to prepend `// ` to each selected line at once.
// Command: `:norm I// `
// SOLUTION 4: Select the 3 console.log lines with V + motions, then type `:norm I// ` and press Enter.

// TASK 5: Use `v` + `~` to toggle the case of the word `toggle` in this sentence.
// The word to toggle is: toggle
// SOLUTION 5: cursor on `t` of `toggle`, press `v`, `e` to select the word, `~` to toggle case → `TOGGLE`.

// TASK 6: Use `gv` to reselect the last visual selection from task 5 and press `~` again to restore it.
// SOLUTION 6: press `gv` → reselects `TOGGLE`, press `~` → back to `toggle`.
```

- [ ] **Step 3: Commit**

```bash
git add 04-visual-mode/
git commit -m "feat: add module 04 — visual mode"
```

---

## Task 6: Module 05 — Search & Replace

**Files:**
- Create: `05-search-and-replace/README.md`
- Create: `05-search-and-replace/exercise.ts`

- [ ] **Step 1: Create 05-search-and-replace/README.md**

```markdown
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
```

- [ ] **Step 2: Create 05-search-and-replace/exercise.ts**

```typescript
// nvim-school — Module 05: Search & Replace
// Open this file in Neovim and complete the tasks below.

// TASK 1: Use `/userId` to search for all occurrences of `userId` in this file.
// Then use `n` and `N` to navigate between matches.
// SOLUTION 1: Press `/userId<Enter>`, then `n` to jump forward, `N` to jump backward.

function getUser(userId: string) {
  return fetch(`/api/users/${userId}`);
}

function deleteUser(userId: string) {
  return fetch(`/api/users/${userId}`, { method: "DELETE" });
}

function updateUser(userId: string, data: Record<string, unknown>) {
  return fetch(`/api/users/${userId}`, { method: "PUT", body: JSON.stringify(data) });
}

// TASK 2: Use `*` to search for the word `userId` under the cursor (place cursor on any `userId`).
// Then navigate with `n`.
// SOLUTION 2: cursor on `userId`, press `*` — searches for exact word. Press `n` to go to next.

// TASK 3: Use `:%s/userId/accountId/g` to rename ALL occurrences of `userId` to `accountId` in the file.
// SOLUTION 3: type `:%s/userId/accountId/g` and press Enter. All occurrences are replaced.

const config = {
  baseUrl: "http://localhost:3000",
  timeout: 5000,
  retries: 3,
  debug: true,
};

// TASK 4: Use `*` on the word `localhost` below, then `cgn` to change it to `api.example.com`.
// Then press `n` to find the next `localhost` and `.` to repeat the change.
// (There are two `localhost` values in this file — use cgn + . to change both.)
const devConfig = {
  baseUrl: "http://localhost:8080",
  wsUrl: "ws://localhost:8080/ws",
};
// SOLUTION 4: cursor on `localhost`, press `*`, then `cgn`, type `api.example.com`, `<Esc>`.
// Move to next with `n`, apply with `.`.

type EventType = "click" | "hover" | "focus" | "blur" | "submit";

// TASK 5: Use `:%s/\v"(click|hover|focus|blur|submit)"/EventType.\1/g`
// to convert the string union to a namespaced enum-style format.
// (This uses \v very-magic mode and a capture group \1.)
// SOLUTION 5: type `:%s/\v"(click|hover|focus|blur|submit)"/EventType.\1/g` and press Enter.

// TASK 6: Use `/debug` to find the word `debug` in the config above,
// then use `:noh` to clear the search highlight.
// SOLUTION 6: Press `/debug<Enter>` to search, then `:noh<Enter>` to clear highlight.
```

- [ ] **Step 3: Commit**

```bash
git add 05-search-and-replace/
git commit -m "feat: add module 05 — search and replace"
```

---

## Task 7: Module 06 — Jumps & Marks

**Files:**
- Create: `06-jumps-and-marks/README.md`
- Create: `06-jumps-and-marks/exercise.ts`

- [ ] **Step 1: Create 06-jumps-and-marks/README.md**

```markdown
# 06 — Jumps & Marks

## Why this matters
When you're coding you constantly need to jump between different parts of a file — the function definition, the call site, the error location. Marks let you bookmark spots and jump back instantly. The jump list lets you retrace your steps like a browser back button. These commands eliminate the need to scroll or search for a location you were just at.

## Core commands

| Command | What it does |
|---------|-------------|
| `Ctrl-o` | Jump to previous location in jump list |
| `Ctrl-i` | Jump to next location in jump list |
| `m{a-z}` | Set mark at current cursor position |
| `` `{a-z} `` | Jump to exact position of mark (line + column) |
| `'{a-z}` | Jump to line of mark (first non-blank char) |
| `''` | Jump to position before last jump |
| `g;` | Jump to previous change (change list) |
| `g,` | Jump to next change (change list) |
| `%` | Jump to matching bracket / brace / paren |
| `:marks` | List all current marks |

Note: LSP-based jumps (`gd`, `gi`, `gr`) are covered in module 10.

## Tips & patterns

1. **`''` is your undo for navigation.** After a big jump (search, `G`, etc.), `''` takes you right back to where you were — no need to scroll.
2. **Mark `m` + `` ` `` for long-distance jumps.** Set `ma` at a function definition, scroll to the call site, press `` `a `` to jump back precisely. Great for cross-file work too.
3. **`%` for bracket matching.** On any `(`, `{`, or `[`, press `%` to jump to the matching closing bracket. Press `%` again to jump back. Works with `d%`, `v%`, etc.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
```

- [ ] **Step 2: Create 06-jumps-and-marks/exercise.ts**

```typescript
// nvim-school — Module 06: Jumps & Marks
// Open this file in Neovim and complete the tasks below.

// TASK 1: Use `ma` to set mark `a` on this line. Then scroll to the bottom of the file and
// use `` `a `` to jump back to this exact position.
// SOLUTION 1: press `ma` here, then `G` to go to bottom, then `` `a `` to return.

function parseConfig(raw: string): Record<string, unknown> {
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to parse config:", err);
    return {};
  }
}

function validateConfig(config: Record<string, unknown>): boolean {
  // TASK 2: Use `%` to jump from the opening `{` on this line to the closing `}` at the end of the function.
  // Then press `%` again to jump back.
  // SOLUTION 2: cursor on the `{` below `validateConfig(`, press `%` — jumps to matching `}`. Press `%` to return.
  const required = ["host", "port", "database"];
  return required.every((key) => key in config);
}

const defaultConfig = {
  host: "localhost",
  port: 5432,
  database: "app",
  ssl: false,
  poolSize: 10,
  timeout: 30000,
};

// TASK 3: Set mark `b` on the `defaultConfig` line above (`mb`).
// Then jump to the bottom of the file, make a small edit (add a space and delete it),
// then use `g;` to jump back to your last change location, and `` `b `` to jump to your mark.
// SOLUTION 3: `mb` on the config line. Jump away, make a change. Press `g;` to return to last change.

async function initDatabase(configPath: string) {
  const raw = await fetch(configPath).then((r) => r.text());
  const config = parseConfig(raw);

  if (!validateConfig(config)) {
    throw new Error("Invalid config");
  }

  return config;
}

// TASK 4: Use `Ctrl-o` and `Ctrl-i` to navigate your jump history.
// First search for `parseConfig` with `/parseConfig`, jump to a match, then use `Ctrl-o` to go back.
// SOLUTION 4: `/parseConfig<Enter>` to jump. Then `Ctrl-o` to return to where you were. `Ctrl-i` to go forward again.

function retryOperation<T>(
  operation: () => Promise<T>,
  maxRetries: number = 3
): Promise<T> {
  // TASK 5: Use `%` to jump between the matching `(` `)` around `() => Promise<T>` above.
  // SOLUTION 5: cursor on `(` before `() => Promise<T>`, press `%` to jump to matching `)`.

  return operation().catch((err) => {
    if (maxRetries > 0) {
      return retryOperation(operation, maxRetries - 1);
    }
    throw err;
  });
}

// TASK 6: Set mark `c` here (`mc`), jump to line 1 with `gg`, then use `''` to return.
// SOLUTION 6: `mc`, then `gg`, then `''` — jumps back to mark `c` position.
```

- [ ] **Step 3: Commit**

```bash
git add 06-jumps-and-marks/
git commit -m "feat: add module 06 — jumps and marks"
```

---

## Task 8: Module 07 — Registers

**Files:**
- Create: `07-registers/README.md`
- Create: `07-registers/exercise.ts`

- [ ] **Step 1: Create 07-registers/README.md**

```markdown
# 07 — Registers

## Why this matters
Vim has multiple clipboards called registers. By default, `d` and `c` overwrite the unnamed register, which means if you delete something and then delete something else to make room for a paste, your first deletion is gone. Knowing registers lets you save text, paste from the system clipboard, and avoid losing yanked content.

## Core commands

| Command | What it does |
|---------|-------------|
| `"{a-z}y{motion}` | Yank into named register a-z |
| `"{a-z}p` | Paste from named register a-z |
| `"{A-Z}y{motion}` | Append to named register (uppercase = append) |
| `yy` / `p` | Use unnamed register `"` |
| `"0p` | Paste from yank register (last `y`, not `d`) |
| `"+y` | Yank to system clipboard |
| `"+p` | Paste from system clipboard |
| `"_d{motion}` | Delete to black hole register (no side effects) |
| `:reg` | Show all registers and their contents |
| `:reg a` | Show register `a` only |

## Tips & patterns

1. **`"0p` saves you from the overwrite trap.** If you `yy` a line then `dd` something to make room, the unnamed register now has the deleted line — not your yank. `"0p` always gives you the last yank.
2. **`"_d` for guilt-free deletions.** When you delete something you don't want in any register (e.g., a line you're just clearing), use `"_dd` — it goes to the black hole register and won't overwrite your clipboard.
3. **`:reg` before a complex paste.** Use `:reg` to see what's in all registers before deciding which to paste from. Registers a-z persist until you overwrite them.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
```

- [ ] **Step 2: Create 07-registers/exercise.ts**

```typescript
// nvim-school — Module 07: Registers
// Open this file in Neovim and complete the tasks below.

// TASK 1: Use `:reg` to inspect all current registers before starting.
// SOLUTION 1: type `:reg` and press Enter. Note the unnamed `"` and yank `0` registers.

const API_BASE = "https://api.example.com";
const WS_BASE  = "wss://api.example.com";
const CDN_BASE = "https://cdn.example.com";

// TASK 2: Use `"ayy` to yank the `API_BASE` line into register `a`.
// Then move to the bottom of the file and use `"ap` to paste it there.
// SOLUTION 2: cursor on `API_BASE` line, press `"ayy`. Move to end, press `"ap`.

function buildUrl(path: string): string {
  return `${API_BASE}${path}`;
}

function buildWsUrl(path: string): string {
  return `${WS_BASE}${path}`;
}

// TASK 3: Use `yiw` to yank `buildUrl` (the function name), then delete the function body with `dd` on the return line.
// Now use `"0p` to paste `buildUrl` — notice the unnamed register has the deleted line, but `"0` still has your yank.
// SOLUTION 3: `yiw` on `buildUrl`, then `dd` on the return line. `"0p` pastes `buildUrl`, not the deleted line.

const temporaryDebugLine = "DELETE ME"; // this line should not exist

// TASK 4: Use `"_dd` to delete the `temporaryDebugLine` above without affecting any register.
// Then use `p` to confirm your previous yank is still in the unnamed register.
// SOLUTION 4: cursor on `temporaryDebugLine` line, press `"_dd`. Press `p` — previous content is intact.

// TASK 5: Use `"+yy` to yank this comment line to the system clipboard.
// Then open a new terminal and paste it to confirm it works.
// SOLUTION 5: cursor on this line, press `"+yy`. Switch to another app and paste with Cmd-V / Ctrl-V.

const routes = {
  home: "/",
  users: "/users",
  settings: "/settings",
};

// TASK 6: Use `"ayy` to yank the `home` line into register `a`.
// Use `"Ayy` (uppercase A) to APPEND the `users` line to register `a`.
// Then use `"ap` to paste both lines together.
// SOLUTION 6: `"ayy` on `home` line. `"Ayy` on `users` line. `"ap` pastes both.
```

- [ ] **Step 3: Commit**

```bash
git add 07-registers/
git commit -m "feat: add module 07 — registers"
```

---

## Task 9: Module 08 — Macros

**Files:**
- Create: `08-macros/README.md`
- Create: `08-macros/exercise.ts`

- [ ] **Step 1: Create 08-macros/README.md**

```markdown
# 08 — Macros

## Why this matters
Macros let you record a sequence of keystrokes and replay them. Any repetitive editing task — reformatting a list, adding a prefix to multiple lines, transforming a JSON key — becomes a one-key operation. The key insight: a macro is just a recording of normal mode commands, so everything you've learned in other modules composes here.

## Core commands

| Command | What it does |
|---------|-------------|
| `q{a-z}` | Start recording macro into register a-z |
| `q` | Stop recording |
| `@{a-z}` | Play macro from register a-z |
| `@@` | Replay last macro |
| `{N}@{a}` | Play macro N times |
| `:reg a` | Inspect the recorded macro in register `a` |
| `"ap` | Paste macro contents as text (to edit it) |
| `"ay$` | Re-yank edited macro back into register `a` |

## Tips & patterns

1. **End your macro with a motion to the next target.** If you're processing lines, end the macro with `j` (move down). Then `100@a` applies it to the next 100 lines automatically.
2. **Record on a clean line first.** Go to the first item in your list, record the macro there, then apply to the rest. Macros that work on line 1 tend to work on all lines.
3. **Edit a broken macro.** If a macro isn't quite right, paste it with `"ap`, edit the text, then yank it back with `"ay$`. The register holds the macro as plain text.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
Modules themselves can be done in any order.
```

- [ ] **Step 2: Create 08-macros/exercise.ts**

```typescript
// nvim-school — Module 08: Macros
// Open this file in Neovim and complete the tasks below.

// TASK 1: Record a macro in register `a` that:
//   1. Moves to the start of the line (`0`)
//   2. Adds `export ` before the word `const` (`I` + `export ` + `<Esc>`)
//   3. Moves to the next line (`j`)
// Then apply it to the 4 const lines below using `3@a`.
// SOLUTION 1: move to first const line. `qa`, `0`, `Iexport `, `<Esc>`, `j`, `q`. Then `3@a`.

const userService = {};
const authService = {};
const emailService = {};
const analyticsService = {};

// TASK 2: Record a macro in register `b` that converts a plain object property
// from `key: "value"` format to `key: "value" as const` format.
// Use the line below as your test — then apply to the 3 lines in the block after it.
// SOLUTION 2: `qb`, go to end of line (`$`), `a`, ` as const`, `<Esc>`, `j`, `q`. Then `3@b`.

const STATUS = {
  pending: "pending",
  active: "active",
  deleted: "deleted",
};

// TASK 3: Record a macro in register `c` that:
//   1. Searches for the next TODO comment (`/TODO<Enter>`)
//   2. Deletes the entire line (`dd`)
// Apply it twice with `2@c` to remove the two TODO lines below.
// SOLUTION 3: `qc`, `/TODO<Enter>`, `dd`, `q`. Then `2@c`.

function processOrder(id: string) {
  // TODO: validate order exists
  const order = { id, status: "pending" };
  // TODO: check inventory before processing
  return order;
}

// TASK 4: Use `:reg b` to inspect the macro you recorded in register `b`.
// SOLUTION 4: type `:reg b` and press Enter — you'll see the keystrokes as raw text.

// TASK 5: Record a macro in `d` that wraps the word under cursor in `console.log(` ... `)`.
// Test on the identifier `processOrder` in the line below.
// Steps: `qd`, `b` (go to word start), `i`, `console.log(`, `<Esc>`, `ea`, `)`, `<Esc>`, `q`.
// SOLUTION 5: apply macro with `@d` while cursor is on `processOrder`.
const result = processOrder("order-123");
```

- [ ] **Step 3: Commit**

```bash
git add 08-macros/
git commit -m "feat: add module 08 — macros"
```

---

## Task 10: Module 09 — Splits & Tabs

**Files:**
- Create: `09-splits-and-tabs/README.md`
- Create: `09-splits-and-tabs/exercise.ts`
- Create: `09-splits-and-tabs/exercise-b.ts`

- [ ] **Step 1: Create 09-splits-and-tabs/README.md**

```markdown
# 09 — Splits & Tabs

## Why this matters
Splits and tabs let you view multiple files (or multiple parts of one file) simultaneously. For coding, this means keeping a type definition visible while writing implementation, or comparing two versions of a function. Once you can move between splits without thinking, you stop losing context when you need to reference another file.

## Core commands

### Splits
| Command | What it does |
|---------|-------------|
| `:sp` or `:split` | Horizontal split (same file) |
| `:vs` or `:vsplit` | Vertical split (same file) |
| `:sp {file}` | Horizontal split with a different file |
| `:vs {file}` | Vertical split with a different file |
| `Ctrl-w h/j/k/l` | Move to split left/down/up/right |
| `Ctrl-w w` | Cycle to next split |
| `Ctrl-w =` | Make all splits equal size |
| `Ctrl-w _` | Maximize current split height |
| `Ctrl-w \|` | Maximize current split width |
| `:resize {N}` | Set current split height to N lines |
| `:vertical resize {N}` | Set current split width to N columns |
| `:q` | Close current split |
| `Ctrl-w o` | Close all other splits (keep current) |

### Tabs
| Command | What it does |
|---------|-------------|
| `:tabnew {file}` | Open file in new tab |
| `:tabc` | Close current tab |
| `gt` | Go to next tab |
| `gT` | Go to previous tab |
| `{N}gt` | Go to tab N |
| `:tabs` | List all open tabs |

## Tips & patterns

1. **`Ctrl-w =` after resizing.** When splits become unequal, `Ctrl-w =` rebalances them all instantly.
2. **`:vs %` to split the current file.** `%` refers to the current file — useful for viewing two parts of the same long file side by side.
3. **Tabs for contexts, splits for comparison.** Use tabs for separate work contexts (feature A vs feature B). Use splits to compare two files or keep a reference visible while editing.

## Practice

Open both exercise files — this module requires two files to practice navigation:

```bash
nvim exercise.ts exercise-b.ts
```

Then use `:vs exercise-b.ts` to open a vertical split. Complete the tasks in sequence.
Modules themselves can be done in any order.
```

- [ ] **Step 2: Create 09-splits-and-tabs/exercise.ts**

```typescript
// nvim-school — Module 09: Splits & Tabs
// Open this file AND exercise-b.ts together:
//   nvim exercise.ts exercise-b.ts
// Then create a vertical split with: :vs exercise-b.ts

// TASK 1: Use `:vs exercise-b.ts` to open exercise-b.ts in a vertical split.
// Then use `Ctrl-w l` to move to the right split, and `Ctrl-w h` to come back.
// SOLUTION 1: type `:vs exercise-b.ts`, press Enter. Ctrl-w l → right. Ctrl-w h → back.

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  bio: string;
  avatarUrl: string;
}

// TASK 2: With the split open, use `Ctrl-w =` to equalize both split widths.
// Then use `Ctrl-w |` to maximize this split's width.
// SOLUTION 2: Ctrl-w = equalizes. Ctrl-w | maximizes current split width.

export function getUserProfile(id: string): UserProfile {
  return {
    id,
    username: "example",
    email: "user@example.com",
    bio: "",
    avatarUrl: "",
  };
}

// TASK 3: Use `:sp exercise-b.ts` to open a horizontal split as well.
// Now you have 3 splits. Use `Ctrl-w w` to cycle through all three.
// SOLUTION 3: `:sp exercise-b.ts`. Then Ctrl-w w to cycle through splits.

// TASK 4: Use `Ctrl-w o` to close all splits except the current one.
// SOLUTION 4: Press Ctrl-w o — only current split remains.

// TASK 5: Open exercise-b.ts in a new tab with `:tabnew exercise-b.ts`.
// Switch between tabs with `gt` and `gT`.
// SOLUTION 5: `:tabnew exercise-b.ts`. Then `gt` to go forward, `gT` to go back.

// TASK 6: Close the exercise-b.ts tab with `:tabc`, returning to this file.
// SOLUTION 6: Press `:tabc` in the exercise-b.ts tab — tab closes, you return here.
```

- [ ] **Step 3: Create 09-splits-and-tabs/exercise-b.ts**

This file is a navigation target only — no TASK comments. It contains realistic TypeScript code.

```typescript
// nvim-school — Module 09: Splits & Tabs — Navigation Target
// This file exists as a second file for practicing split and tab navigation.
// Open it alongside exercise.ts and follow the tasks in that file.

export interface PostSummary {
  id: string;
  title: string;
  excerpt: string;
  authorId: string;
  publishedAt: Date;
  tags: string[];
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
}

export async function fetchPosts(
  page: number = 1,
  pageSize: number = 20
): Promise<PaginatedResult<PostSummary>> {
  const response = await fetch(`/api/posts?page=${page}&pageSize=${pageSize}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch posts: ${response.status}`);
  }
  return response.json();
}

export async function fetchPostById(id: string): Promise<PostSummary | null> {
  const response = await fetch(`/api/posts/${id}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Failed to fetch post: ${response.status}`);
  return response.json();
}

export function formatPostDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
```

- [ ] **Step 4: Commit**

```bash
git add 09-splits-and-tabs/
git commit -m "feat: add module 09 — splits and tabs"
```

---

## Task 11: Module 10 — Coding Workflow

**Files:**
- Create: `10-coding-workflow/README.md`
- Create: `10-coding-workflow/exercise.ts`

- [ ] **Step 1: Create 10-coding-workflow/README.md**

```markdown
# 10 — Coding Workflow

## Why this matters
This module ties together everything you've learned with the commands specific to writing code: jumping to definitions, finding references, reading hover docs, navigating diagnostics, and using the quickfix list. These are the motions you use hundreds of times a day when actually coding — not just editing text.

**Prerequisites:** This module requires a working LSP setup. The repo includes `tsconfig.json` and `package.json` at root. Make sure `ts_ls` (or `typescript-language-server`) is installed and configured in your Neovim setup.

## Core commands

### LSP Navigation
| Command | What it does |
|---------|-------------|
| `gd` | Go to definition |
| `gD` | Go to declaration |
| `gr` | Go to references |
| `gi` | Go to implementation |
| `K` | Hover documentation |
| `Ctrl-o` | Jump back after `gd`/`gr` |

### Diagnostics
| Command | What it does |
|---------|-------------|
| `[d` | Jump to previous diagnostic |
| `]d` | Jump to next diagnostic |
| `<leader>e` | Show diagnostic in floating window (common mapping) |
| `:lua vim.diagnostic.open_float()` | Show diagnostic detail |

### Quickfix
| Command | What it does |
|---------|-------------|
| `:copen` | Open quickfix list |
| `:cclose` | Close quickfix list |
| `:cnext` / `:cprev` | Next / previous quickfix item |
| `:cfirst` / `:clast` | First / last quickfix item |
| `<leader>ca` | Code action (common mapping — fix, rename, etc.) |

### File Navigation
| Command | What it does |
|---------|-------------|
| `gf` | Go to file under cursor |
| `Ctrl-w gf` | Go to file in new split |

## Tips & patterns

1. **`gd` + `Ctrl-o` is your loop.** Jump to a definition, read it, press `Ctrl-o` to return. You never lose your place.
2. **`]d` + `<leader>ca` for fast fixes.** Jump to the next diagnostic, read the error, trigger code action to fix it. Repeat with `]d`.
3. **`gr` into the quickfix list.** Most LSP setups send `gr` results to the quickfix list. Use `:cnext`/`:cprev` to walk through all call sites.

## Practice

Open `exercise.ts` and complete the tasks in sequence — tasks are ordered by increasing difficulty.
This module requires a working LSP (`ts_ls`). If LSP is not set up, read the README and return when it is.
Modules themselves can be done in any order.
```

- [ ] **Step 2: Create 10-coding-workflow/exercise.ts**

```typescript
// nvim-school — Module 10: Coding Workflow
// Requires: ts_ls (TypeScript LSP) running in Neovim.
// Run `npm install` at repo root if LSP diagnostics aren't loading.

// TASK 1: Use `K` (hover) on `Promise` below to read the TypeScript docs for it.
// Press any key to dismiss the hover window.
// SOLUTION 1: cursor on `Promise`, press `K` — floating window shows type signature and docs.

async function fetchData(url: string): Promise<unknown> {
  const response = await fetch(url);
  return response.json();
}

// TASK 2: Use `gd` to jump to the definition of `fetchData` (defined above).
// Then use `Ctrl-o` to jump back to where you were.
// SOLUTION 2: cursor on `fetchData` below, press `gd` — jumps to definition. `Ctrl-o` returns.

const data = fetchData("https://api.example.com/data");

// TASK 3: Introduce a deliberate type error on the next line (it's already there).
// Use `]d` to jump to the next diagnostic (the error), then `[d` to go back.
// SOLUTION 3: press `]d` to jump to next LSP error. Press `[d` to go back.

const badValue: number = "this is not a number";

// TASK 4: Use `gr` on `fetchData` to list all references (call sites) in this file.
// Navigate the results with `:cnext` and `:cprev` (or your LSP's reference UI).
// SOLUTION 4: cursor on `fetchData`, press `gr` — references open in quickfix or float. `:cnext` to navigate.

interface Config {
  apiUrl: string;
  timeout: number;
  retries: number;
}

// TASK 5: Use `K` on `Config` below to see its hover type information.
// Then use `gd` to jump to the `Config` interface definition above.
// SOLUTION 5: `K` on `Config` → hover shows interface shape. `gd` → jumps to the interface.

function createClient(config: Config) {
  return {
    get: (path: string) => fetchData(`${config.apiUrl}${path}`),
    post: (path: string, body: unknown) =>
      fetch(`${config.apiUrl}${path}`, { method: "POST", body: JSON.stringify(body) }),
  };
}

const client = createClient({ apiUrl: "https://api.example.com", timeout: 5000, retries: 3 });

// TASK 6: Use `gf` on the path string below to open that file (if it exists).
// If the file doesn't exist, notice that `gf` reports "file not found" — that's expected.
// SOLUTION 6: cursor on the path string, press `gf`.

// import { something } from "./utils/helpers"

// TASK 7: Use `:copen` to open the quickfix list (populated by `gr` in task 4).
// Navigate with `:cnext` / `:cprev`. Close with `:cclose`.
// SOLUTION 7: `:copen` → quickfix list opens. `:cnext` / `:cprev` to navigate. `:cclose` to close.
```

- [ ] **Step 3: Commit**

```bash
git add 10-coding-workflow/
git commit -m "feat: add module 10 — coding workflow"
```

---

## Final Step: Verify repo structure

- [ ] **Verify all files are present**

```bash
find . -name "*.md" -o -name "*.ts" -o -name "*.json" | sort
```

Expected output should include all 24 files listed in the File Map above.

- [ ] **Final commit if anything was missed**

```bash
git add .
git commit -m "chore: ensure all module files present"
```
