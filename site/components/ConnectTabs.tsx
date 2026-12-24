"use client";
import { useState } from "react";

type Snippet = { file?: string; code: string };
const TABS: { id: string; label: string; snippets: Snippet[]; hint: React.ReactNode }[] = [
  {
    id: "plugin",
    label: "Claude Code plugin",
    snippets: [{ code: "/plugin marketplace add kenny516/fold-engine\n/plugin install fold-engine@fold-engine" }],
    hint: <><p>Installs the MCP server and the <em>designing-packaging</em> skill in one go. It needs Node.js 20 or later and nothing else.</p></>,
  },
  {
    id: "claude-mcp",
    label: "Claude Code (MCP only)",
    snippets: [{ code: "git clone https://github.com/kenny516/fold-engine\nclaude mcp add fold-engine -- node ./fold-engine/server/fold-engine-mcp.js" }],
    hint: <p>Adds only the four tools, without the skill. The server is one readable file with no dependencies.</p>,
  },
  {
    id: "codex",
    label: "Codex",
    snippets: [{ file: "~/.codex/config.toml", code: '[mcp_servers.fold-engine]\ncommand = "node"\nargs = ["/path/to/fold-engine/server/fold-engine-mcp.js"]' }],
    hint: <p>Clone the repository first, then point Codex at the server file.</p>,
  },
  {
    id: "any",
    label: "Any MCP client",
    snippets: [{ file: "mcp.json", code: '{\n  "mcpServers": {\n    "fold-engine": {\n      "command": "node",\n      "args": ["/path/to/fold-engine/server/fold-engine-mcp.js"]\n    }\n  }\n}' }],
    hint: <p>Tools: <em>list_box_templates</em>, <em>make_box</em>, <em>check_pattern</em> and <em>export_pattern</em>. Files land in <em>./fold-engine-output</em>.</p>,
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
          <p>Then ask in plain words: <em>“A hexagonal box for a candle 70 mm wide and 90 mm tall, white board, for my Cricut.”</em> The model picks the box, the engine folds and checks it, and the files are written next to you.</p>
        </div>
      </div>
    </>
  );
}
