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
must(tools.length === 6, `tools/list (${tools.map((t) => t.name).join(", ")})`);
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
const privacy = await fetch(`${base}/privacy`);
must(privacy.status === 200 && /privacy policy/i.test(await privacy.text()), "privacy page");
await client.close();
console.log("hosted server OK");
