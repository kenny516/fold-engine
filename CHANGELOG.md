# Changelog

## Unreleased

- New check, "Stays shut once closed": board springs back, so the checker now makes sure every fold is held once the box is closed: by glue, by lying against a held panel on the side it would open toward (a tuck flap inside a wall, dust flaps under the lid), or, for a lid piece, by going far enough over its base. It opens every fold by two degrees and looks which way each panel moves, so it works on your own nets as well as on the templates.
- New issue codes, each with a fix: LID_NOT_HELD, BASE_NOT_HELD, WALL_NOT_HELD, TUCK_NOT_ENGAGED (errors); FLAP_NOT_HELD, TUCK_SHALLOW, TUCK_NARROW, LID_SHALLOW, LID_LOOSE (warnings); LID_NOT_ON_BASE (error).

## 0.3.1: first public release

The first version published on GitHub. It includes everything below: 0.1.0 to 0.3.0 were
development versions that were never released on their own.

- Contributor guide (CONTRIBUTING.md), a quick start and a list of known limits in the README.
- Clearer assembly animations: every fold of a step gets a flat arrow drawn on the panel that folds, along the path its free edge takes, so you see which way it goes before it moves (in step-by-step mode the arrow draws itself, then the panels follow it). The camera frames the panels that move and their arrows.
- Tuck flaps that slide in behind a wall are drawn through it (blue, dashed outline), and the camera looks at the end being closed from the side. Pieces that slide into or over each other (lid on, drawer in) show the outer one as frosted film.
- The step guide says where each flap goes: "Fold the top lid in to a right angle, over the two top dust flaps. Slide the top tuck flap inside the front, so the front stays on the outside."
- New `stepCues(pattern)` (src/cues.ts): fold arrows, tucks, covers and see-through panels per step, for any viewer.

## 0.3.0 (development version)

- Your own nets: `design_pattern` (MCP), `fold-engine design` and `fold-engine nets` (CLI). A box is described panel by panel with sheet-direction edge names; the engine computes the outlines, folds the net and runs every check, then reports open edges, edges that almost meet (with the gap), and each panel's edge names. Errors in the net itself name the panel and the fix.
- Step-by-step assembly: generated instructions for every step of every box ("Fold the four corner glue flaps in to a right angle. Glue them to the inside of the front and the back."), in reports and in a new step-by-step mode of the 3D preview (`?mode=steps`) and of the online workshop: one step at a time, the model held still, the folding panels outlined in blue and the camera turned toward them.
- Clearer checker messages: a stacking clash says which panel to move and to which layer; closed sides are explained for shapes they do not fit.

## 0.2.0 (development version)

- Pop-up cards: blocks cut from the card (kirigami parallel folds, seen at 90°) with 8 roof shapes, windows and doors, and V-folds glued across the spine (seen at 180°) with 8 silhouettes or a custom outline.
- Exact motion of every mechanism from closed to flat, and a card checker: paper between cuts, roofs, tearing, collisions while it opens and closes, closing flat inside the card, glue tabs on paper, sheet fit. Every issue has a code and a fix.
- Card exports: printable SVG with valley and mountain folds and glue tab marks, Cricut and laser SVG, DXF, card JSON, and a 3D preview that opens and closes the card.
- MCP tools `list_popup_parts` and `make_popup_card` (local and hosted), CLI commands `cards` and `card`, four example cards, and the `designing-popup-cards` skill.

## 0.1.0 (development version)

- 7 parametric box families: reverse tuck end, straight tuck end, open tray, box with lid, drawer box, prism (3-12 sides), counter display.
- Fold checker: fold lines, flat overlap, sheet fit, seams, glue flaps, lids, collisions, stacking order, flaps inside, folded size, closed sides; every issue has a code and a fix.
- Exports: printable SVG, Cricut SVG, laser SVG, DXF R12, pattern JSON.
- Self-contained animated 3D fold preview (Three.js).
- MCP server (4 tools), local over stdio and hosted over Streamable HTTP, CLI, TypeScript library.
- Claude Code plugin (`plugin/`) with the designing-packaging skill, connected to the hosted server.
