"use client";
import { useState } from "react";

type Snippet = { file?: string; code: string };
const URL_MCP = "https://fold-engine-mcp.vercel.app/mcp";
const TABS: { id: string; label: string; snippets: Snippet[]; hint: React.ReactNode }[] = [
  {
    id: "plugin",
    label: "Claude Code plugin",
    snippets: [{ code: "/plugin marketplace add kenny516/fold-engine\n/plugin install fold-engine@fold-engine" }],
    hint: <p>Adds the hosted fold-engine server and the <em>designing-packaging</em> skill in one go. Nothing to install on your machine.</p>,
  },
  {
    id: "claude-mcp",
    label: "Claude Code (server only)",
    snippets: [{ code: `claude mcp add --transport http fold-engine ${URL_MCP}` }],
    hint: <p>Adds only the four tools, without the skill.</p>,
  },
  {
    id: "any",
    label: "Any MCP client",
    snippets: [{ file: "mcp.json", code: `{\n  "mcpServers": {\n    "fold-engine": {\n      "type": "http",\n      "url": "${URL_MCP}"\n    }\n  }\n}` }],
    hint: <p>The server speaks MCP over Streamable HTTP and needs no account. Tools: <em>list_box_templates</em>, <em>make_box</em>, <em>check_pattern</em> and <em>export_pattern</em>.</p>,
  },
  {
    id: "local",
    label: "Local (Codex and others)",
    snippets: [
      { code: "git clone https://github.com/kenny516/fold-engine" },
      { file: "~/.codex/config.toml", code: '[mcp_servers.fold-engine]\ncommand = "node"\nargs = ["/path/to/fold-engine/server/fold-engine-mcp.js"]' },
    ],
    hint: <p>Runs the server on your own machine over stdio, with Node.js 20 or later. It is one readable file with no dependencies, and the files it writes land in <em>./fold-engine-output</em>.</p>,
  },
];

function Code({ s }: { s: Snippet }) {
  const [done, setDone] = useState(false);
  return (
    <div className="code">
      {s.file ? <div className="file">{s.file}</div> : null}
      <pre><code>{s.code}</code></pre>
      <button className="copy" onClick={async () => { await navigator.clipboard.writeText(s.code); setDone(true); setTimeout(() => setDone(false), 1600); }}>
        {done ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export function ConnectTabs() {
  const [tab, setTab] = useState(TABS[0].id);
  const cur = TABS.find((t) => t.id === tab)!;
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Where to use fold-engine">
        {TABS.map((t) => (
          <button key={t.id} role="tab" id={`tab-${t.id}`} aria-selected={t.id === tab} aria-controls="connect-panel" className="tab" onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="panel" role="tabpanel" id="connect-panel" aria-labelledby={`tab-${tab}`}>
        <div>{cur.snippets.map((s, i) => <Code key={i} s={s} />)}</div>
        <div className="hint">
          {cur.hint}
          <p>Then ask in plain words: <em>“A hexagonal box for a candle 70 mm wide and 90 mm tall, white board, for my Cricut.”</em> The model picks the box, and the engine folds it, checks it and hands back the cut files.</p>
        </div>
      </div>
    </>
  );
}
