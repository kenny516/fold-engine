# fold-engine

**Give your AI a paper engineer.** fold-engine turns "a box for a 60 × 40 × 100 mm candle"
or "a pop-up card of an old town" into a dieline that is guaranteed to work: it builds the
pattern, folds it in 3D, checks every edge, flap, cut and glue tab, and writes cut files for a
printer, a Cricut, a laser or a die cutter, plus an animated 3D preview.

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
- **Your own shapes**: when no template fits, describe the net panel by panel ("a 30 mm wall on
  the bottom edge of the base, folded at 90°") and the engine computes the outlines, folds it and
  checks it the same way, down to which edges almost meet and by how much. Made for AI agents.
- **3D fold preview**: one self-contained HTML file. The box folds itself, or goes one step at a
  time: the model holds still, the panels that fold are outlined in blue, the camera turns toward
  them and each step says what to do ("Fold the two dust flaps in to a right angle"). Orbit it,
  see the checks and download the cut files.
- **MCP server** for Claude and any MCP client, a **CLI**, a **TypeScript library**, and a
  **Claude Code plugin** with a skill that teaches the whole workflow.

| | |
|---|---|
| ![Box with lid](docs/images/telescope.jpg) | ![Drawer box](docs/images/drawer.jpg) |
| ![Octagonal prism box](docs/images/prism.jpg) | ![Counter display](docs/images/display.jpg) |
| ![Printable dieline](docs/images/dieline.jpg) | ![The checker on a broken pattern](docs/images/checker.jpg) |

## Pop-up cards

![A kirigami old town opening](docs/images/popup-old-town.gif)

New in 0.2. Describe a card as a list of elements and the engine builds the dieline, opens and
closes it in 3D, and checks it at every angle:

- **Blocks cut from the card** (kirigami, parallel folds), seen half open at 90°: buildings with
  flat, gable, arch, stepped, spire, crenellated, saw-tooth or custom roofs, windows and doors.
  One sheet, no glue.
- **V-folds glued across the spine**, seen open flat at 180°: trees, a forest, mountains, hearts,
  a house, a castle or any outline, layered from back to front, in colour.
- **Checks**: paper left between cuts and at the edges, roofs that would cut into the back page,
  that every fold and glue tab moves without tearing (45 angles from closed to flat), that nothing
  collides while the card opens and closes (every 4°), that everything closes flat inside the card,
  and that glue tabs land on paper.
- **Exports**: printable SVG with valley and mountain folds and the glue tab positions, Cricut and
  laser SVG, DXF, the card as JSON, and a preview page that opens and closes the card.

```
$ fold-engine card my-card.json

RESULT: NOT READY. 1 problem found. Fix them and check again.
  ✓ Moves as one piece of paper: every fold and glue tab holds from closed to flat (45 angles)
  ✓ Nothing collides while it opens and closes: checked every 4° from 4° to 180°
  ✗ Closes flat inside the card: 1 problem
  [ERROR STICKS_OUT] Town hall sticks 3.8 mm out of the card when it is closed.
      fix: Depth + height + roof must be at most 105 mm on this 105 mm page (now 109 mm): lower the block or its roof, or make it shallower.
```

| | |
|---|---|
| ![Kirigami old town](docs/images/popup-old-town.jpg) | ![Kirigami castle](docs/images/popup-castle.jpg) |
| ![Layered forest of V-folds](docs/images/popup-forest.jpg) | ![Heart V-folds](docs/images/popup-love.jpg) |
| ![The forest card opening](docs/images/popup-forest.gif) | ![Pop-up card dieline](docs/images/popup-dieline.jpg) |

A card is plain JSON:

```jsonc
{
  "name": "Old town",
  "card": { "width": 150, "depth": 105 },          // closed size, mm
  "elements": [
    { "type": "step", "x": 10, "width": 20, "depth": 24, "height": 54, "roof": "spire", "windows": { "rows": 4, "cols": 2 } },
    { "type": "step", "x": 34, "width": 26, "depth": 18, "height": 34, "roof": "gable", "door": true }
  ]
}
```

```jsonc
{ "type": "vfold", "at": 76, "angle": 60, "width": 92, "height": 54, "shape": "forest", "color": "#3f6b4c" }
```

`fold-engine cards` (or the `list_popup_parts` tool) prints every field, the rules and four example
cards: `old-town`, `castle`, `forest` and `love`.

## Use it from Claude Code (plugin)

```bash
/plugin marketplace add kenny516/fold-engine
/plugin install fold-engine@fold-engine
```

Then ask: *"Make me a hexagonal box for a candle 70 mm wide and 90 mm high, white board, to cut on my Cricut."*
Or: *"Make me a pop-up birthday card with a little city skyline, to cut on my Cricut."*
The plugin (in [`plugin/`](plugin)) installs nothing on your computer: it ships the
`designing-packaging` and `designing-popup-cards` skills and connects Claude to the hosted Fold Engine server.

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
| `design_pattern` | Build, fold and check a net the model designed itself (panels by size and edge), return the report, the step-by-step guide, the files and the preview |
| `check_pattern` | Fold and check any pattern JSON, including ones the model wrote or edited |
| `export_pattern` | SVG, Cricut, laser, DXF, JSON and the 3D preview for a pattern |
| `list_popup_parts` | How to describe a pop-up card: elements, fields, shapes, rules and example cards |
| `make_popup_card` | Build a pop-up card, check it while it opens and closes, return the report, the files and the preview |

The local server writes files to `./fold-engine-output` unless you pass `out_dir` or set
`FOLD_ENGINE_OUT`. The hosted server returns them as resources instead.

## CLI

```bash
npm install && npm run build
node dist/cli.js list
node dist/cli.js make telescope --length 120 --width 120 --height 60 --finish black --sheet A3
node dist/cli.js check my-pattern.json
node dist/cli.js nets                      # how to describe your own box
node dist/cli.js design my-net.json --sheet A4
node dist/cli.js cards
node dist/cli.js card old-town --sheet A4
node dist/cli.js card my-card.json --formats svg,cricut,preview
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

import { makeCard, CARD_PRESETS, toCardPreviewHtml } from "fold-engine";

const { pattern: card, report: cardReport } = makeCard(CARD_PRESETS.castle.spec);
writeFileSync("castle.html", toCardPreviewHtml(card, cardReport));
```

## Your own nets

A net describes a box the way you would draw it: one panel lies flat, every other panel folds on
an edge of another one. Edges are named as they lie on the flat sheet (`top`, `bottom`, `left`,
`right`), so the AI never computes a coordinate.

```jsonc
{
  "name": "Tray 80 x 60 x 30 mm", "size": [80, 60, 30], "closedSides": 5,
  "panels": [
    { "id": "base", "width": 80, "height": 60 },
    { "id": "front", "on": "base", "edge": "bottom", "height": 30 },
    { "id": "lf", "label": "Corner flap", "on": "left", "edge": "bottom", "height": 14,
      "insetEnd": 0.6, "taperEnd": 4, "glueTo": "front" }
    // ...
  ],
  "steps": [{ "say": "Fold the corner flaps in", "folds": ["lf", "lb", "rf", "rb"] }, ...]
}
```

Panels can be rectangles, trapezoids (`taper`), rounded flaps (`round`), regular polygons
(`sides`) or any outline (`points`). The result lists every problem in the net's own terms
("front.left and left.right end up side by side 2.0 mm apart"), the edges left open and each
panel's edge names. `node dist/cli.js nets` prints the full guide. Three fresh AI agents given
only that guide designed a hexagonal gift box, a pen tray with sloped walls and a mailer box,
each folding correctly in two or three rounds.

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

Pop-up cards are closed loops of paper, so they are not folded one panel at a time: each
mechanism has its exact motion as a function of the opening angle. A block is a parallelogram
linkage (its front stays parallel to the back page, its top parallel to the floor). A V-fold is a
spherical linkage: its centre fold is perpendicular to both glue lines, so it is the normalised
cross product of their directions. The checker sweeps the opening angle and measures how far
every fold, loop and glue tab drifts (it must stay under 0.05 mm), tests every pair of panels for
collisions, and folds the card shut to see what sticks out. 120 random cards are generated in the
tests; each one either passes or reports problems that come with a fix.

## Roadmap

- Pop-up cards: steps on steps, floating layers, pull tabs and rotating wheels; pop-ups in the online workshop.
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
