---
name: designing-packaging
description: Use when someone wants a box, carton, tray, gift box, drawer box, display or any folded cardboard packaging, a dieline, or a cut file for a Cricut, Silhouette, laser or die cutter. Turns a product description into a checked, ready-to-cut pattern with the fold-engine MCP tools.
---

# Designing folded packaging with fold-engine

You have a packaging engine: `list_box_templates`, `make_box`, `check_pattern`, `export_pattern`.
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

## 5. Custom shapes

For a shape no template covers, start from the closest template, take its pattern JSON (`make_box` returns it), edit panels
(outline in mm on the flat sheet, `parent`, `hinge` segment shared with the parent, `angle`
in degrees, positive folds away from the printed side, `layer` for flaps that go under others),
then `check_pattern` until it passes and `export_pattern` to get the files. The checker will tell
you when edges do not meet, a lid does not fit, flaps collide or stick out.

## 6. Hand over

Give the user:

- the inside size and board you used, and the play you added;
- the files: the tools return them as resources, so save the ones they need: `.svg` (print and
  cut by hand), `.cricut.svg` / `.laser.svg` / `.dxf` for machines, `.json` to edit the pattern later;
- the 3D preview link (the box folds itself in the browser, with SVG and DXF downloads);
- the folding steps from the preview, if they will assemble it by hand;
- anything the checker warned about.

Score the fold lines before folding (blunt knife or the machine's scoring tool), and fold away
from the printed side.
