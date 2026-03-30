// nvim-school — Module 13: Insert mode shortcuts
// Open this file in Neovim and complete the tasks below.

// TASK 1: Position your cursor at the end of the mistyped function name below.
// Enter Insert mode with `A` (append at end of line), then use `Ctrl-w` repeatedly
// to delete the typo word-by-word and retype the correct name: `calculateDiscount`.
// SOLUTION 1: `A` enters insert at line end. `Ctrl-w` deletes one word back each press.

function calculateDisscount(price: number, percent: number): number {
  return price - (price * percent) / 100;
}

// TASK 2: The line below has a bad import path. Enter Insert mode at the end of the line with `A`,
// then use `Ctrl-u` to delete everything back to the quote character and retype the correct path.
// SOLUTION 2: `A` to enter insert, `Ctrl-u` wipes to line start — then retype from `"`.

import type { User } from "./models/wrongpath/user";

// TASK 3: Yank the string "Authorization" from the comment below (`yiw` on the word).
// Then go to the empty `headers` object, enter Insert mode inside the braces, and use
// `Ctrl-r "` to paste the yanked word without leaving Insert mode.
// SOLUTION 3: `yiw` on "Authorization", move into braces, `i` to insert, `Ctrl-r "` pastes the register.

// header name: Authorization
function buildAuthHeader(token: string): Record<string, string> {
  return {
    "": `Bearer ${token}`,
  };
}

// TASK 4: Use `Ctrl-r =` to insert a computed value.
// In the object below, place your cursor on the `_placeholder` line, enter Insert mode,
// delete the placeholder, and type `Ctrl-r = 60 * 60 * 24 <Enter>` to insert 86400.
// SOLUTION 4: delete placeholder text, type `Ctrl-r = 60 * 60 * 24<Enter>` — inserts 86400 inline.

const timeConstants = {
  secondsPerMinute: 60,
  secondsPerHour: 3600,
  secondsPerDay: _placeholder,
};

declare const _placeholder: number;

// TASK 5: The function body below is indented at the wrong level. Enter Insert mode on the
// `return` line, then use `Ctrl-t` twice to indent it two levels, and `Ctrl-d` once to dedent back.
// SOLUTION 5: In Insert mode, `Ctrl-t` indents one shiftwidth. `Ctrl-d` dedents one shiftwidth.

function formatDuration(seconds: number): string {
return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
}

// TASK 6: Use `Ctrl-o` to run a single Normal-mode command without leaving Insert mode.
// Start typing inside the string below (enter Insert at the end), then use `Ctrl-o b` to
// jump back one word and fix the typo "resuult" to "result", then continue typing.
// SOLUTION 6: While in Insert mode, `Ctrl-o b` jumps back one word (Normal move), then you're back in Insert.

function wrapResult(value: unknown): { resuult: unknown; ok: boolean } {
  return { resuult: value, ok: value !== null };
}

void calculateDiscount;
void buildAuthHeader;
void timeConstants;
void formatDuration;
void wrapResult;

// suppress unused import warning
type _UserImport = User;
