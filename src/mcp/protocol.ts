/** Minimal MCP (JSON-RPC 2.0) request handling shared by the stdio and HTTP servers. No dependencies. */
export const VERSION = "0.1.0";
const PROTOCOLS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

export interface ToolResult { content: Record<string, unknown>[]; structuredContent?: unknown; isError?: boolean }
export interface Tool {
  name: string; title: string; description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, boolean>;
  run(args: Record<string, any>): ToolResult;
}
export type Msg = { jsonrpc: "2.0"; id?: string | number | null; method?: string; params?: any };

export const text = (t: string, structured?: unknown): ToolResult => ({ content: [{ type: "text", text: t }], ...(structured ? { structuredContent: structured } : {}) });
export const fail = (t: string): ToolResult => ({ content: [{ type: "text", text: t }], isError: true });

const INSTRUCTIONS = "Packaging engine: call list_box_templates, then make_box with inside sizes in mm. Only call a pattern ready when the result says it folds correctly.";

/** Answer one JSON-RPC message; null for notifications. */
export function handle(msg: Msg, tools: Tool[]): object | null {
  const reply = (result: unknown) => ({ jsonrpc: "2.0", id: msg.id, result });
  const error = (code: number, message: string) => ({ jsonrpc: "2.0", id: msg.id ?? null, error: { code, message } });
  const isRequest = msg && msg.id !== undefined && msg.id !== null;
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0") return error(-32600, "Invalid request");
  switch (msg.method) {
    case "initialize": {
      const asked = msg.params?.protocolVersion;
      return reply({
        protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "fold-engine", title: "Fold Engine", version: VERSION },
        instructions: INSTRUCTIONS,
      });
    }
    case "ping":
      return reply({});
    case "tools/list":
      return reply({ tools: tools.map(({ run, ...t }) => t) });
    case "tools/call": {
      const tool = tools.find((t) => t.name === msg.params?.name);
      if (!tool) return error(-32602, `Unknown tool: ${msg.params?.name}`);
      try { return reply(tool.run(msg.params?.arguments ?? {})); }
      catch (e) { return reply(fail((e as Error).message)); }
    }
    default:
      if (!isRequest) return null;
      return error(-32601, `Method not found: ${msg.method}`);
  }
}
