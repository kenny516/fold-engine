---
name: designing-popup-cards
description: Use when someone wants a pop-up card, a kirigami card, a 3D greeting or invitation card, a pop-up book page, or a paper scene that stands up when a card opens (buildings, a city, a castle, trees, mountains, hearts). Turns the idea into a checked, ready-to-cut card with the fold-engine MCP tools.
---

# Designing pop-up cards with fold-engine

You have a paper engineering engine: `list_popup_parts` and `make_popup_card`.
Never guess where to cut or fold a pop-up. The engine builds the dieline, moves the card from
closed to open flat, and tells you exactly what tears, collides or sticks out. Your job is to
compose a good-looking scene and react to the report.

## 1. Choose the kind of card

| The person wants | Use | Seen at |
|---|---|---|
| A white kirigami card, a city, a street, a castle, a house, stairs: one sheet, no glue | `step` blocks | 90°, like a stage |
| Trees, mountains, hearts, a forest scene, colours, a pop-up book page | `vfold` pieces glued across the spine | 180°, open flat |

Use one kind per card. Blocks lie flat at 180° and V-folds stand best at 180°.

Call `list_popup_parts` once: it gives every field, the shapes and four example cards
(`old-town`, `castle`, `forest`, `love`). Starting from an example and editing it is often best.

## 2. Compose the scene

Card size: default 150 × 105 mm closed (A6), 150 × 210 mm open, which fits A4.

**Blocks (kirigami).** Lay blocks side by side along the spine (x from 0 to the card width):
- Vary heights and depths: a skyline with one tall building, a few medium ones and a low one reads best.
- Keep 5 mm from the side edges and at least 3 mm between blocks (4 to 6 mm looks cleaner).
- `depth + height + roof` must stay under the page depth (`card.depth`), or the block sticks out when the card closes.
- Roof height is at most `depth - 3`. Use roofs and windows to give each building a character:
  `spire` for a church, `gable` for a house, `tiers` for a town hall, `crenels` for a castle,
  `sawtooth` for a workshop, `arch` for a chapel; `windows: {rows, cols}` and `door: true`.

**V-folds.** Place pieces along the spine with `at` (where the foot of the centre fold sits):
- Tall and wide at the back (large `at`), small in front (small `at`), so every layer shows.
- Give all pieces the same `angle` (55° to 70° looks good): pieces with the same angle move in
  parallel and never collide.
- When the card closes each piece leans toward x = 0, so `height × sin(angle)` must stay under `at`.
- Each half needs at least 15 mm of base from the centre fold for its glue tab.
- Shapes: `tree`, `forest`, `mountains`, `heart`, `house`, `castle`, `rect`, or `custom` points.
  Set `color` for each piece: the preview shows the colours.

## 3. Build and fix

1. Call `make_popup_card` with the card (or a `preset`). Add `sheet` when the person said how they cut.
2. If the result says **NOT READY**, apply the fixes it gives (each issue has one) and call again.
   Change one thing at a time. Typical fixes: lower or shallower block, smaller roof, move a block
   away from the edge, shorter V-fold or larger `at`, same angle for all V-folds.
3. Repeat until it says **opens and closes correctly**. Never present a card that is not ready.

## 4. Deliver

Tell the person, briefly:
- What the card is and its size closed and open.
- The files: printable SVG (cut, valley and mountain folds), Cricut or laser SVG, DXF, and the
  3D preview that opens and closes the card (open it in a browser).
- How to make it: for blocks, cut the solid lines, score the folds, fold the card in half and push
  each block forward. For V-folds, cut and score the pieces, fold each one along its centre with the
  coloured side out, fold the tabs under and glue them on the dotted marks with the card open flat.
- Cardstock of 250 to 300 g (0.25 to 0.35 mm) works best.
