// nvim-school — Module 11: Command-line mode
// Open this file in Neovim and complete the tasks below.

// TASK 1: Delete every line that contains the word "TODO" using `:g/TODO/d`.
// There are four TODO comments scattered below — remove them all in one command.
// SOLUTION 1: `:g/TODO/d<Enter>` — every matching line is deleted instantly.

// TODO: remove this placeholder
function buildApiUrl(base: string, path: string): string {
  // TODO: add query string support
  return `${base}/${path.replace(/^\//, "")}`;
}

// TODO: handle trailing slashes
function normalizeUrl(url: string): string {
  return url.trim().replace(/\/$/, "");
}

// TODO: validate URL format
function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// TASK 2: Comment out every line in the `httpMethods` array below using `:norm I// `.
// Position your cursor anywhere in the array, visually select the four value lines
// with `V`, then type `:norm I// ` and press Enter.
// SOLUTION 2: Visual-select lines, then `:'<,'>norm I// <Enter>` — each line gets `// ` prepended.
const httpMethods = [
  "GET",
  "POST",
  "PUT",
  "DELETE",
];

// TASK 3: Use `:%s/httpMethods/HTTP_METHODS/g` to rename the constant above throughout the file.
// SOLUTION 3: `:%s/httpMethods/HTTP_METHODS/g<Enter>` — renames every occurrence in one shot.

type RequestOptions = {
  method: string;
  headers: Record<string, string>;
  body?: string;
};

function buildRequest(
  url: string,
  method: string,
  payload?: Record<string, unknown>
): RequestOptions {
  return {
    method: method.toUpperCase(),
    headers: { "Content-Type": "application/json" },
    body: payload ? JSON.stringify(payload) : undefined,
  };
}

// TASK 4: Use `:g/console\.log/d` to delete every console.log line below without touching the rest.
// SOLUTION 4: `:g/console\.log/d<Enter>` — the backslash escapes the dot so it matches literally.
async function sendRequest(
  url: string,
  options: RequestOptions
): Promise<unknown> {
  console.log("Sending request to:", url);
  const response = await fetch(url, options);
  console.log("Response status:", response.status);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  console.log("Parsing response body");
  return response.json();
}

// TASK 5: Use `:v/^\/\//d` to delete every line that does NOT start with `//` in the block below.
// (`:v` is the inverse of `:g` — it acts on non-matching lines.)
// Visually select only the comment block lines below, then run the command.
// SOLUTION 5: Select lines with `V`, then `:'<,'>v/^\/\//d<Enter>` — non-comment lines are removed.
// endpoint: POST /api/users
// body: { name, email }
// returns: 201 Created with user object
const _placeholder = true;
// auth: Bearer token required
const _anotherPlaceholder = false;
// rate-limit: 100 req/min

// TASK 6: Use `q:` to open the command history window.
// Scroll up with `k` to find one of your earlier `:g` commands, press `<Enter>` to re-run it.
// SOLUTION 6: `q:` opens a buffer of past commands. Navigate with `j/k`, press `<Enter>` on any line to execute.

void buildApiUrl;
void normalizeUrl;
void isValidUrl;
void buildRequest;
void sendRequest;
