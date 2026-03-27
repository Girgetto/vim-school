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

  void options;
  void url;
}

// TASK 8: Use `yiw` to copy the word `loadUsers` above, then `p` to paste it somewhere below.
// SOLUTION 8: cursor on `loadUsers`, press `yiw` to copy the word, move to target, press `p`.
