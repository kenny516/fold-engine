---
name: designing-packaging
description: Use when someone wants a box, carton, tray, gift box, drawer box, display, a folded shape of their own or any folded cardboard packaging, a dieline, or a cut file for a Cricut, Silhouette, laser or die cutter. Turns a product description into a checked, ready-to-cut pattern with the fold-engine MCP tools.
---

# Designing folded packaging with fold-engine

You have a packaging engine: `list_box_templates`, `make_box`, `design_pattern`, `check_pattern`, `export_pattern`.
Never draw a dieline by hand or guess flap sizes. The engine computes the pattern, folds it in 3D
and tells you exactly what is wrong. Your job is to pick the right box, size it for the product,
and react to the report.

## 1. Understand the product

Find out, or assume and say so:

- **Product size** (length × width × height in mm) and whether it is fragile or heavy.
- **How it is used**: shelf carton, gift, shipping, display on a counter, drawer that slides.
- **How it will be cut**: printer + scissors, Cricut / Silhouette (12 × 12 in mat), laser, die cutter.
- **Board**: see the table below. If unknown, use 0.4 mm folding carton (kraft or white).

| Board | thickness |
|---|---|
| 160-200 g paper | 0.2 |
| 250-300 g cardstock (Cricut) | 0.3-0.35 |
| folding carton / boxboard | 0.4-0.6 |
| chipboard / greyboard | 1-1.5 |
| E-flute corrugated | 1.5 |

## 2. Pick the template

Call `list_box_templates` once. Rules of thumb:

- Light retail product in a rectangular carton → `reverse-tuck-end` (default choice).
  Use `straight-tuck-end` when the front must stay uncut (window, print).
- Open container, insert, organiser → `tray`.
- Gift box that opens by lifting a lid → `telescope` (`lidDepth` = `height` for a full lid).
- Premium slide-out box, card deck, chocolates → `drawer`.
- Round-ish or eye-catching shape (hexagon, octagon, triangle) → `prism`.
- Point of sale, counter stand → `display`.

## 3. Size it

All sizes are **inside** sizes. Add play: 1 mm per side for rigid items, 2-3 mm for soft or
irregular ones. A 58 × 38 × 98 mm jar becomes length 60, width 40, height 100.
Leave `tuck`, `glue`, `dust` and `lidDepth` at 0 (auto) unless the user asks.
Pass `sheet` (A4, A3, letter, cricut-12x12, or "WxH") whenever you know how it will be cut.

## 4. Read the report and iterate

`make_box` prints `RESULT: folds correctly` or `RESULT: NOT READY`, every check, and every issue
with a code and a fix. Never tell the user a pattern is ready unless the result says it folds
correctly. Common fixes:

| code | what to do |
|---|---|
| `SHEET_TOO_SMALL` | Bigger sheet, smaller box, or (warning) cut each piece on its own sheet |
| `TUCK_TOO_LONG` | Lower `tuck` below the box height |
| `OVERLAP_SAME_LAYER` | Lower `dust` (dust flaps meet in the middle) |
| `GLUE_OVERHANG`, `GLUE_FLAP_TOO_BIG` | Lower `glue` |
| `FEATURE_TOO_SMALL` (warning) | Box too small for this board: thinner board or bigger box |

Change one thing at a time and call `make_box` again until it folds correctly.

## 5. Custom shapes: design your own net

When no template fits (sloped walls, a hexagon gift box with a tuck lid, a mailer, a sleeve, a stand),
describe the net yourself with `design_pattern`. Do not edit raw pattern JSON for a new shape:
`design_pattern` takes panels by size and the engine computes the exact outlines.

Use a net when no template fits: an unusual tray, a sleeve, a gift box with a hexagon lid, a stand.
You describe the flat sheet panel by panel, as you would draw it on paper. The engine computes the exact
outlines, folds the net in 3D and checks it like a template. Change the net until the result says
"folds correctly".

### The sheet
- Millimetres, y points up the sheet. The net is drawn with its printed (outside) face down on the table.
- The first panel lies flat: give it `width` and `height` (or `points`). It has no `on`.
- Every other panel folds `on` a panel, along one of its `edge`s.

### Edges
- Named as drawn on the flat sheet: `top`, `bottom`, `left`, `right`. The bottom edge of the front is
  the bottom edge on the sheet, whatever panel the front hangs from. Slanted panels get these names too
  whenever one edge clearly faces that way: prefer them.
- Every edge also has a number, `e0`, `e1`..., counter-clockwise from the panel's own fold line (e0). The
  numbers run the other way round on a mirror-image panel (a left wall and a right wall), so use the sheet names
  where you can. A hexagon's edge opposite its fold line is e3. Every result lists each panel's edge names.
- An edge starts at its end nearest the left of the sheet (vertical edges: nearest the bottom). `at`,
  `insetStart` and `taperStart` count from that end; `insetEnd`, `taperEnd` from the other.

### A panel
- `height`: how far it reaches from its fold line. `width`: length along the fold line (default: the whole edge).
- `inset`: shorten the fold line at both ends (clearance where flaps meet: 0.5 to 1.5 x board thickness).
- `taper`: pull the far corners in (flaps that must clear their neighbours). `round`: round the far corners.
- `sides`: a regular polygon on the fold line (prism ends, hexagonal lids); `width` is the side length.
- `points`: any shape, x along the fold line from its start, y away from the parent, including [0, 0] and [width, 0].
  The same points on a left and a right edge give mirror-image panels (x always runs from the start of the edge).
- `fold`: degrees, default 90. 180 lies flat against its parent, 60 for each wall of a hexagonal tube
  (around a tube the folds add up to 360). Positive folds up off the table: the printed side stays outside.
- `role`: `wall` (default), `base`, `lid` (checked to close the opening), `tuck` and `dust` (flaps that go inside),
  `glue` (set by `glueTo`), `flap`, `header`.
- `glueTo`: the panel a glue flap sticks to.
- `layer`: where two panels end up lying on each other, the one with the higher layer is further inside.
  Count from the outer wall at that spot: a glue flap on a wall is layer 1; a tuck flap that closes over that
  wall where glued corner flaps already sit needs layer 2. The check says which panel to move if two collide.

### The rest
- `steps`: [{ "say": "Fold the walls up and glue the tube", "folds": ["left", "back", "right"] }, ...].
  One short sentence each; they become the step-by-step guide. List every folding panel once.
- `seams`: free edges that must meet, e.g. [["left.right", "front.left"]] for the closing corner of a tube.
- `size`: folded size between panel mid-planes, in any order. This is the size you draw the panels at. The
  inside is `size` minus one board thickness, so for an inside of 200 x 70 x 50 mm in 0.5 mm board draw 200.5 x 70.5 x 50.5.
- `closedSides`: how many sides of the folded bounding box must be fully covered: 6 for a closed box, 5 for an
  open tray with walls of equal height. It only fits boxes with square corners and flat, full-height walls: leave it
  out for prisms, hexagons, sloped or uneven walls (lids and seams check those).
- `thickness` (mm, default 0.4), `finish` (kraft, white, black), `front` (panel facing the viewer in the preview).

### Tubes
- Around a tube the folds add up to 360: four walls at 90, six walls of a hexagon at 60. The glue flap that closes
  the tube folds by the same angle as the walls, and a seam between the last wall and the first checks the closing corner.

### Reading the result
- "CANNOT BE BUILT": the net itself is wrong (unknown edge, a panel wider than its edge). Fix what it says.
- "NOT READY": it folds, but something collides, overlaps on the flat sheet, misses or stays open. Each issue
  names the panels and says what to change. "Open edges" lists the edges of walls, bases and lids that nothing
  closes against: fine for an opening, a missing panel otherwise. "end up side by side N mm apart" means a size is off by about N mm.
- "Stays shut once closed": board springs back, so every fold must be held by something. Glue holds it; so does
  lying against a held panel on the side it would open toward (a tuck flap inside a wall, one layer further in;
  dust flaps under the lid). A bottom for heavy contents is best glued. LID_NOT_HELD, BASE_NOT_HELD
  and WALL_NOT_HELD mean nothing holds that panel; TUCK_NOT_ENGAGED means its tuck flap misses the walls;
  TUCK_SHALLOW and TUCK_NARROW mean the tuck goes in too little or covers too little of the wall.
- Common fixes: flaps that overlap on the flat sheet need a taper; a lid that misses needs the size of the
  opening; a tuck that collides is too long; a tube that does not close needs its folds to add up to 360.

### Example: open tray 80 x 60 x 30 mm with glued corners
{ "name": "Tray 80 x 60 x 30 mm", "size": [80, 60, 30], "closedSides": 5,
  "panels": [
    { "id": "base", "width": 80, "height": 60 },
    { "id": "front", "on": "base", "edge": "bottom", "height": 30 },
    { "id": "back", "on": "base", "edge": "top", "height": 30 },
    { "id": "left", "on": "base", "edge": "left", "height": 30 },
    { "id": "right", "on": "base", "edge": "right", "height": 30 },
    { "id": "lf", "label": "Corner flap", "on": "left", "edge": "bottom", "height": 14, "insetEnd": 0.6, "taperEnd": 4, "glueTo": "front" },
    { "id": "lb", "label": "Corner flap", "on": "left", "edge": "top", "height": 14, "insetEnd": 0.6, "taperEnd": 4, "glueTo": "back" },
    { "id": "rf", "label": "Corner flap", "on": "right", "edge": "bottom", "height": 14, "insetStart": 0.6, "taperStart": 4, "glueTo": "front" },
    { "id": "rb", "label": "Corner flap", "on": "right", "edge": "top", "height": 14, "insetStart": 0.6, "taperStart": 4, "glueTo": "back" } ],
  "steps": [
    { "say": "Fold the corner flaps in", "folds": ["lf", "lb", "rf", "rb"] },
    { "say": "Raise the walls and glue the corners", "folds": ["front", "back", "left", "right"] } ] }

## 6. Hand over

Give the user:

- the inside size and board you used, and the play you added;
- the files: the tools return them as resources, so save the ones they need: `.svg` (print and
  cut by hand), `.cricut.svg` / `.laser.svg` / `.dxf` for machines, `.json` to edit the pattern later;
- the 3D preview link (the box folds itself in the browser, with SVG and DXF downloads);
- for someone assembling it by hand, the step-by-step link (the preview link with `mode=steps`: one
  fold at a time, the model held still, the panels that move outlined in blue) and the numbered
  "Assembly, step by step" lines from the result;
- anything the checker warned about.

Score the fold lines before folding (blunt knife or the machine's scoring tool), and fold away
from the printed side.
