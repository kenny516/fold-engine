// fold-engine hosted server. Built from src/ and remote/src/ by `npm run build`.
function o(e){let t=new URL(e.url),n=e.headers.get("x-forwarded-host")??t.host;return`${e.headers.get("x-forwarded-proto")??t.protocol.replace(":","")}://${n}`}function r(e){let t=o(e),n=`fold-engine: give your AI a packaging engineer.

MCP endpoint (Streamable HTTP): ${t}/mcp
3D preview: ${t}/preview?t=reverse-tuck-end&p={"length":60,"width":40,"height":100}
Source and docs: https://github.com/kenny516/fold-engine
`;return new Response(n,{headers:{"content-type":"text/plain; charset=utf-8"}})}var c=e=>r(e);export{c as GET};
