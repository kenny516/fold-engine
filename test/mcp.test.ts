import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, existsSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

test("the plugin's MCP server speaks MCP and writes checked files", async () => {
  const out = mkdtempSync(join(tmpdir(), "fold-mcp-"));
  const client = new Client({ name: "test", version: "1" });
  await client.connect(new StdioClientTransport({ command: process.execPath, args: ["server/fold-engine-mcp.js"], env: { ...process.env, FOLD_ENGINE_OUT: out } as Record<string, string> }));
  try {
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map((t) => t.name).sort(), ["check_pattern", "design_pattern", "export_pattern", "list_box_templates", "list_popup_parts", "make_box", "make_popup_card"]);
    const made: any = await client.callTool({ name: "make_box", arguments: { template: "drawer", params: { length: 90 }, formats: ["svg", "json", "preview"] } });
    assert.match(made.content[0].text, /RESULT: folds correctly/);
    assert.equal(made.structuredContent.ok, true);
    for (const f of Object.values(made.structuredContent.files) as string[]) assert.ok(existsSync(f), f);
    const html = readFileSync(made.structuredContent.files.preview, "utf8");
    assert.match(html, /<script type="importmap">/);
    const checked: any = await client.callTool({ name: "check_pattern", arguments: { path: made.structuredContent.files.json } });
    assert.equal(checked.structuredContent.ok, true);
    const bad: any = await client.callTool({ name: "make_box", arguments: { template: "tray", params: { height: 1 } } });
    assert.equal(bad.isError, true);
    assert.match(bad.content[0].text, /below the minimum/);
    const card: any = await client.callTool({ name: "make_popup_card", arguments: { preset: "castle", formats: ["svg", "json", "preview"] } });
    assert.match(card.content[0].text, /RESULT: opens and closes correctly/);
    for (const f of Object.values(card.structuredContent.files) as string[]) assert.ok(existsSync(f), f);
    assert.match(readFileSync(card.structuredContent.files.preview, "utf8"), /__CARD__/);
    const again: any = await client.callTool({ name: "make_popup_card", arguments: { card: JSON.parse(readFileSync(card.structuredContent.files.json, "utf8")) } });
    assert.equal(again.structuredContent.ok, true);
    const tooTall: any = await client.callTool({ name: "make_popup_card", arguments: { card: { elements: [{ type: "step", x: 40, width: 30, depth: 50, height: 60 }] } } });
    assert.match(tooTall.content[0].text, /NOT READY[\s\S]*STICKS_OUT/);
  } finally {
    await client.close();
  }
});
