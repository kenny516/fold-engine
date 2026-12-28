// fold-engine hosted server. Built from src/ and remote/src/ by `npm run build`.
var n=`# Fold Engine privacy policy

Last updated: December 28, 2026

This policy covers the hosted Fold Engine server at \`https://fold-engine-mcp.vercel.app\`, which the
Fold Engine plugin for Claude connects to. Fold Engine is an open source project by kenny516
(https://github.com/kenny516/fold-engine).

## What the server receives

Your AI client sends the server the box template, sizes and options it chose, or a box pattern
(panel shapes in millimetres). The server needs nothing else: no account, no name, no email,
no API key.

## What the server keeps

Nothing. Each request is computed from its own input and the answer is sent back. The server has
no database and writes no files.

The server runs on Vercel. Like any website on Vercel, the hosting platform records standard
request logs (time, path, IP address, user agent) that the project owner can see for a limited
time. A 3D preview link carries the box sizes or the pattern in its address, so it appears in
those logs. The server does not log the content of MCP requests.

## Third parties

- **Vercel** hosts the server: https://vercel.com/legal/privacy-policy
- **jsDelivr** serves three.js to the 3D preview page in your browser: https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net

The server sets no cookies and uses no analytics or tracking.

## The website

The project website, https://fold-engine.vercel.app, uses Vercel Web Analytics to count page views. It sets no
cookies. For each page view Vercel records the page path, the referring site, an approximate
location (country, region, city) and the type of device, operating system and browser. Visitors are
told apart by a hash of the request that Vercel discards after 24 hours. The site sends only the page
path, never the box or card kept in the address. Vercel's notes on this:
https://vercel.com/docs/analytics/privacy-policy

The MCP server itself uses no analytics.

## Running it yourself

You can run the same engine on your own computer, with no network access at all, from the
source code (see the README).

## Contact

Open an issue at https://github.com/kenny516/fold-engine/issues.
`;function r(e){let t=new URL(e.url),s=e.headers.get("x-forwarded-host")??t.host;return`${e.headers.get("x-forwarded-proto")??t.protocol.replace(":","")}://${s}`}function i(e){let t=r(e),s=`fold-engine: give your AI a packaging engineer.

MCP endpoint (Streamable HTTP): ${t}/mcp
3D preview: ${t}/preview?t=reverse-tuck-end&p={"length":60,"width":40,"height":100}
Source and docs: https://github.com/kenny516/fold-engine
Privacy: ${t}/privacy
`;return new Response(s,{headers:{"content-type":"text/plain; charset=utf-8"}})}var p=e=>new URL(e.url).pathname.startsWith("/privacy")||new URL(e.url).searchParams.has("privacy")?new Response(n,{headers:{"content-type":"text/plain; charset=utf-8"}}):i(e);export{p as GET};
