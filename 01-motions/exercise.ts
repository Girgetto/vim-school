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
