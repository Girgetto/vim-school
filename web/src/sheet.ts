/** Reads each module's cheat sheet from its README, so the page never drifts from the repo. */
const readmes = import.meta.glob<string>("../../[0-9]*/README.md", { query: "?raw", import: "default", eager: true });

export function readSheet(dir: string): { commands: [string, string][]; tips: string[] } {
  const md = readmes[`../../${dir}/README.md`] ?? "";
  const section = (title: string) => md.split(`\n## ${title}`)[1]?.split("\n## ")[0] ?? "";
  const commands = section("Core commands")
    .split("\n")
    .map((line) => /^\| (.+?) \| (.+) \|$/.exec(line.trim()))
    .filter((m) => m !== null && m[1] !== "Command")
    .map((m) => [m![1]!, m![2]!] as [string, string]);
  const tips = section("Tips & patterns")
    .split("\n")
    .flatMap((line) => /^\d+\. (.+)$/.exec(line)?.[1] ?? []);
  return { commands, tips };
}

/** Inline Markdown: code spans, bold and emphasis. Everything else is escaped. */
export function inline(md: string): string {
  // `*` is escaped inside code, so the emphasis pass below can run across code spans.
  const escape = (s: string, chars = /[&<>"]/g) => s.replace(chars, (c) => `&#${c.charCodeAt(0)};`);
  return md
    .split(/(``.+?``(?!`)|`[^`]+`)/)
    .map((part, i) => {
      if (i % 2 === 0) return escape(part);
      const code = part.startsWith("``") ? part.slice(2, -2).trim() : part.slice(1, -1);
      return `<kbd>${escape(code, /[&<>"*]/g)}</kbd>`;
    })
    .join("")
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
}
