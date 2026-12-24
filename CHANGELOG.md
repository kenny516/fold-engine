# Changelog

## 0.2.0 (unreleased)

- Pop-up cards: blocks cut from the card (kirigami parallel folds, seen at 90°) with 8 roof shapes, windows and doors, and V-folds glued across the spine (seen at 180°) with 8 silhouettes or a custom outline.
- Exact motion of every mechanism from closed to flat, and a card checker: paper between cuts, roofs, tearing, collisions while it opens and closes, closing flat inside the card, glue tabs on paper, sheet fit. Every issue has a code and a fix.
- Card exports: printable SVG with valley and mountain folds and glue tab marks, Cricut and laser SVG, DXF, card JSON, and a 3D preview that opens and closes the card.
- MCP tools `list_popup_parts` and `make_popup_card` (local and hosted), CLI commands `cards` and `card`, four example cards, and the `designing-popup-cards` skill.

## 0.1.0 (unreleased)

- 7 parametric box families: reverse tuck end, straight tuck end, open tray, box with lid, drawer box, prism (3-12 sides), counter display.
- Fold checker: fold lines, flat overlap, sheet fit, seams, glue flaps, lids, collisions, stacking order, flaps inside, folded size, closed sides; every issue has a code and a fix.
- Exports: printable SVG, Cricut SVG, laser SVG, DXF R12, pattern JSON.
- Self-contained animated 3D fold preview (Three.js).
- MCP server (4 tools), local over stdio and hosted over Streamable HTTP, CLI, TypeScript library.
- Claude Code plugin (`plugin/`) with the designing-packaging skill, connected to the hosted server.
