import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/instrument-sans";
import { VimEditor } from "./editor";
import { modules, parse, presses, type Drill, type Module } from "./lessons";
import { inline, readSheet } from "./sheet";

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const isMac = /Mac|iP/.test(navigator.platform);
const MIX_SIZE = 10;

interface Step {
  target?: number;
  say?: string;
  ok: () => boolean;
}

// ── progress: fewest keys used per drill, by "module/number" ──
const STORE = "vim-school:best";
let best: Record<string, number> = {};
try {
  best = JSON.parse(localStorage.getItem(STORE) ?? "{}") ?? {};
} catch {
  /* storage unavailable or damaged: start fresh */
}
const save = () => {
  try {
    localStorage.setItem(STORE, JSON.stringify(best));
  } catch {
    /* private browsing: progress lasts until the tab closes */
  }
};

const par = (d: Drill) => presses(d.keys).length;
const idOf = (m: Module, i: number) => `${m.id}/${i + 1}`;

// ── state ──
let list: { module: Module; index: number }[] = [];
let at = 0;
let mix = false;
let drill: Drill = modules[0]!.drills[0]!;
let steps: Step[] = [];
let stepAt = 0;
let used = 0;
let done = false;
let recent: string[] = [];

const editor = new VimEditor($("editor"));

const sameText = (a: string, b: string) => {
  const tidy = (s: string) => s.replace(/[ \t]+$/gm, "").replace(/\n+$/, "");
  return tidy(a) === tidy(b);
};

function route() {
  const [id = "", n] = location.hash.slice(1).split("/");
  if (id === "mix") {
    if (!mix || !n) {
      // Unsolved and over-long answers come up first, in random order.
      const all = modules.flatMap((module) => module.drills.map((_, index) => ({ module, index })));
      const weight = (x: (typeof all)[number]) => {
        const b = best[idOf(x.module, x.index)];
        const d = x.module.drills[x.index]!;
        return Math.random() + (b === undefined ? 0.5 : b > par(d) ? 0.4 : 0);
      };
      list = all.map((x) => ({ x, w: weight(x) })).sort((a, b) => b.w - a.w).slice(0, MIX_SIZE).map(({ x }) => x);
    }
    mix = true;
  } else {
    const module = modules.find((m) => m.id === id) ?? modules[0]!;
    list = module.drills.map((_, index) => ({ module, index }));
    mix = false;
  }
  at = Math.min(Math.max((Number(n) || 1) - 1, 0), list.length - 1);
  start();
}

function start() {
  const { module, index } = list[at]!;
  drill = module.drills[index]!;
  const { text, cursor, targets } = parse(drill.start);
  used = 0;
  stepAt = 0;
  done = false;
  recent = [];

  steps = [
    ...targets.map((target) => ({ target, ok: () => editor.cursor === target })),
    ...(drill.steps ?? []).map((s) => ({ say: s.say, ok: () => s.ok(editor.snapshot()) })),
  ];
  if (drill.end !== undefined) steps.push({ ok: () => sameText(editor.view.state.doc.toString(), drill.end!) });

  editor.load(text, cursor, drill.others, drill.history);
  editor.target(steps[0]?.target ?? null);

  $("task").innerHTML = inline(drill.task);
  $("tip").innerHTML = drill.tip ? inline(drill.tip) : "";
  $("message").hidden = true;
  $("answer").hidden = true;
  $("answer").innerHTML = drill.keys.map((k) => `<kbd>${escape(pretty(k))}</kbd>`).join("");
  $("reveal").setAttribute("aria-expanded", "false");
  $("reveal").textContent = "Show keys";
  document.body.classList.remove("done");
  $("next").textContent = at < list.length - 1 ? "Next drill" : mix ? "New mix" : "Next module";
  renderGoal(text);
  renderNav(module);
  renderSheet(module);
  update();
  editor.view.focus();
}

const pretty = (keys: string) =>
  keys.replace(/<CR>/g, "Enter").replace(/<Esc>/g, "Esc").replace(/<C-(.)>/g, "Ctrl-$1 ").trimEnd().replace(/ $/, "␣");

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function renderGoal(startText: string) {
  const goal = $("goal");
  goal.hidden = drill.end === undefined && !drill.steps;
  if (drill.end === undefined) {
    $("goal-text").innerHTML = `<ol>${steps.map((s) => (s.say ? `<li>${escape(s.say)}</li>` : "")).join("")}</ol>`;
    return;
  }
  // Mark the lines that aren't in the starting text, by longest common subsequence.
  const a = startText.split("\n");
  const b = drill.end.split("\n");
  const len = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      len[i]![j] = a[i] === b[j] ? len[i + 1]![j + 1]! + 1 : Math.max(len[i + 1]![j]!, len[i]![j + 1]!);
  const changed = new Set(b.keys());
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (a[i] === b[j]) changed.delete((i++, j++));
    else if (len[i + 1]![j]! >= len[i]![j + 1]!) i++;
    else j++;
  }
  $("goal-text").innerHTML = `<pre>${b
    .map((line, j) => `<span${changed.has(j) ? ' class="changed"' : ""}>${escape(line) || " "}</span>`)
    .join("")}</pre>`;
}

function renderNav(module: Module) {
  const solved = (m: Module) => m.drills.filter((_, i) => idOf(m, i) in best).length;
  $("modules").innerHTML =
    modules
      .map(
        (m) =>
          `<a href="#${m.id}/1" title="${solved(m)} of ${m.drills.length} solved"${!mix && m === module ? ' aria-current="page"' : ""}>${escape(m.name)} <small>${solved(m) || ""}</small></a>`,
      )
      .join("") + `<a href="#mix"${mix ? ' aria-current="page"' : ""}>Mix</a>`;
  const nav = $("modules");
  const active = nav.querySelector<HTMLElement>("[aria-current]");
  if (active) nav.scrollLeft = active.offsetLeft - nav.offsetLeft - 16;

  $("drills").innerHTML = list
    .map(({ module: m, index }, i) => {
      const b = best[idOf(m, index)];
      const state = b === undefined ? "" : b <= par(m.drills[index]!) ? "clean" : "solved";
      const word = { "": "not solved", solved: "solved, can be shorter", clean: "solved in the fewest keys" }[state];
      return `<a href="#${mix ? "mix" : m.id}/${i + 1}" class="${state}" title="${word}" aria-label="Drill ${i + 1}, ${word}"${i === at ? ' aria-current="step"' : ""}>${i + 1}</a>`;
    })
    .join("");
}

function renderSheet(module: Module) {
  const sheet = readSheet(module.dir);
  $("sheet-title").textContent = `${module.name} cheat sheet`;
  $("commands").innerHTML = sheet.commands.map(([k, v]) => `<div><dt>${inline(k)}</dt><dd>${inline(v)}</dd></div>`).join("");
  $("tips").innerHTML = sheet.tips.map((t) => `<li>${inline(t)}</li>`).join("");
}

function update() {
  const mode = editor.mode;
  document.body.dataset.mode = mode;
  $("mode").textContent = mode[0]!.toUpperCase() + mode.slice(1);
  $("file").textContent = editor.buffer.name;
  $("pos").textContent = editor.position;
  $("pending").textContent = recent.join(" ");
  $("count").textContent = `${used} ${used === 1 ? "key" : "keys"}, aim for ${par(drill)}`;
  $("goal-text")
    .querySelectorAll("li")
    .forEach((li, i) => li.classList.toggle("met", i < stepAt - steps.filter((s) => s.target !== undefined).length));
}

function check() {
  if (!done && used > 0 && editor.idle) {
    // A single command may satisfy a step, but the next one needs its own key press.
    const step = steps[stepAt];
    if (step?.ok()) {
      stepAt++;
      editor.clearRan();
      if (stepAt < steps.length) editor.target(steps[stepAt]!.target ?? null);
      else finish();
    }
  }
  update();
}

function finish() {
  done = true;
  editor.target(null);
  const { module, index } = list[at]!;
  const id = idOf(module, index);
  const goal = par(drill);
  best[id] = Math.min(best[id] ?? Infinity, used);
  save();
  document.body.classList.add("done");
  $("result").textContent =
    used <= goal
      ? `Solved in ${used} ${used === 1 ? "key" : "keys"}. That’s as short as our answer.`
      : `Solved in ${used} keys. It can be done in ${goal}. Restart to try, or press Enter to move on.`;
  renderNav(module);
  $("next").focus({ preventScroll: true });
}

function next() {
  if (at < list.length - 1) location.hash = `#${mix ? "mix" : list[at]!.module.id}/${at + 2}`;
  else if (mix) {
    mix = false; // draw a new selection
    if (location.hash === "#mix") route();
    else location.hash = "#mix";
  } else {
    const m = modules[modules.indexOf(list[at]!.module) + 1];
    location.hash = m ? `#${m.id}/1` : "#mix";
  }
}

editor.onKey = (key) => {
  if (done) return;
  used++;
  recent = [...recent.slice(-5), key];
  $("message").hidden = true;
};
editor.onSettle = check;
editor.onMessage = (text) => {
  $("message").textContent = text;
  $("message").hidden = false;
};

$("next").onclick = next;
$("restart").onclick = start;
$("reveal").onclick = () => {
  const show = $("answer").hidden;
  $("answer").hidden = !show;
  $("reveal").setAttribute("aria-expanded", String(show));
  $("reveal").textContent = show ? "Hide keys" : "Show keys";
  if (!done) editor.view.focus();
};
$("forget").onclick = () => {
  if (!confirm("Clear your progress on every drill?")) return;
  best = {};
  save();
  renderNav(list[at]!.module);
};
$("browser-keys").hidden = isMac;

// Ctrl-w closes the tab on Windows and Linux. Ask first if it's pressed out of habit.
if (!isMac)
  window.addEventListener("beforeunload", (e) => {
    if (editor.mode === "insert" && !done) e.preventDefault();
  });

window.addEventListener("hashchange", route);
route();
