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
// SOLUTION 2: Move cursor to `T` of `TODO`, press `D` — deletes to end of line, leaving `// ` intact.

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
