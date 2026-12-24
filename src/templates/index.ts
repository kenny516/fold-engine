import type { Material, Pattern } from "../pattern.js";
import { reverseTuckEnd, straightTuckEnd } from "./tuck.js";
import { openTray, telescope, drawer, display } from "./trays.js";
import { prism } from "./prism.js";
import { Template, resolveParams, COMMON_PARAMS } from "./types.js";

export const TEMPLATES: Template[] = [reverseTuckEnd, straightTuckEnd, openTray, telescope, drawer, prism, display];

export function getTemplate(id: string): Template {
  const t = TEMPLATES.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown template "${id}". Available: ${TEMPLATES.map((x) => x.id).join(", ")}.`);
  return t;
}

export class ParamError extends Error {
  constructor(public errors: string[]) { super(errors.join(" ")); }
}

export function buildFromTemplate(id: string, input: Record<string, unknown> = {}): Pattern {
  const t = getTemplate(id);
  const { values, errors } = resolveParams(t, input);
  if (errors.length) throw new ParamError(errors);
  const material: Material = {
    name: "board",
    thickness: Number(values.thickness),
    finish: values.finish as Material["finish"],
  };
  return t.build(values, material);
}

export function describeTemplates() {
  return TEMPLATES.map((t) => ({
    id: t.id, name: t.name, summary: t.summary, useFor: t.useFor,
    params: [...t.params, ...COMMON_PARAMS],
  }));
}

export type { Template };
