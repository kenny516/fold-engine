import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

/** Serves the built Vercel functions in remote/api on a local port, the way Vercel calls them. */
async function serve() {
  const mcp = await import("../remote/api/mcp.js");
  const preview = await import("../remote/api/preview.js");
  const server = createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(c as Buffer);
    const url = `http://${req.headers.host}${req.url}`;
    const request = new Request(url, { method: req.method, headers: req.headers as Record<string, string>, body: ["GET", "HEAD"].includes(req.method!) ? undefined : Buffer.concat(chunks) });
    const path = new URL(url).pathname;
    const mod: any = path === "/mcp" ? mcp : path === "/preview" ? preview : null;
    const fn = mod?.[req.method!];
    const response: Response = fn ? await fn(request) : new Response("not found", { status: 404 });
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  return { server, base: `http://127.0.0.1:${(server.address() as AddressInfo).port}` };
}

test("the hosted MCP server works over Streamable HTTP and its preview links open", async () => {
  const { server, base } = await serve();
  const client = new Client({ name: "test", version: "1" });
  try {
    await client.connect(new StreamableHTTPClientTransport(new URL(`${base}/mcp`)));
    const { tools } = await client.listTools();
    assert.equal(tools.length, 7);
    const { trayNet } = await import("./nets.ts");
    const designed: any = await client.callTool({ name: "design_pattern", arguments: { net: trayNet } });
    assert.match(designed.content[0].text, /RESULT: folds correctly/);
    assert.match(designed.content[0].text, /Assembly, step by step/);
    assert.match(designed.content[0].text, /mode=steps/);
    const dl = designed.content.find((c: any) => c.type === "resource_link");
    const dpage = await fetch(dl.uri + "&mode=steps");
    assert.equal(dpage.status, 200);
    assert.match(await dpage.text(), /id="guide"/);
    const broken: any = await client.callTool({ name: "design_pattern", arguments: { net: { name: "x", panels: [{ id: "a", width: 10, height: 10 }, { id: "b", on: "a", edge: "up", height: 5 }] } } });
    assert.match(broken.content[0].text, /CANNOT BE BUILT/);
    const made: any = await client.callTool({ name: "make_box", arguments: { template: "prism", params: { sides: 5 }, formats: ["svg", "dxf", "json", "preview"] } });
    assert.match(made.content[0].text, /RESULT: folds correctly/);
    const svg = made.content.find((c: any) => c.type === "resource" && c.resource.mimeType === "image/svg+xml");
    assert.match(svg.resource.text, /<g id="cut"/);
    const link = made.content.find((c: any) => c.type === "resource_link");
    const page = await fetch(link.uri);
    assert.equal(page.status, 200);
    assert.match(await page.text(), /5-sided prism box/);
    const exported: any = await client.callTool({ name: "export_pattern", arguments: { pattern: made.structuredContent.pattern } });
    const zlink = exported.content.find((c: any) => c.type === "resource_link").uri;
    assert.match(zlink, /\/preview\?z=/);
    const zpage = await fetch(zlink);
    assert.equal(zpage.status, 200);
    const card: any = await client.callTool({ name: "make_popup_card", arguments: { preset: "forest", formats: ["svg", "preview"] } });
    assert.match(card.content[0].text, /RESULT: opens and closes correctly/);
    const clink = card.content.find((c: any) => c.type === "resource_link").uri;
    assert.match(clink, /\/preview\?c=/);
    const cpage = await fetch(clink);
    assert.equal(cpage.status, 200);
    assert.match(await cpage.text(), /Into the forest/);
    const bad = await fetch(`${base}/preview?t=tray&p=${encodeURIComponent('{"height":1}')}`);
    assert.equal(bad.status, 400);
  } finally {
    await client.close();
    server.close();
  }
});
