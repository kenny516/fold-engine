# fold-engine

**Give your AI a packaging engineer.** fold-engine turns "a box for a 60 × 40 × 100 mm candle"
into a dieline that is guaranteed to fold: it builds the pattern from a parametric template,
folds it in 3D, checks every edge, flap and lid, and writes cut files for a printer, a Cricut,
a laser or a die cutter, plus an animated 3D preview of the box folding itself.

![A reverse tuck end box folding itself](docs/images/fold.gif)

Language models are bad at this. On the ORIGAMISPACE benchmark (NeurIPS 2025) the best models
predict the folded shape of a pattern about 42% of the time, against 98% for human experts, and
people pay freelancers to turn AI-made packaging into dielines that actually fold. fold-engine
does the geometry so the model only has to choose the box and its size, and it answers in a way
the model can act on: every problem comes with a code, the panels involved and a fix.

```
$ fold-engine make reverse-tuck-end --length 60 --width 40 --height 100 --tuck 120

RESULT: NOT READY. 2 problems found. Fix them and check again.
  ✓ Fold lines on panel edges: 12 folds
  ✓ Edges meet once folded: 1 seam closed
  ✓ Nothing goes through anything: 6 stacked pairs in the right order
  ✗ Folded size and closed sides: 2 problems
  [ERROR TUCK_TOO_LONG] Top tuck flap sticks 19.6 mm out of the box once folded.
      fix: Make it at least 21 mm shorter.
```

## What it does

- **7 parametric box families**: reverse and straight tuck end cartons, open tray, box with lid
  (telescope), drawer box (tray + sleeve), prism boxes with 3 to 12 sides, counter display.
  Sizes are inside sizes in millimetres; board thickness is compensated.
- **A fold checker** that folds the pattern rigidly in 3D and verifies:
  fold lines sit on both panels, nothing overlaps on the flat sheet, closing edges meet,
  glue flaps lie flat on their target, lids fit the opening, no panel goes through another,
  stacked flaps are in a possible order, internal flaps stay inside, the folded size matches,
  every side that should be closed is closed, and the layout fits the sheet.
- **Exports**: printable SVG dieline (cut, fold, glue, labels, legend), Cricut / Silhouette SVG,
  laser SVG (red cut, blue score), DXF R12 for LightBurn / CAD, the pattern as JSON.
- **3D fold preview**: one self-contained HTML file. The box folds step by step with the
  assembly instructions, then you can orbit it, scrub the timeline, see the checks and download
  the cut files.
- **MCP server** for Claude and any MCP client, a **CLI**, a **TypeScript library**, and a
  **Claude Code plugin** with a skill that teaches the whole workflow.

| | |
|---|---|
| ![Box with lid](docs/images/telescope.jpg) | ![Drawer box](docs/images/drawer.jpg) |
| ![Octagonal prism box](docs/images/prism.jpg) | ![Counter display](docs/images/display.jpg) |
| ![Printable dieline](docs/images/dieline.jpg) | ![The checker on a broken pattern](docs/images/checker.jpg) |

## Use it from Claude Code (plugin)

```bash
/plugin marketplace add kenny516/fold-engine
/plugin install fold-engine@fold-engine
```

Then ask: *"Make me a hexagonal box for a candle 70 mm wide and 90 mm high, white board, to cut on my Cricut."*
The plugin (in [`plugin/`](plugin)) installs nothing on your computer: it ships the
`designing-packaging` skill and connects Claude to the hosted Fold Engine server.

### What the plugin connects to

- **Server:** `https://fold-engine-mcp.vercel.app/mcp` (MCP over Streamable HTTP), built from
  [`remote/`](remote) and `src/` in this repository. It computes each request from its own input
  and stores nothing ([privacy policy](PRIVACY.md)).
- **Files:** the tools return the cut files (SVG, Cricut, laser, DXF) and the pattern JSON as MCP
  resources, and a link to the 3D preview page, `https://fold-engine-mcp.vercel.app/preview`.
- **Preview:** the preview page loads three.js (`three@0.188.0`) from cdn.jsdelivr.net in your browser.

To keep everything on your computer, use the local server below instead.

## Use it from any MCP client

Hosted (nothing to install):

```json
{ "mcpServers": { "fold-engine": { "type": "http", "url": "https://fold-engine-mcp.vercel.app/mcp" } } }
```

Local, over stdio, with Node.js 20 or later. `server/fold-engine-mcp.js` is a readable,
dependency-free file that makes no network requests and writes the files to disk:

```json
{
  "mcpServers": {
    "fold-engine": { "command": "node", "args": ["/path/to/fold-engine/server/fold-engine-mcp.js"] }
  }
}
```

Tools:

| tool | what it does |
|---|---|
| `list_box_templates` | Box families, when to use each, every parameter with unit, default and range |
| `make_box` | Build a template with sizes, check it, return the report, the files and the preview |
| `check_pattern` | Fold and check any pattern JSON, including ones the model wrote or edited |
| `export_pattern` | SVG, Cricut, laser, DXF, JSON and the 3D preview for a pattern |

The local server writes files to `./fold-engine-output` unless you pass `out_dir` or set
`FOLD_ENGINE_OUT`. The hosted server returns them as resources instead.

## CLI

```bash
npm install && npm run build
node dist/cli.js list
node dist/cli.js make telescope --length 120 --width 120 --height 60 --finish black --sheet A3
node dist/cli.js check my-pattern.json
```

## Library

```ts
import { buildFromTemplate, validate, toSvg, toPreviewHtml } from "fold-engine";

const box = buildFromTemplate("drawer", { length: 110, width: 70, height: 30, thickness: 0.4 });
const report = validate(box, { sheet: "cricut-12x12" });
if (report.ok) {
  writeFileSync("drawer.svg", toSvg(box, { profile: "cricut" }));
  writeFileSync("drawer.html", toPreviewHtml(box, report));
}
```

## Patterns

A pattern is plain JSON, so a model can write or edit one and have it checked:

```jsonc
{
  "name": "Cube",
  "material": { "thickness": 0.3, "finish": "kraft" },
  "panels": [
    { "id": "bottom", "role": "base", "outline": [[0,0],[50,0],[50,50],[0,50]] },
    { "id": "front", "parent": "bottom", "hinge": { "a": [0,0], "b": [50,0] }, "angle": 90,
      "outline": [[0,-50],[50,-50],[50,0],[0,0]] }
    // ...
  ],
  "glue": [],
  "seams": [],
  "expect": { "main": { "bbox": [50, 50, 50], "faces": 6 } }
}
```

- Outlines are in millimetres on the flat sheet, viewed from the printed side, y up.
- `angle` is the fold in degrees once assembled; positive folds away from the printed side.
- `layer` orders flaps that end up on top of each other (0 outside, 1 just inside...).
- `pieces` hold separate pieces of board and how they are assembled (`pose`).

## How the checker works

Each panel is a rigid polygon. Folding walks the fold tree from the root panel and rotates every
child about its fold line (Rodrigues rotation), so the folded state is exact. The checks then
run on that geometry: polygon clipping for overlaps and glue contact, segment / triangle tests
on slightly shrunk panels for collisions, plane tests for stacking, and the union of panels on
each face of the bounding box for closure. The test suite folds 840 random boxes across all
templates and board thicknesses, plus targeted broken patterns that each checker must catch.

## Roadmap

- v0.2: pop-up cards (v-folds and parallel folds with an opening animation).
- More families: auto-lock bottom, mailer box, gable box, pillow box.
- Windows and hang tabs, print artwork mapped onto the 3D preview, PDF export.
- Nesting several copies on a sheet.

## Development

```bash
npm install
npm run build   # tsc, the inlined 3D viewer, server/ and remote/api/
npm test
```

`server/` (the local stdio server, unminified) and `remote/api/` (the hosted server's Vercel
functions) are built from `src/`, `viewer/` and `remote/src/` and committed on purpose: they are
what runs. CI fails if either is out of date. The Vercel project uses `remote/` as its root
directory and runs no build step, so each push to `main` deploys exactly the committed functions.

## License

[MIT](LICENSE)
