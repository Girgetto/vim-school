/** A CodeMirror + Vim editor with the few Vim features the modules need and the engine lacks:
 *  buffers, the `q:` window, `Ctrl-r =`, and Insert-mode `Ctrl-a` / `Ctrl-n` / `Ctrl-p`. */
import { EditorState, StateEffect, StateField } from "@codemirror/state";
import { Decoration, EditorView, drawSelection, lineNumbers, type DecorationSet } from "@codemirror/view";
import { history } from "@codemirror/commands";
import { ensureSyntaxTree, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { classHighlighter } from "@lezer/highlight";
import { javascript } from "@codemirror/lang-javascript";
import { CodeMirror, getCM, vim, Vim } from "@replit/codemirror-vim";
import type { Snapshot } from "./lessons";

export type Mode = "normal" | "insert" | "visual" | "command";

interface Buffer {
  id: number;
  name: string;
  state: EditorState;
  saved: string;
}

const HISTORY = "[Command Line]";
const isMac = /Mac|iP/.test(navigator.platform);

// The engine looks for HTML tags; teach `it` and `at` about JSX.
(CodeMirror as any).findEnclosingTag = (cm: any, pos: { line: number; ch: number }) => {
  const state: EditorState = cm.cm6.state;
  const offset = cm.indexFromPos(pos);
  const range = (n: { from: number; to: number }) => ({ from: cm.posFromIndex(n.from), to: cm.posFromIndex(n.to) });
  for (let node = ensureSyntaxTree(state, state.doc.length)?.resolveInner(offset, 1) ?? null; node; node = node.parent) {
    const { firstChild: open, lastChild: close } = node;
    if (open?.name === "JSXOpenTag" && close?.name === "JSXCloseTag") return { open: range(open), close: range(close) };
  }
};

const setTarget = StateEffect.define<number | null>();
const targetField = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(deco, tr) {
    deco = deco.map(tr.changes);
    for (const e of tr.effects)
      if (e.is(setTarget))
        deco =
          e.value === null || e.value >= tr.state.doc.length
            ? Decoration.none
            : Decoration.set(Decoration.mark({ class: "target" }).range(e.value, e.value + 1));
    return deco;
  },
  provide: (f) => EditorView.decorations.from(f),
});

/** Integer arithmetic for the `Ctrl-r =` register. Returns null if the input isn't a plain sum. */
export function calculate(src: string): number | null {
  const tokens = src.match(/\d+(?:\.\d+)?|[-+*/%()]|\S/g) ?? [];
  let i = 0;
  const atom = (): number => {
    const t = tokens[i++];
    if (t === "-") return -atom();
    if (t === "(") {
      const v = sum();
      return tokens[i++] === ")" ? v : NaN;
    }
    return t && /^\d/.test(t) ? Number(t) : NaN;
  };
  const product = (): number => {
    let v = atom();
    while (/^[*/%]$/.test(tokens[i] ?? "")) {
      const op = tokens[i++];
      const r = atom();
      if (op === "*") v *= r;
      else if (op === "%") v %= r;
      else v = Number.isInteger(v) && Number.isInteger(r) ? Math.trunc(v / r) : v / r;
    }
    return v;
  };
  const sum = (): number => {
    let v = product();
    while (/^[-+]$/.test(tokens[i] ?? "")) v = tokens[i++] === "+" ? v + product() : v - product();
    return v;
  };
  const v = sum();
  return i === tokens.length && Number.isFinite(v) ? v : null;
}

export class VimEditor {
  view: EditorView;
  /** Called after every key press and change, once Vim has settled. */
  onSettle: () => void = () => {};
  /** Called for each key press that counts towards the total. */
  onKey: (label: string) => void = () => {};
  onMessage: (text: string) => void = () => {};

  private buffers: Buffer[] = [];
  private current = 0;
  private alternate: number | null = null;
  private nextId = 1;
  private ran: string[] = [];
  private awaitingRegister = false;
  private insertStart: { pos: number; lastInserted: string } | null = null;
  private lastInserted = "";
  private completion: { from: number; to: number; words: string[]; i: number } | null = null;
  private timer = 0;
  private deferred: (() => void)[] = [];

  constructor(private host: HTMLElement) {
    this.view = new EditorView({ parent: host, state: this.makeState("") });
    host.addEventListener("keydown", (e) => this.keydown(e), true);
    // Keyboard only: a click focuses the editor but never moves the cursor.
    this.view.contentDOM.addEventListener(
      "mousedown",
      (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.view.focus();
      },
      true,
    );
    this.defineCommands();
  }

  get cm(): any {
    return getCM(this.view);
  }

  get mode(): Mode {
    const { vim: v, dialog } = this.cm.state;
    if (dialog?.querySelector("input")) return "command"; // notices like "3 lines yanked" are dialogs too
    if (v?.insertMode) return "insert";
    return v?.visualMode ? "visual" : "normal";
  }

  /** Keys typed so far of an unfinished command, such as `2d`. */
  get pending(): string {
    return this.cm.state.vim?.status ?? "";
  }

  /** True when no command, prompt or Insert session is in progress. */
  get idle(): boolean {
    return this.mode === "normal" && !this.cm.state.vim.insertModeReturn && this.buffer.name !== HISTORY;
  }

  get cursor(): number {
    return this.view.state.selection.main.head;
  }

  get buffer(): Buffer {
    return this.buffers[this.current]!;
  }

  get position(): string {
    const line = this.view.state.doc.lineAt(this.cursor);
    return `${line.number}:${this.cursor - line.from + 1}`;
  }

  snapshot(): Snapshot {
    this.store();
    const files = Object.fromEntries(this.buffers.map((b) => [b.name, b.state.doc.toString()]));
    return {
      file: this.buffer.name,
      files,
      dirty: this.buffers.filter((b) => files[b.name] !== b.saved).map((b) => b.name),
      ran: this.ran,
      yanked: Vim.getRegisterController().getRegister('"').toString(),
      highlighted: !!this.cm.state.vimPlugin?.query,
    };
  }

  /** Forget the commands seen so far, so the next step needs its own. */
  clearRan() {
    this.ran = [];
  }

  load(text: string, cursor: number, others: Record<string, string> = {}, commands: string[] = []) {
    this.deferred = [];
    this.cm.state.closeVimNotification?.();
    Vim.resetVimGlobalState_();
    Vim.setOption("pcre", false); // use Vim's own regular expressions, as the modules do
    const past = (Vim as any).getVimGlobalState_().exCommandHistoryController;
    commands.forEach((c) => past.pushInput(c));
    past.reset();
    this.nextId = 1;
    this.buffers = [this.makeBuffer("exercise.ts", text)];
    for (const [name, body] of Object.entries(others)) this.buffers.push(this.makeBuffer(name, body));
    this.current = 0;
    this.alternate = this.buffers[1]?.id ?? null;
    this.ran = [];
    this.lastInserted = "";
    this.insertStart = this.completion = null;
    this.awaitingRegister = false;
    this.view.setState(this.buffer.state);
    this.view.dispatch({ selection: { anchor: cursor } });
  }

  target(pos: number | null) {
    this.view.dispatch({ effects: setTarget.of(pos) });
  }

  // ── buffers ────────────────────────────────────────────────

  private makeState(doc: string): EditorState {
    return EditorState.create({
      doc,
      extensions: [
        vim(),
        history(),
        drawSelection(),
        EditorState.allowMultipleSelections.of(true), // block-wise visual mode
        lineNumbers(),
        indentUnit.of("  "),
        EditorState.tabSize.of(2),
        javascript({ typescript: true, jsx: true }),
        syntaxHighlighting(classHighlighter),
        targetField,
        EditorView.lineWrapping,
        EditorView.contentAttributes.of({ "aria-label": "Vim practice editor", autocapitalize: "off", spellcheck: "false" }),
        EditorView.updateListener.of(() => this.settle()),
      ],
    });
  }

  private makeBuffer(name: string, text: string): Buffer {
    return { id: this.nextId++, name, saved: text, state: this.makeState(text) };
  }

  private store() {
    if (this.buffers.length) this.buffer.state = this.view.state;
  }

  private show(index: number) {
    if (index === this.current || !this.buffers[index]) return;
    this.store();
    this.alternate = this.buffer.id;
    this.current = index;
    this.view.setState(this.buffer.state);
    this.view.focus();
    this.settle();
  }

  private showAlternate() {
    const i = this.buffers.findIndex((b) => b.id === this.alternate);
    if (i < 0) this.onMessage("E23: No alternate file");
    else this.show(i);
  }

  private close(index: number) {
    if (this.buffers.length === 1) return this.onMessage("This is the last buffer.");
    const back = this.buffers.findIndex((b) => b.id === this.alternate);
    const keep = this.buffers[index === this.current ? (back >= 0 && back !== index ? back : index ? index - 1 : 1) : this.current]!;
    this.buffers.splice(index, 1);
    this.current = this.buffers.indexOf(keep);
    this.view.setState(keep.state);
    const other = this.buffers.find((b) => b !== keep);
    if (!this.buffers.some((b) => b.id === this.alternate) || this.alternate === keep.id) this.alternate = other?.id ?? null;
    this.view.focus();
    this.settle();
  }

  private find(query: string): number {
    if (/^\d+$/.test(query)) return this.buffers.findIndex((b) => b.id === Number(query));
    const exact = this.buffers.findIndex((b) => b.name === query);
    if (exact >= 0) return exact;
    const starts = this.buffers.findIndex((b) => b.name.startsWith(query));
    return starts >= 0 ? starts : this.buffers.findIndex((b) => b.name.includes(query));
  }

  private defineCommands() {
    // Swapping the editor state from inside a running command would pull the engine
    // out from under itself, so buffer changes wait until the command has returned.
    const command = (name: string, short: string, run: (arg: string) => void) =>
      Vim.defineEx(name, short, (_cm: unknown, params: any) => {
        const arg = String(params.argString ?? "").trim();
        this.deferred.push(() => run(arg));
        this.settle();
      });
    const step = (d: number) => () => this.show((this.current + d + this.buffers.length) % this.buffers.length);

    command("buffer", "b", (arg) => {
      if (arg === "#") return this.showAlternate();
      if (!arg) return;
      const i = this.find(arg);
      if (i < 0) this.onMessage(`E94: No matching buffer for ${arg}`);
      else this.show(i);
    });
    command("bnext", "bn", step(1));
    command("bprevious", "bp", step(-1));
    command("bNext", "bN", step(-1));
    command("bdelete", "bd", (arg) => {
      const i = arg ? this.find(arg) : this.current;
      if (i >= 0) this.close(i);
    });
    command("edit", "e", (arg) => {
      if (!arg) return;
      const i = this.buffers.findIndex((b) => b.name === arg);
      if (i >= 0) return this.show(i);
      this.buffers.push(this.makeBuffer(arg, ""));
      this.show(this.buffers.length - 1);
    });
    const list = () =>
      this.onMessage(
        this.buffers
          .map((b, i) => {
            const flag = i === this.current ? "%a" : b.id === this.alternate ? "# " : "  ";
            const text = i === this.current ? this.view.state.doc.toString() : b.state.doc.toString();
            return `${b.id} ${flag} ${text === b.saved ? " " : "+"} "${b.name}"`;
          })
          .join("\n"),
      );
    command("ls", "ls", list);
    command("buffers", "buffers", list);
    command("files", "files", list);
    const save = (all: boolean) => () => {
      this.store();
      const written = all ? this.buffers : [this.buffer];
      for (const b of written) b.saved = b.state.doc.toString();
      this.onMessage(written.map((b) => `"${b.name}" written`).join("\n"));
      this.settle();
    };
    command("write", "w", save(false));
    command("wall", "wa", save(true));
    command("bufdo", "bufd", (arg) => {
      for (let i = 0; i < this.buffers.length; i++) {
        this.show(i);
        for (const part of arg.split(/\s\|\s/)) Vim.handleEx(this.cm, part.trim());
      }
    });
  }

  // ── keys ───────────────────────────────────────────────────

  private settle() {
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.flush());
  }

  /** Finish what the last key started. Also runs before each key, so fast typing skips nothing. */
  private flush() {
    clearTimeout(this.timer);
    this.timer = 0;
    for (const run of this.deferred.splice(0)) run();
    this.onSettle();
  }

  private feed(key: string) {
    Vim.handleKey(this.cm, key, "user");
    this.settle();
  }

  private keydown(e: KeyboardEvent) {
    if (/^(Shift|Control|Alt|Meta|CapsLock|AltGraph|Dead)$/.test(e.key) || e.isComposing) return;
    if (e.metaKey) return;
    if (this.timer) this.flush();
    const inPrompt = (e.target as HTMLElement).tagName === "INPUT";
    let ctrl = e.ctrlKey && !e.altKey;
    let key = e.key.length === 1 && ctrl ? e.key.toLowerCase() : e.key;
    const take = () => {
      e.preventDefault();
      e.stopPropagation();
      this.settle();
    };

    // Browsers keep Ctrl-w, Ctrl-t and Ctrl-n for themselves outside macOS, so Alt stands in.
    if (!isMac && e.altKey && !e.ctrlKey && /^Key[WTN]$/.test(e.code)) {
      key = e.code.slice(3).toLowerCase();
      ctrl = true;
    }
    this.onKey(label(key, ctrl));

    if (inPrompt) {
      const input = e.target as HTMLInputElement;
      if (key === "Tab") {
        const m = /^(b(?:uffer)?\s+)(\S*)$/.exec(input.value);
        const i = m ? this.find(m[2]!) : -1;
        if (i >= 0) input.value = m![1] + this.buffers[i]!.name;
        return take();
      }
      if (key === "Enter") {
        const prefix = input.parentElement?.textContent?.trim().charAt(0) ?? ":";
        this.ran.push(prefix + input.value.trim());
      }
      return this.settle();
    }
    if (key === "Tab" && this.mode === "normal") return; // leave Tab free for page navigation
    if (this.mode === "normal" && ctrl && (key === "^" || key === "6")) {
      take();
      return this.showAlternate();
    }
    if (this.buffer.name === HISTORY && this.mode === "normal" && key === "Enter") {
      take();
      return this.runHistoryLine();
    }
    if (this.mode === "normal" && key === ":" && this.pending === "q") {
      take();
      this.feed("<Esc>"); // drop the engine's half-typed `q`
      this.cm.state.vim.status = "";
      return this.openHistory();
    }
    if (this.mode === "insert") {
      this.insertStart ??= { pos: this.cursor, lastInserted: this.lastInserted };
      const wasAwaiting = this.awaitingRegister;
      this.awaitingRegister = ctrl && key === "r";
      if (wasAwaiting && key === "=") {
        take();
        this.feed("_"); // finish the engine's `Ctrl-r` with the empty register
        return this.openCalculator();
      }
      if (ctrl && key === "a") {
        take();
        return this.insert(this.insertStart?.lastInserted ?? "");
      }
      if (ctrl && (key === "n" || key === "p")) {
        take();
        return this.complete(key === "n" ? 1 : -1);
      }
      this.completion = null;
      if (key === "Escape" && this.insertStart) {
        this.lastInserted = this.view.state.sliceDoc(this.insertStart.pos, this.cursor) || this.insertStart.lastInserted;
        this.insertStart = null;
      }
    }
    if (e.altKey && ctrl) {
      take();
      return this.feed(`<C-${key}>`);
    }
    this.settle();
  }

  private insert(text: string) {
    this.view.dispatch(this.view.state.replaceSelection(text));
  }

  private openCalculator() {
    const box = document.createElement("span");
    const input = document.createElement("input");
    input.type = "text";
    input.setAttribute("aria-label", "Expression");
    box.append("=", input);
    this.cm.openDialog(
      box,
      (value: string) => {
        const result = calculate(value);
        if (result === null) this.onMessage(`E15: Invalid expression: "${value}"`);
        else this.insert(String(result));
        this.settle();
      },
      { bottom: true, selectValueOnOpen: false },
    );
  }

  private complete(direction: 1 | -1) {
    const { state } = this.view;
    if (!this.completion) {
      const to = this.cursor;
      const line = state.doc.lineAt(to);
      const prefix = /\w*$/.exec(state.sliceDoc(line.from, to))![0];
      const from = to - prefix.length;
      const text = state.doc.toString();
      const after: string[] = [];
      const before: string[] = [];
      for (const m of text.matchAll(/\w+/g)) {
        if (m.index === from || !m[0].startsWith(prefix) || m[0] === prefix) continue;
        (m.index > from ? after : before).push(m[0]);
      }
      // Forward from the cursor, wrapping; the typed prefix sits between the two ends.
      const words = [prefix, ...new Set([...after, ...before])];
      if (words.length === 1) return this.onMessage("Pattern not found");
      this.completion = { from, to, words, i: 0 };
    }
    const c = this.completion;
    c.i = (c.i + direction + c.words.length) % c.words.length;
    const word = c.words[c.i]!;
    this.view.dispatch({ changes: { from: c.from, to: c.to, insert: word }, selection: { anchor: c.from + word.length } });
    c.to = c.from + word.length;
  }

  private openHistory() {
    const past: string[] = (Vim as any).getVimGlobalState_().exCommandHistoryController.historyBuffer;
    const alternate = this.alternate;
    this.buffers.push(this.makeBuffer(HISTORY, [...past, ""].join("\n")));
    this.show(this.buffers.length - 1);
    this.view.dispatch({ selection: { anchor: this.view.state.doc.length } });
    this.returnAlternate = alternate;
  }
  private returnAlternate: number | null = null;

  private runHistoryLine() {
    const line = this.view.state.doc.lineAt(this.cursor).text;
    this.close(this.current);
    this.alternate = this.returnAlternate;
    if (!line) return;
    this.ran.push(":" + line);
    Vim.handleEx(this.cm, line);
    this.settle();
  }
}

function label(key: string, ctrl: boolean): string {
  const name = { Escape: "Esc", " ": "Space", Backspace: "⌫", ArrowLeft: "←", ArrowRight: "→", ArrowUp: "↑", ArrowDown: "↓" }[key] ?? key;
  return ctrl ? `Ctrl-${name}` : name;
}
