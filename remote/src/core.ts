/**
 * Hosted fold-engine: a stateless MCP server over Streamable HTTP (JSON responses) and the 3D preview page.
 * Nothing is stored: every request is computed from its own input.
 */
import { deflateRawSync, inflateRawSync } from "node:zlib";
import { handle, Msg } from "../../src/mcp/protocol.js";
import { remoteTools } from "../../src/mcp/tools.js";
import { buildFromTemplate, ParamError } from "../../src/templates/index.js";
import { validate } from "../../src/validate.js";
import { asPattern } from "../../src/files.js";
import { toPreviewHtml } from "../../src/export/preview.js";
import type { Pattern } from "../../src/pattern.js";
import { makeCard, toCardPreviewHtml, CardError } from "../../src/popup/index.js";
// @ts-ignore: text import, inlined by esbuild
import CARD_VIEWER from "../card-viewer-code.txt";
// @ts-ignore: text import, inlined by esbuild
import VIEWER from "../viewer-code.txt";

const MAX_BODY = 1_000_000;
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "content-type, accept, mcp-protocol-version, mcp-session-id, authorization",
  "access-control-expose-headers": "mcp-session-id",
};

const b64url = (b: Buffer) => b.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64url = (s: string) => Buffer.from(s.replace(/-/g, "+").replace(/_/g, "/"), "base64");
const round = (_k: string, v: unknown) => (typeof v === "number" ? Math.round(v * 1000) / 1000 : v);

export function origin(req: Request): string {
  const u = new URL(req.url);
  const host = req.headers.get("x-forwarded-host") ?? u.host;
  const proto = req.headers.get("x-forwarded-proto") ?? u.protocol.replace(":", "");
  return `${proto}://${host}`;
}

export async function mcp(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") return new Response("This MCP endpoint takes POST requests (Streamable HTTP, JSON responses).", { status: 405, headers: { ...CORS, allow: "POST, OPTIONS" } });
  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Request too large" } }, 413);
  let body: Msg | Msg[];
  try { body = JSON.parse(raw); } catch { return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400); }
  const base = origin(req);
  const tools = remoteTools({
    templatePreview: (t, params) => `${base}/preview?t=${encodeURIComponent(t)}&p=${encodeURIComponent(JSON.stringify(params ?? {}))}`,
    patternPreview: (p) => `${base}/preview?z=${b64url(deflateRawSync(Buffer.from(JSON.stringify(p, round)), { level: 9 }))}`,
    cardPreview: (spec) => `${base}/preview?c=${b64url(deflateRawSync(Buffer.from(JSON.stringify(spec, round)), { level: 9 }))}`,
  });
  const msgs = Array.isArray(body) ? body : [body];
  const out = msgs.map((m) => handle(m, tools)).filter(Boolean);
  if (!out.length) return new Response(null, { status: 202, headers: CORS });
  return json(Array.isArray(body) ? out : out[0], 200);
}

function json(o: unknown, status: number): Response {
  return new Response(JSON.stringify(o), { status, headers: { ...CORS, "content-type": "application/json" } });
}

export function preview(req: Request): Response {
  const q = new URL(req.url).searchParams;
  if (q.get("c")) return cardPreview(q.get("c")!);
  let p: Pattern;
  try {
    if (q.get("z")) {
      const z = q.get("z")!;
      if (z.length > 60_000) throw new Error("Pattern too large for a link.");
      p = asPattern(JSON.parse(inflateRawSync(fromB64url(z), { maxOutputLength: 2_000_000 }).toString("utf8")));
    } else {
      const params = q.get("p") ? JSON.parse(q.get("p")!) : {};
      p = buildFromTemplate(q.get("t") ?? "reverse-tuck-end", params);
    }
  } catch (e) {
    const msg = e instanceof ParamError ? e.errors.join(" ") : (e as Error).message;
    return new Response(`Cannot build this pattern: ${msg}`, { status: 400, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  const html = toPreviewHtml(p, validate(p), { viewerModule: VIEWER as string });
  return new Response(html, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

function cardPreview(c: string): Response {
  let html: string;
  try {
    if (c.length > 60_000) throw new Error("Card too large for a link.");
    const spec = JSON.parse(inflateRawSync(fromB64url(c), { maxOutputLength: 500_000 }).toString("utf8"));
    const { pattern, report } = makeCard(spec);
    html = toCardPreviewHtml(pattern, report, { viewerModule: CARD_VIEWER as string });
  } catch (e) {
    const msg = e instanceof CardError ? e.errors.join(" ") : (e as Error).message;
    return new Response(`Cannot build this card: ${msg}`, { status: 400, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  return new Response(html, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
