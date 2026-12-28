/**
 * Drill data. Each module mirrors one numbered folder of the repo.
 *
 * Markers inside `start` (removed before the text is shown, each sits just before its character):
 *   ‸        where the cursor begins
 *   ① ② ③    cursor targets, to be reached in order
 *
 * `keys` is the reference answer. It sets the key count to match, and the tests replay it.
 */
export interface Snapshot {
  /** Name of the buffer on screen. */
  file: string;
  /** Text of every open buffer, by name. */
  files: Record<string, string>;
  /** Buffers with unsaved changes. */
  dirty: string[];
  /** Command lines (`:` and `/`) run since the previous step. */
  ran: string[];
  /** Contents of the unnamed register. */
  yanked: string;
  /** True while search matches are highlighted. */
  highlighted: boolean;
}

export interface Drill {
  task: string;
  start: string;
  keys: string[];
  /** The text to end up with. */
  end?: string;
  /** Extra conditions, met in order after the targets and before `end`. */
  steps?: { say: string; ok: (s: Snapshot) => boolean }[];
  /** Other buffers open at the start. */
  others?: Record<string, string>;
  /** Command history present at the start. */
  history?: string[];
  tip?: string;
}

export interface Module {
  id: string;
  dir: string;
  name: string;
  drills: Drill[];
}

const buffersA = `type Session = {
  userId: string;
  token: string;
};

‸function isValid(session: Session) {
  return session.token !== "";
}`;

const buffersB = `type Permission = "read" | "write";

function canWrite(session: Session) {
  return session.token.endsWith(":write");
}`;

const pair = { "exercise-b.ts": buffersB };

export const modules: Module[] = [
  {
    id: "motions",
    dir: "01-motions",
    name: "Motions",
    drills: [
      {
        task: "Jump to the end of the line with `$`, then back to the start with `0`.",
        start: `‸②import { readFileSync } from "fs"①;`,
        keys: ["$", "0"],
      },
      {
        task: "Move down three lines with a count and `j`, then up two with `k`.",
        start: `‸const endpoints = {
②  users: "/api/v1/users",
  products: "/api/v1/products",
①  orders: "/api/v1/orders",
};`,
        keys: ["3j", "2k"],
      },
      {
        task: "Hop forward word by word with `w` to `options`. A count gets you there in one go.",
        start: `function ‸processUserData(userId: string, ①options: Options) {}`,
        keys: ["6w"],
        tip: "Punctuation counts as its own word, so `(` , `:` and `,` are stops too.",
      },
      {
        task: "Use `W` to jump by space-separated WORDs. Reach `options` in fewer stops than `w` needs.",
        start: `function ‸processUserData(userId: string, ①options: Options) {}`,
        keys: ["2W"],
      },
      {
        task: "Go to the end of `filePath` with `e`, then back to its start with `b`.",
        start: `const ‸②filePat①h = join("/var/data", userId);`,
        keys: ["e", "b"],
      },
      {
        task: "Use `f(` to jump to the opening parenthesis.",
        start: `‸function processUserData①(userId: string) {`,
        keys: ["f("],
      },
      {
        task: "Use `f\"` to reach the first quote, then `;` for the next ones.",
        start: `‸const parts = [①"users②", ③"orders"];`,
        keys: ['f"', ";", ";"],
      },
      {
        task: "Use `t,` to stop just before the first comma, `;` for the next one, then `,` to go back.",
        start: `‸fetchEndpoint(user①s,③ pag②e, limit);`,
        keys: ["t,", ";", ","],
        tip: "Going backward, `,` stops just after the comma, not before it.",
      },
      {
        task: "Search backward on the line: `F=` lands on the equals sign.",
        start: `const raw ①= readFileSync(filePath, "utf-8")‸;`,
        keys: ["F="],
      },
      {
        task: "Use `^` to reach the first non-blank character of an indented line.",
        start: `function load() {
    ①const base = endpoints‸[name];
}`,
        keys: ["^"],
        tip: "`0` would take you to column 1, before the indentation.",
      },
      {
        task: "Jump to the last line with `G`, then to the first with `gg`.",
        start: `②import { join } from "path";

const a = 1;
‸const b = 2;
const c = 3;

①export { a, b, c };`,
        keys: ["G", "gg"],
      },
      {
        task: "Jump straight to line 7 with `{N}G`.",
        start: `‸const configs = {
  development: { debug: true },
  staging: { debug: false },
  production: { debug: false },
};

①const config = configs.staging;
void config;`,
        keys: ["7G"],
      },
    ],
  },
  {
    id: "operators",
    dir: "02-operators",
    name: "Operators",
    drills: [
      {
        task: "Delete the comment line with `dd`.",
        start: `interface User {
  createdAt: Date;
  ‸// delete me
  updatedAt: Date;
}`,
        end: `interface User {
  createdAt: Date;
  updatedAt: Date;
}`,
        keys: ["dd"],
      },
      {
        task: "Delete from `TODO` to the end of the line with `D`. Keep the `//`.",
        start: `// ‸TODO: remove this after migration is complete`,
        end: `//`,
        keys: ["D"],
      },
      {
        task: "Use `C` to change the rest of the line to `return null;`",
        start: `function getUser(id: string) {
  ‸return { id, name: "placeholder", role: "viewer" };
}`,
        end: `function getUser(id: string) {
  return null;
}`,
        keys: ["C", "return null;", "<Esc>"],
      },
      {
        task: "Delete the word `redundant` with `dw`.",
        start: `// This ‸redundant function should be removed.`,
        end: `// This function should be removed.`,
        keys: ["dw"],
      },
      {
        task: "Copy the `userCache` line with `yy`, go down, and paste it below `tokenCache` with `p`.",
        start: `‸const userCache = new Map();
const sessionCache = new Map();
const tokenCache = new Map();`,
        end: `const userCache = new Map();
const sessionCache = new Map();
const tokenCache = new Map();
const userCache = new Map();`,
        keys: ["yy", "2j", "p"],
      },
      {
        task: "Move the first line down one: delete it with `dd`, paste it with `p`.",
        start: `‸const second = 2;
const first = 1;`,
        end: `const first = 1;
const second = 2;`,
        keys: ["dd", "p"],
      },
      {
        task: "Move the last line up one: `dd`, then `P` pastes before the cursor. Mind where the cursor lands.",
        start: `const first = 1;
const third = 3;
‸const second = 2;
const fourth = 4;`,
        end: `const first = 1;
const second = 2;
const third = 3;
const fourth = 4;`,
        keys: ["dd", "k", "P"],
      },
      {
        task: "Indent the two lines inside the object with a count and `>>`.",
        start: `const defaults = {
‸role: "viewer",
createdAt: new Date(),
};`,
        end: `const defaults = {
  role: "viewer",
  createdAt: new Date(),
};`,
        keys: ["2>>"],
      },
      {
        task: "Dedent the line with `<<`.",
        start: `function reset() {
    ‸cache.clear();
}`,
        end: `function reset() {
  cache.clear();
}`,
        keys: ["<<"],
      },
      {
        task: "Let Vim fix the indentation: `=G` auto-indents to the end of the file.",
        start: `‸function reset() {
cache.clear();
      if (debug) {
  log("cleared");
}
}`,
        end: `function reset() {
  cache.clear();
  if (debug) {
    log("cleared");
  }
}`,
        keys: ["=G"],
      },
      {
        task: "Delete `old` with `dw`, then repeat it on the next lines with `j` and `.`",
        start: `‸old userCache.clear();
old sessionCache.clear();
old tokenCache.clear();`,
        end: `userCache.clear();
sessionCache.clear();
tokenCache.clear();`,
        keys: ["dw", "j", ".", "j", "."],
      },
      {
        task: "Delete the line with `dd`, bring it back with `u`, then delete it again with redo, `Ctrl-r`.",
        start: `‸debugger;
run();`,
        steps: [
          { say: "Delete the line", ok: (s) => s.files["exercise.ts"] === "run();" },
          { say: "Undo it", ok: (s) => s.files["exercise.ts"] === "debugger;\nrun();" },
        ],
        end: `run();`,
        keys: ["dd", "u", "<C-r>"],
      },
    ],
  },
  {
    id: "text-objects",
    dir: "03-text-objects",
    name: "Text objects",
    drills: [
      {
        task: "Rename `getUserData` to `fetchUser` with `ciw`. The cursor can be anywhere in the word.",
        start: `function getUser‸Data(id: string) {
  return { id };
}`,
        end: `function fetchUser(id: string) {
  return { id };
}`,
        keys: ["ciw", "fetchUser", "<Esc>"],
      },
      {
        task: "Change the URL to `/v2/api` with `ci\"`.",
        start: `const apiUrl = "http://local‸host:3000/api";`,
        end: `const apiUrl = "/v2/api";`,
        keys: ['ci"', "/v2/api", "<Esc>"],
      },
      {
        task: "Empty the call’s arguments with `di(`, leaving `replace()`.",
        start: `return template.replace(pattern, ‸values[key]);`,
        end: `return template.replace();`,
        keys: ["di("],
      },
      {
        task: "Delete the whole object, braces included, with `da{`.",
        start: `const config = {
  host: "localhost",
  p‸ort: 5432,
  ssl: false,
};`,
        end: `const config = ;`,
        keys: ["da{"],
      },
      {
        task: "Empty the `filters` type with `di{`, but keep its braces.",
        start: `function load(filters: { role: string; ‸limit: number }) {}`,
        end: `function load(filters: {}) {}`,
        keys: ["di{"],
      },
      {
        task: "Delete the word and its trailing space with `daw`.",
        start: `const really ‸very important = true;`,
        end: `const really important = true;`,
        keys: ["daw"],
      },
      {
        task: "Empty the list with `di[`.",
        start: `const roles = ["admin", "ed‸itor", "viewer"];`,
        end: `const roles = [];`,
        keys: ["di["],
      },
      {
        task: "Clear the template literal with ``ci` ``, then press `Esc`.",
        start: "const url = `/users?role=${‸role}`;",
        end: "const url = ``;",
        keys: ["ci`", "<Esc>"],
      },
      {
        task: "Change the text inside the tag to `Save` with `cit`.",
        start: `<button>Sub‸mit form</button>`,
        end: `<button>Save</button>`,
        keys: ["cit", "Save", "<Esc>"],
      },
      {
        task: "Copy `loadUsers` with `yiw`, go down a line, and paste it at the end with `$` and `p`.",
        start: `function load‸Users() {}
void `,
        end: `function loadUsers() {}
void loadUsers`,
        keys: ["yiw", "j", "$", "p"],
      },
    ],
  },
  {
    id: "visual",
    dir: "04-visual-mode",
    name: "Visual mode",
    drills: [
      {
        task: "Select all three lines with `V` and `2j`, then indent them with `>`.",
        start: `‸const alpha = 1;
const beta = 2;
const gamma = 3;`,
        end: `  const alpha = 1;
  const beta = 2;
  const gamma = 3;`,
        keys: ["V", "2j", ">"],
      },
      {
        task: "Uncomment the block: `Ctrl-v`, down with `3j`, right with `2l`, then `d`.",
        start: `‸// const subtotal = sum(items);
// const tax = subtotal * 0.1;
// const shipping = 9.99;
// return subtotal + tax + shipping;`,
        end: `const subtotal = sum(items);
const tax = subtotal * 0.1;
const shipping = 9.99;
return subtotal + tax + shipping;`,
        keys: ["<C-v>", "3j", "2l", "d"],
      },
      {
        task: "Comment out all three lines: `Ctrl-v`, `2j`, `I`, type `// `, then `Esc`.",
        start: `‸logEvent();
logError();
logWarning();`,
        end: `// logEvent();
// logError();
// logWarning();`,
        keys: ["<C-v>", "2j", "I", "// ", "<Esc>"],
      },
      {
        task: "Append ` as const` to every line: `Ctrl-v`, `2j`, `$`, then `A`.",
        start: `‸const PENDING = "pending"
const ACTIVE = "active"
const DELETED = "deleted"`,
        end: `const PENDING = "pending" as const
const ACTIVE = "active" as const
const DELETED = "deleted" as const`,
        keys: ["<C-v>", "2j", "$", "A", " as const", "<Esc>"],
      },
      {
        task: "Select the lines with `V`, then run `:norm I// ` to prefix each one.",
        start: `‸console.log(type);
  console.log(payload);
console.log("done");`,
        end: `// console.log(type);
  // console.log(payload);
// console.log("done");`,
        keys: ["V", "2j", ":norm I// ", "<CR>"],
        tip: "Pressing `:` with a selection fills in `'<,'>` for you.",
      },
      {
        task: "Select `toggle` with `v` and `e`, then flip its case with `~`.",
        start: `// The word is ‸toggle here`,
        end: `// The word is TOGGLE here`,
        keys: ["v", "e", "~"],
      },
      {
        task: "Indent the lines with `Vj>`, then reselect them with `gv` and indent again.",
        start: `if (ready) {
‸start();
report();
}`,
        end: `if (ready) {
    start();
    report();
}`,
        keys: ["V", "j", ">", "gv", ">"],
      },
      {
        task: "Select to the end of the word with `ve`, press `o` to grow the start one word back with `b`, then `d`.",
        start: `const deprecated ‸legacy = 1;`,
        end: `const  = 1;`,
        keys: ["v", "e", "o", "b", "d"],
      },
      {
        task: "Uppercase the constant’s name: `v`, `e`, `U`.",
        start: `const ‸max_retries = 3;`,
        end: `const MAX_RETRIES = 3;`,
        keys: ["v", "e", "U"],
      },
      {
        task: "Select up to the comma with `vt,` and change it to `null` with `c`.",
        start: `save(‸user.profile.settings, options);`,
        end: `save(null, options);`,
        keys: ["v", "t,", "c", "null", "<Esc>"],
      },
    ],
  },
  {
    id: "search",
    dir: "05-search-and-replace",
    name: "Search & replace",
    drills: [
      {
        task: "Search with `/userId` and Enter, press `n` twice, then go back one with `N`.",
        start: `‸// users
function getUser(①userId: string) {
  return fetch(url(②④userId));
}
remove(③userId);`,
        keys: ["/userId", "<CR>", "n", "n", "N"],
      },
      {
        task: "Search backward with `?user` and Enter.",
        start: `const ①user = load();
const session = open();
‸void session;`,
        keys: ["?user", "<CR>"],
      },
      {
        task: "Put the word under the cursor into a search with `*`, then go on with `n`.",
        start: `function getUser(‸userId: string) {
  log(①userId);
  return fetch(url(②userId));
}`,
        keys: ["*", "n"],
      },
      {
        task: "Jump to the previous use of the word under the cursor with `#`.",
        start: `const ①token = sign(user);
store("token-x");
send(‸token);`.replace("token-x", "key"),
        keys: ["#"],
      },
      {
        task: "Replace the word on this line only: `:s/http/https/`",
        start: `‸const api = "http://api.example.com";
const docs = "http://docs.example.com";`,
        end: `const api = "https://api.example.com";
const docs = "http://docs.example.com";`,
        keys: [":s/http/https/", "<CR>"],
      },
      {
        task: "Rename `userId` to `accountId` everywhere with `:%s/userId/accountId/g`",
        start: `‸function getUser(userId: string) {
  return cache[userId] ?? load(userId, userId);
}`,
        end: `function getUser(accountId: string) {
  return cache[accountId] ?? load(accountId, accountId);
}`,
        keys: [":%s/userId/accountId/g", "<CR>"],
      },
      {
        task: "Add the `c` flag, `:%s/old/new/gc`, and answer `y`, `n`, `y`.",
        start: `‸const a = old;
const keep = old;
const b = old;`,
        end: `const a = new;
const keep = old;
const b = new;`,
        keys: [":%s/old/new/gc", "<CR>", "y", "n", "y"],
      },
      {
        task: "Change both hosts: `*` on `localhost`, `cgn`, type `example`, `Esc`, then `.` for the other.",
        start: `const dev = {
  baseUrl: "http://‸localhost:8080",
  wsUrl: "ws://localhost:8080",
};`,
        end: `const dev = {
  baseUrl: "http://example:8080",
  wsUrl: "ws://example:8080",
};`,
        keys: ["*", "cgn", "example", "<Esc>", "."],
        tip: "`*` moves on to the second match first. `.` wraps round to the other one.",
      },
      {
        task: "Use a capture group: `:%s/\\v\"(\\w+)\"/Event.\\1/g` turns each string into `Event.name`.",
        start: `‸type EventType = "click" | "hover" | "focus";`,
        end: `type EventType = Event.click | Event.hover | Event.focus;`,
        keys: [':%s/\\v"(\\w+)"/Event.\\1/g', "<CR>"],
      },
      {
        task: "Find `debug` with `/debug`, then clear the highlight with `:noh`.",
        start: `‸const config = {
  timeout: 5000,
  ①debug: true,
};`,
        steps: [{ say: "Clear the highlight", ok: (s) => !s.highlighted }],
        keys: ["/debug", "<CR>", ":noh", "<CR>"],
      },
    ],
  },
  {
    id: "command-line",
    dir: "11-command-line-mode",
    name: "Command line",
    drills: [
      {
        task: "Delete every line containing TODO with `:g/TODO/d`",
        start: `‸// TODO: remove this placeholder
function buildUrl(base, path) {
  // TODO: add query support
  return base + path;
}
// TODO: validate`,
        end: `function buildUrl(base, path) {
  return base + path;
}`,
        keys: [":g/TODO/d", "<CR>"],
      },
      {
        task: "Delete the `console.log` lines with `:g/console\\.log/d`",
        start: `‸async function send(url) {
  console.log("Sending to", url);
  const res = await fetch(url);
  console.log("Status", res.status);
  return res.json();
}`,
        end: `async function send(url) {
  const res = await fetch(url);
  return res.json();
}`,
        keys: [":g/console\\.log/d", "<CR>"],
        tip: "The backslash makes the dot match a literal dot.",
      },
      {
        task: "Keep only the comments. `:v` acts on lines that don’t match: `:v/^\\/\\//d`",
        start: `‸// endpoint: POST /api/users
const a = true;
// auth: Bearer token
const b = false;
// rate limit: 100 per minute`,
        end: `// endpoint: POST /api/users
// auth: Bearer token
// rate limit: 100 per minute`,
        keys: [":v/^\\/\\//d", "<CR>"],
      },
      {
        task: "Delete lines 2 to 4 with a range: `:2,4d`",
        start: `‸const keep = 1;
const drop1 = 2;
const drop2 = 3;
const drop3 = 4;
const alsoKeep = 5;`,
        end: `const keep = 1;
const alsoKeep = 5;`,
        keys: [":2,4d", "<CR>"],
      },
      {
        task: "Delete from the current line to the last: `:.,$d`",
        start: `export { run };
‸// scratch notes
// more notes
// even more`,
        end: `export { run };`,
        keys: [":.,$d", "<CR>"],
      },
      {
        task: "Comment out the values: select the four lines with `V`, then `:norm I// `",
        start: `const httpMethods = [
‸  "GET",
  "POST",
  "PUT",
  "DELETE",
];`,
        end: `const httpMethods = [
  // "GET",
  // "POST",
  // "PUT",
  // "DELETE",
];`,
        keys: ["V", "3j", ":norm I// ", "<CR>"],
      },
      {
        task: "Add a semicolon to every line at once with `:%norm A;`",
        start: `‸const a = 1
const b = 2
const c = 3`,
        end: `const a = 1;
const b = 2;
const c = 3;`,
        keys: [":%norm A;", "<CR>"],
      },
      {
        task: "Rename the constant: `:%s/methods/METHODS/g`",
        start: `‸const methods = ["GET"];
for (const m of methods) {
  allow(m, methods.length);
}`,
        end: `const METHODS = ["GET"];
for (const m of METHODS) {
  allow(m, METHODS.length);
}`,
        keys: [":%s/methods/METHODS/g", "<CR>"],
      },
      {
        task: "Open the command history with `q:`, go up to `g/TODO/d` with `k`, and run it with Enter.",
        start: `‸// TODO: tidy up
start();
// TODO: tests`,
        end: `start();`,
        history: ["%s/foo/bar/g", "g/TODO/d", "noh"],
        keys: ["q:", "2k", "<CR>"],
      },
    ],
  },
  {
    id: "buffers",
    dir: "12-buffers",
    name: "Buffers",
    drills: [
      {
        task: "List the open buffers with `:ls`. `%` marks the current one, `#` the alternate.",
        start: buffersA,
        others: pair,
        steps: [{ say: "Run :ls", ok: (s) => s.ran.some((c) => /^:(ls|buffers|files)$/.test(c)) }],
        keys: [":ls", "<CR>"],
      },
      {
        task: "Go to the next buffer with `:bn`, then back with `:bp`.",
        start: buffersA,
        others: pair,
        steps: [
          { say: "Reach exercise-b.ts", ok: (s) => s.file === "exercise-b.ts" },
          { say: "Return to exercise.ts", ok: (s) => s.file === "exercise.ts" },
        ],
        keys: [":bn", "<CR>", ":bp", "<CR>"],
      },
      {
        task: "Jump by partial name: `:b perm` opens `permissions.ts`. Tab completes the name.",
        start: buffersA,
        others: { "exercise-b.ts": buffersB, "permissions.ts": `export const roles = ["admin", "member"];` },
        steps: [{ say: "Reach permissions.ts", ok: (s) => s.file === "permissions.ts" }],
        keys: [":b perm", "<CR>"],
      },
      {
        task: "Flip between the last two buffers with `Ctrl-^`: there, and back. (`Ctrl-6` works too.)",
        start: buffersA,
        others: pair,
        steps: [
          { say: "Flip to exercise-b.ts", ok: (s) => s.file === "exercise-b.ts" },
          { say: "Flip back", ok: (s) => s.file === "exercise.ts" },
        ],
        keys: ["<C-^>", "<C-^>"],
      },
      {
        task: "Open a new buffer with `:e scratch.ts`, then close it with `:bd`.",
        start: buffersA,
        others: pair,
        steps: [
          { say: "Open scratch.ts", ok: (s) => s.file === "scratch.ts" },
          { say: "Close it", ok: (s) => !("scratch.ts" in s.files) },
        ],
        keys: [":e scratch.ts", "<CR>", ":bd", "<CR>"],
      },
      {
        task: "Rename `Session` in every buffer with `:bufdo %s/Session/Auth/g`, then undo it all with `:bufdo u`.",
        start: buffersA,
        others: pair,
        steps: [
          { say: "Rename in both buffers", ok: (s) => Object.values(s.files).every((t) => /Auth/.test(t) && !/Session/.test(t)) },
          { say: "Undo in both", ok: (s) => Object.values(s.files).every((t) => /Session/.test(t) && !/Auth/.test(t)) },
        ],
        keys: [":bufdo %s/Session/Auth/g", "<CR>", ":bufdo u", "<CR>"],
      },
      {
        task: "Go to the alternate buffer with `:b#`, delete a line with `dd`, then save everything with `:wall`.",
        start: buffersA,
        others: pair,
        steps: [
          { say: "Reach exercise-b.ts", ok: (s) => s.file === "exercise-b.ts" },
          { say: "Change it", ok: (s) => s.dirty.includes("exercise-b.ts") },
          { say: "Save everything", ok: (s) => s.dirty.length === 0 },
        ],
        keys: [":b#", "<CR>", "dd", ":wall", "<CR>"],
      },
    ],
  },
  {
    id: "insert",
    dir: "13-insert-mode",
    name: "Insert mode",
    drills: [
      {
        task: "Append with `A`, delete the misspelt word with `Ctrl-w`, and type `discount`.",
        start: `‸const total = price - disscount`,
        end: `const total = price - discount`,
        keys: ["A", "<C-w>", "discount", "<Esc>"],
      },
      {
        task: "Go to the end with `A`, wipe the line with `Ctrl-u`, and type `run();`",
        start: `‸import wrong from "./models/wrongpath";`,
        end: `run();`,
        keys: ["A", "<C-u>", "run();", "<Esc>"],
      },
      {
        task: "Yank `Authorization` with `yiw`, go down to the empty quotes with `j`, press `i`, and paste with `Ctrl-r \"`.",
        start: `// ‸Authorization
{ "": token }`,
        end: `// Authorization
{ "Authorization": token }`,
        keys: ["yiw", "j", "i", '<C-r>"', "<Esc>"],
      },
      {
        task: "Change `TODO` with `ciw` and let Vim do the sum: `Ctrl-r =`, then `60*60*24` and Enter.",
        start: `const secondsPerDay = ‸TODO;`,
        end: `const secondsPerDay = 86400;`,
        keys: ["ciw", "<C-r>=", "60*60*24", "<CR>", "<Esc>"],
      },
      {
        task: "Without leaving Insert mode, indent the line: `i`, `Ctrl-t` twice, then `Ctrl-d` once.",
        start: `function format(seconds) {
‸return seconds / 3600;
}`,
        end: `function format(seconds) {
  return seconds / 3600;
}`,
        keys: ["i", "<C-t>", "<C-t>", "<C-d>", "<Esc>"],
      },
      {
        task: "Append `, true` with `A`, then use `Ctrl-o` and `0` to jump to the line start and type `await `.",
        start: `‸save(user), notify(user)`,
        end: `await save(user), notify(user), true`,
        keys: ["A", ", true", "<C-o>0", "await ", "<Esc>"],
        tip: "`Ctrl-o` runs one Normal-mode command, then puts you back in Insert mode.",
      },
      {
        task: "Type `log();` on the first line with `A`, then on the next line insert the same text again with `Ctrl-a`.",
        start: `‸start(); 
stop(); `,
        end: `start(); log();
stop(); log();`,
        keys: ["A", "log();", "<Esc>", "j", "A", "<C-a>", "<Esc>"],
      },
      {
        task: "Finish the word by completion: `A`, then `Ctrl-p` picks the closest earlier match.",
        start: `const calculateDiscount = 10;
‸total = price - calc`,
        end: `const calculateDiscount = 10;
total = price - calculateDiscount`,
        keys: ["A", "<C-p>", "<Esc>"],
      },
    ],
  },
];

const MARK = /[‸①②③④]/g;

export function parse(marked: string) {
  let text = "";
  let cursor = 0;
  const targets: number[] = [];
  let last = 0;
  for (const m of marked.matchAll(MARK)) {
    text += marked.slice(last, m.index);
    last = m.index + 1;
    if (m[0] === "‸") cursor = text.length;
    else targets["①②③④".indexOf(m[0])] = text.length;
  }
  return { text: text + marked.slice(last), cursor, targets };
}

/** Split ["ciw", "<Esc>"] into single key presses. */
export const presses = (keys: string[]) =>
  keys.flatMap((k) => k.match(/<(?:C-.|CR|Esc)>|[\s\S]/g) ?? []);
