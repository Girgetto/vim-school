// nvim-school — Module 12: Buffers
// Open this file in Neovim and complete the tasks below.
// This module works best with at least two files open. Run:
//   nvim exercise.ts exercise-b.ts

// TASK 1: Run `:ls` to list all open buffers.
// Notice the `%` flag (current buffer) and `#` flag (alternate buffer) in the listing.
// SOLUTION 1: `:ls<Enter>` — you'll see both files listed with their buffer numbers and flags.

type User = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member" | "viewer";
};

type Session = {
  userId: string;
  token: string;
  expiresAt: number;
};

// TASK 2: Switch to `exercise-b.ts` using `:b exercise-b` (partial name, Tab-completes).
// Make a small edit there (add a space somewhere), then come back here with `:b exercise`.
// SOLUTION 2: `:b exercise-b<Tab><Enter>` jumps to the other buffer. `:b exercise<Tab><Enter>` returns.

function createSession(user: User): Session {
  return {
    userId: user.id,
    token: crypto.randomUUID(),
    expiresAt: Date.now() + 3600 * 1000,
  };
}

// TASK 3: Use `Ctrl-^` to toggle between this buffer and exercise-b.ts.
// Press `Ctrl-^` three times and notice it always flips between the last two buffers.
// SOLUTION 3: `Ctrl-^` is the fastest way to alternate between two files — no command needed.

function isSessionValid(session: Session): boolean {
  return session.expiresAt > Date.now();
}

function revokeSession(session: Session): Session {
  return { ...session, expiresAt: 0 };
}

// TASK 4: Open a third buffer with `:e /tmp/scratch.ts` (or any path).
// Then run `:ls` again and close the scratch buffer with `:bd`.
// Confirm you return to this buffer automatically.
// SOLUTION 4: `:e /tmp/scratch.ts<Enter>`, `:ls<Enter>`, `:bd<Enter>` — closes and returns to previous buffer.

function findUserById(users: User[], id: string): User | undefined {
  return users.find((u) => u.id === id);
}

// TASK 5: Run `:bufdo %s/Session/AuthSession/g` to rename the type across all open buffers at once.
// Then run `:bufdo u` to undo the rename in all buffers (so the file stays clean).
// SOLUTION 5: `:bufdo %s/Session/AuthSession/g<Enter>` applies to every buffer. `:bufdo u<Enter>` undoes it all.

type TokenPayload = {
  sub: string;
  iat: number;
  exp: number;
};

function decodeToken(token: string): TokenPayload {
  const parts = token.split(".");
  const payload = atob(parts[1]);
  return JSON.parse(payload) as TokenPayload;
}

// TASK 6: Use `:b#` to jump to the alternate buffer, make a trivial edit, then `:wall` to
// save all modified buffers at once.
// SOLUTION 6: `:b#<Enter>` jumps to alternate buffer. After editing, `:wall<Enter>` saves everything.

void createSession;
void isSessionValid;
void revokeSession;
void findUserById;
void decodeToken;
