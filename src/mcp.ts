#!/usr/bin/env node
/**
 * fold-engine MCP server over stdio (newline-delimited JSON-RPC 2.0), no dependencies.
 * It reads and writes files on this computer only and makes no network requests.
 */
import { resolve } from "node:path";
import { createInterface } from "node:readline";
import { handle, Msg } from "./mcp/protocol.js";
import { localTools } from "./mcp/tools.js";

const tools = localTools(() => resolve(process.env.FOLD_ENGINE_OUT ?? "fold-engine-output"));
const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
const send = (o: object) => process.stdout.write(JSON.stringify(o) + "\n");
rl.on("line", (line) => {
  if (!line.trim()) return;
  let msg: Msg | Msg[];
  try { msg = JSON.parse(line); }
  catch { send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); return; }
  for (const m of Array.isArray(msg) ? msg : [msg]) { const r = handle(m, tools); if (r) send(r); }
});
