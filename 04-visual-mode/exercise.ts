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

void calculateTotal([]);
void logEvent;
void logError;
void logWarning;
void alpha, beta, gamma;
