# vim-school web trainer

The practice page published at <https://girgetto.github.io/vim-school/>. A static Vite site: CodeMirror with
[codemirror-vim](https://github.com/replit/codemirror-vim), and no backend.

```bash
npm install
npm run dev      # local server
npm run build    # type-check and build into dist/
npx playwright install chromium && npm test   # run after a build
```

## Adding a drill

Drills live in `src/lessons.ts`, grouped by module folder. In `start`, `‸` marks the cursor and `①②③` mark cursor
targets; `end` is the text to reach. `keys` is the reference answer: it sets the key count to aim for, and the tests
replay it, so a drill that can't be solved as written fails the build.

Cheat sheets and tips are read from each module's `README.md` at build time.

## Publishing

`.github/workflows/pages.yml` tests and deploys on every push to `main`. It needs one setting, once:
**Settings → Pages → Source: GitHub Actions**.
