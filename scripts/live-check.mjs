// Checks the hosted server end to end: MCP over Streamable HTTP, a box, a pop-up card, their preview links, the privacy page.
// Usage: node scripts/live-check.mjs [base URL]
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const base = process.argv[2] ?? "https://fold-engine-mcp.vercel.app";
const must = (ok, what) => { if (!ok) throw new Error(`FAILED: ${what}`); console.log(`ok - ${what}`); };

const client = new Client({ name: "fold-engine-live-check", version: "1" });
await client.connect(new StreamableHTTPClientTransport(new URL(`${base}/mcp`)));
must(client.getServerVersion()?.name === "fold-engine", "initialize");
const { tools } = await client.listTools();
must(tools.length === 7, `tools/list (${tools.map((t) => t.name).join(", ")})`);
const made = await client.callTool({ name: "make_box", arguments: { template: "reverse-tuck-end", params: { length: 60, width: 40, height: 100 }, formats: ["svg", "dxf", "json", "preview"] } });
must(/RESULT: folds correctly/.test(made.content[0].text), "make_box folds correctly");
must(made.content.filter((c) => c.type === "resource").length === 3, "make_box returns 3 files");
const link = made.content.find((c) => c.type === "resource_link").uri;
const page = await fetch(link);
must(page.status === 200 && /importmap/.test(await page.text()), `preview page ${link}`);
const exported = await client.callTool({ name: "export_pattern", arguments: { pattern: made.structuredContent.pattern } });
const zlink = exported.content.find((c) => c.type === "resource_link").uri;
must((await fetch(zlink)).status === 200, `pattern preview link (${zlink.length} chars)`);
const bad = await client.callTool({ name: "make_box", arguments: { template: "tray", params: { height: 1 } } });
must(bad.isError === true, "bad parameters are reported");
const card = await client.callTool({ name: "make_popup_card", arguments: { preset: "old-town", formats: ["svg", "preview"] } });
must(/RESULT: opens and closes correctly/.test(card.content[0].text), "make_popup_card opens and closes correctly");
const clink = card.content.find((c) => c.type === "resource_link").uri;
const cpage = await fetch(clink);
must(cpage.status === 200 && /__CARD__/.test(await cpage.text()), `card preview link (${clink.length} chars)`);
const net = { name: "Tray", size: [80, 60, 30], panels: [{ id: "base", width: 80, height: 60 }, { id: "front", on: "base", edge: "bottom", height: 30 }, { id: "back", on: "base", edge: "top", height: 30 }, { id: "left", on: "base", edge: "left", height: 30 }, { id: "right", on: "base", edge: "right", height: 30 }, { id: "lf", on: "left", edge: "bottom", height: 14, insetEnd: 0.6, taperEnd: 4, glueTo: "front" }, { id: "lb", on: "left", edge: "top", height: 14, insetEnd: 0.6, taperEnd: 4, glueTo: "back" }, { id: "rf", on: "right", edge: "bottom", height: 14, insetStart: 0.6, taperStart: 4, glueTo: "front" }, { id: "rb", on: "right", edge: "top", height: 14, insetStart: 0.6, taperStart: 4, glueTo: "back" }], steps: [{ say: "Fold the corner flaps in", folds: ["lf", "lb", "rf", "rb"] }, { say: "Raise the walls and glue the corners", folds: ["front", "back", "left", "right"] }] };
const designed = await client.callTool({ name: "design_pattern", arguments: { net } });
must(/RESULT: folds correctly/.test(designed.content[0].text) && /Assembly, step by step/.test(designed.content[0].text), "design_pattern folds a net and gives the steps");
const dlink = designed.content.find((c) => c.type === "resource_link").uri;
const dpage = await fetch(`${dlink}&mode=steps`);
must(dpage.status === 200 && /id="guide"/.test(await dpage.text()), "step-by-step preview link");
const privacy = await fetch(`${base}/privacy`);
must(privacy.status === 200 && /privacy policy/i.test(await privacy.text()), "privacy page");
await client.close();
console.log("hosted server OK");
