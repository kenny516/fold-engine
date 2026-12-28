#!/usr/bin/env node
import { resolve } from "node:path";
import { describeTemplates, buildFromTemplate, ParamError } from "./templates/index.js";
import { validate } from "./validate.js";
import { writePattern, loadPattern, ALL_FORMATS, Format } from "./files.js";
import { reportText } from "./summary.js";
import { makeCard, writeCard, cardReportText, CARD_PRESETS, CARD_GUIDE, CardError } from "./popup/index.js";
import { readFileSync } from "node:fs";
import { designNet } from "./design.js";
import { NET_GUIDE } from "./net-guide.js";

const HELP = `fold-engine — parametric box dielines that are checked by folding them in 3D

Usage
  fold-engine list                               List box templates and their parameters
  fold-engine make <template> [--param value]    Build, check and export a box
  fold-engine check <pattern.json>               Check a pattern file
  fold-engine export <pattern.json>              Write all files for a pattern file
  fold-engine nets                               How to describe your own box (a net), with an example
  fold-engine design <net.json>                  Build, fold, check and export your own net
  fold-engine cards                              How to describe a pop-up card, with examples
  fold-engine card <card.json | example>         Build, check and export a pop-up card

Options
  --version, -v        Print the installed version
  --out <dir>          Output folder (default ./fold-engine-output)
  --sheet <name|WxH>   Sheet to fit: A4, A3, letter, cricut-12x12... or 500x700
  --formats a,b        svg,cricut,laser,dxf,json,preview (default svg,dxf,json,preview)
  --json               Print the report as JSON

Examples
  fold-engine make reverse-tuck-end --length 60 --width 40 --height 100 --thickness 0.4 --sheet A4
  fold-engine card old-town
`;

function parse(argv: string[]) {
  const pos: string[] = [];
  const opt: Record<string, string> = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const [k, v] = a.slice(2).split("=");
      if (v !== undefined) opt[k] = v;
      else if (argv[i + 1] !== undefined && !argv[i + 1].startsWith("--")) opt[k] = argv[++i];
      else opt[k] = "true";
    } else pos.push(a);
  }
  return { pos, opt };
}

if (process.argv[2] === "--version" || process.argv[2] === "-v") {
  const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  console.log(`fold-engine ${version}`);
  process.exit(0);
}

const { pos, opt } = parse(process.argv.slice(2));
const OPTS = new Set(["out", "sheet", "formats", "json", "name", "force"]);
const sheet = opt.sheet ? (/^\d+(\.\d+)?x\d+(\.\d+)?$/i.test(opt.sheet) ? (opt.sheet.toLowerCase().split("x").map(Number) as [number, number]) : opt.sheet) : undefined;
const formats = opt.formats ? (opt.formats.split(",") as Format[]) : undefined;
if (formats?.some((f) => !ALL_FORMATS.includes(f))) { console.error(`Unknown format. Use: ${ALL_FORMATS.join(", ")}`); process.exit(2); }
const out = resolve(opt.out ?? "fold-engine-output");

try {
  switch (pos[0]) {
    case "list": {
      for (const t of describeTemplates()) {
        console.log(`\n${t.id}  —  ${t.name}\n  ${t.summary}\n  Use for: ${t.useFor}`);
        for (const p of t.params) console.log(`    --${p.name.padEnd(10)} ${String(p.default).padEnd(6)} ${p.unit ?? ""}  ${p.description}`);
      }
      break;
    }
    case "make": {
      if (!pos[1]) throw new Error("Which template? Run `fold-engine list`.");
      const params = Object.fromEntries(Object.entries(opt).filter(([k]) => !OPTS.has(k)));
      const p = buildFromTemplate(pos[1], params);
      const r = validate(p, { sheet });
      const files = writePattern(p, r, out, formats, opt.name);
      console.log(opt.json ? JSON.stringify({ report: r, files }, null, 2) : reportText(p, r, files));
      process.exit(r.ok ? 0 : 1);
    }
    case "check":
    case "export": {
      if (!pos[1]) throw new Error("Give a pattern .json file.");
      const p = loadPattern(resolve(pos[1]));
      const r = validate(p, { sheet });
      const files = pos[0] === "export" ? writePattern(p, r, out, formats ?? ALL_FORMATS, opt.name) : {};
      console.log(opt.json ? JSON.stringify({ report: r, files }, null, 2) : reportText(p, r, files));
      process.exit(r.ok ? 0 : 1);
    }
    case "nets": {
      console.log(NET_GUIDE);
      break;
    }
    case "design": {
      if (!pos[1]) throw new Error("Give a net .json file. Run `fold-engine nets`.");
      const d = designNet(JSON.parse(readFileSync(resolve(pos[1]), "utf8")), { sheet });
      const files = d.pattern && d.report && (d.ok || opt.force) ? writePattern(d.pattern, d.report, out, formats, opt.name) : {};
      const fk = Object.entries(files);
      console.log(opt.json ? JSON.stringify({ ok: d.ok, errors: d.net.errors, report: d.report, edges: d.net.edges, files }, null, 2)
        : d.text + (fk.length ? `\n\nFiles:\n${fk.map(([k, v]) => `  ${v}  (${k})`).join("\n")}` : d.pattern ? "\n\nNo files written until it folds correctly (--force to write them anyway)." : ""));
      process.exit(d.ok ? 0 : 1);
    }
    case "cards": {
      console.log(CARD_GUIDE);
      console.log(`\nExamples: ${Object.entries(CARD_PRESETS).map(([k, v]) => `\n  ${k}: ${v.summary}`).join("")}`);
      break;
    }
    case "card": {
      if (!pos[1]) throw new Error("Give a card .json file or an example name. Run `fold-engine cards`.");
      const spec = CARD_PRESETS[pos[1]]?.spec ?? JSON.parse(readFileSync(resolve(pos[1]), "utf8"));
      const { pattern: p, report: r } = makeCard(spec, { sheet });
      const files = writeCard(p, r, out, formats, opt.name);
      console.log(opt.json ? JSON.stringify({ report: r, files }, null, 2) : cardReportText(p, r, files));
      process.exit(r.ok ? 0 : 1);
    }
    default:
      console.log(HELP);
  }
} catch (e) {
  console.error(e instanceof ParamError ? `Invalid parameters:\n- ${e.errors.join("\n- ")}` : e instanceof CardError ? `Invalid card:\n- ${e.errors.join("\n- ")}` : `Error: ${(e as Error).message}`);
  process.exit(2);
}
