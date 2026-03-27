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

void getUser;
void deleteUser;
void updateUser;
void config;
void devConfig;
void (undefined as unknown as EventType);
