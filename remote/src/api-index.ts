/** Plain-text pointer at the root of the hosted server. Kept separate so it loads no engine code. */
function origin(req: Request): string {
  const u = new URL(req.url);
  const host = req.headers.get("x-forwarded-host") ?? u.host;
  const proto = req.headers.get("x-forwarded-proto") ?? u.protocol.replace(":", "");
  return `${proto}://${host}`;
}

function index(req: Request): Response {
  const base = origin(req);
  const body = `fold-engine: give your AI a packaging engineer.

MCP endpoint (Streamable HTTP): ${base}/mcp
3D preview: ${base}/preview?t=reverse-tuck-end&p={"length":60,"width":40,"height":100}
Source and docs: https://github.com/kenny516/fold-engine
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}

export const GET = (req: Request) => index(req);
