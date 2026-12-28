# nvim-school

Modular exercises to code at max speed in Neovim.
Pick any topic — each module is self-contained. Do them in any order.

## Practise in the browser

**[girgetto.github.io/vim-school](https://girgetto.github.io/vim-school/)** has short, self-checking drills
for the modules in this repo, in a live Vim editor. Nothing to install. See [web/](web/README.md) for the source.

## Modules

| # | Topic | Key skills |
|---|-------|-----------|
| 01 | [Motions](01-motions/README.md) | h/j/k/l, w/b/e, f/t, 0/$ |
| 02 | [Operators](02-operators/README.md) | d/c/y/>, =, combined with motions |
| 03 | [Text Objects](03-text-objects/README.md) | iw/aw, i{/a{, i"/a", it/at |
| 04 | [Visual Mode](04-visual-mode/README.md) | v/V/^V, selecting + acting |
| 05 | [Search & Replace](05-search-and-replace/README.md) | /, ?, *, :%s, cgn |
| 06 | [Jumps & Marks](06-jumps-and-marks/README.md) | Ctrl-o/i, m/`, '', g;/g,, % |
| 07 | [Registers](07-registers/README.md) | "ayy, "ap, :reg, clipboard |
| 08 | [Macros](08-macros/README.md) | qa, @a, @@, recursive macros |
| 09 | [Splits & Tabs](09-splits-and-tabs/README.md) | :sp/:vs, Ctrl-w moves, :tabnew |
| 10 | [Coding Workflow](10-coding-workflow/README.md) | LSP (gd/gr/K), quickfix, diagnostics |
| 11 | [Command-line mode](11-command-line-mode/README.md) | :g, :v, :norm, ranges, q: |
| 12 | [Buffers](12-buffers/README.md) | :ls, :bn/:bp, :b#, Ctrl-^, :bufdo |
| 13 | [Insert mode shortcuts](13-insert-mode/README.md) | Ctrl-w/u/r/o, Ctrl-t/d, Ctrl-r= |

## How to use

cd into any module folder and open the exercise file:

```bash
cd 03-text-objects && nvim exercise.ts
```

For modules with two exercise files (09, 12), open both at once:

```bash
cd 09-splits-and-tabs && nvim exercise.ts exercise-b.ts
cd 12-buffers && nvim exercise.ts exercise-b.ts
```
