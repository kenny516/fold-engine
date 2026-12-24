# Fold Engine for Claude

Fold Engine gives Claude a packaging engineer. Describe a product and Claude designs a box for it:
a tuck end carton, a tray, a box with a lid, a drawer box, a prism or a counter display, sized to
the inside of the product in millimetres. Every pattern is folded in 3D and checked before you
see it: fold lines, closing edges, glue flaps, lids, collisions, size and sheet fit. Claude gets
each problem with a fix and changes the pattern until it folds correctly.

It also designs pop-up cards: kirigami buildings cut from the card that stand at 90°, and
V-folds (trees, mountains, hearts, castles) glued across the spine that stand when the card is
open flat. Each card is opened and closed in 3D and checked at every angle: paper between cuts,
tearing, collisions, parts that stick out of the closed card, glue tabs on paper.

You get cut files for printing, Cricut, Silhouette, laser cutters and CAD (SVG and DXF), the
pattern as JSON to edit later, and a link to an animated 3D preview.

## Install

```
/plugin marketplace add kenny516/fold-engine
/plugin install fold-engine@fold-engine
```

Then ask: *"Make me a hexagonal box for a candle 70 mm wide and 90 mm high, white board, to cut on my Cricut."*
Or: *"Make me a pop-up card with a forest and mountains for my sister's birthday."*

## What it contains

- The `designing-packaging` skill: how to go from a product to a checked, ready-to-cut pattern.
- The `designing-popup-cards` skill: how to compose a pop-up card and fix it until it opens and closes correctly.
- The hosted Fold Engine MCP server at `https://fold-engine-mcp.vercel.app/mcp`. It computes each
  request from its own input and stores nothing. The preview pages it links to load three.js from
  cdn.jsdelivr.net in your browser.

The engine is open source (MIT): https://github.com/kenny516/fold-engine. You can also run the
same server on your own computer over stdio, without any network access, as the main README shows.

Privacy policy: https://fold-engine-mcp.vercel.app/privacy
