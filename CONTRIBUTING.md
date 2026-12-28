# Contributing to fold-engine

Thanks for looking. Bug reports, photos of boxes you cut, new box families and fixes to the
checker are all welcome.

## Before you start

- For a bug, open an issue with the command or the JSON you used and what you expected.
  If you cut the box, a photo of where it did not fit is the most useful thing you can add.
- For anything bigger than a small fix, open an issue first so we can agree on the shape.
- Issues labelled `good first issue` are small and come with the files to look at.

## Setup

Node.js 20 or later.

```bash
git clone https://github.com/kenny516/fold-engine && cd fold-engine
npm install        # also builds dist/
npm test
node dist/cli.js make tray --length 120 --width 80 --height 40
```

The site has its own package: `cd site && npm install && npm run dev`.

## How the code is laid out

| folder | what it holds |
|---|---|
| `src/templates/` | The box families. Each one is a `Template` (see `types.ts`): parameters with units and ranges, and a `build()` that draws the panels with `PatternBuilder` (`build.ts`). |
| `src/fold.ts`, `src/validate.ts` | Folding the pattern in 3D and every check. Each issue has a code, the panels involved and a fix. |
| `src/net.ts`, `src/design.ts` | Nets described panel by panel (`design_pattern`). |
| `src/instructions.ts`, `src/cues.ts` | The step-by-step guide and the arrows shown in the preview. |
| `src/popup/` | Pop-up cards: building, motion, checks and presets. |
| `src/export/` | SVG, DXF and the self-contained 3D preview pages. |
| `src/mcp/`, `src/mcp.ts` | The MCP tools, shared by the local and the hosted server. |
| `viewer/` | The Three.js viewer that goes inside the preview pages. |
| `remote/` | The hosted server on Vercel. |
| `site/` | The landing page and the online workshop (Next.js). |
| `plugin/` | The Claude Code plugin and its skills. |

## Adding a box family

1. Write the template in `src/templates/` (a new file, or next to a similar family). Use the
   existing ones as a model: `trays.ts` for open shapes, `tuck.ts` for tubes with end closures.
   Name each `B.step(...)` in plain words, they become the assembly guide.
2. Add it to `TEMPLATES` in `src/templates/index.ts`. The tests then fold it with its defaults
   and with random sizes and board thicknesses: it has to pass all of them.
3. Add at least one broken case to `test/engine.test.ts` that the checker must catch.
4. Add its short name and one-line description to `SHORT` in `site/lib/engine.ts` so it shows in
   the workshop.
5. Mention it in the skill (`plugin/skills/designing-packaging/SKILL.md`) and the README list.

## Before you open a pull request

```bash
npm run build
npm test
git status        # server/ and remote/api/ are built files, commit them too
```

CI fails if `server/` or `remote/api/` are out of date with `src/`. Keep messages to the user
plain and concrete: every issue says what is wrong, where, and how to fix it.

## Style

TypeScript, ES modules, no new runtime dependency without a good reason (the engine has two).
Sizes are millimetres everywhere. Keep pull requests small and focused on one thing.

## License

By contributing you agree that your work is released under the [MIT license](LICENSE).
