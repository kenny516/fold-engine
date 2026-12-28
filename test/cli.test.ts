import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("../src/cli.ts", import.meta.url));
const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

for (const flag of ["--version", "-v"]) {
  test(`${flag} prints the package version`, () => {
    const output = execFileSync(process.execPath, ["--import", "tsx", cli, flag], { encoding: "utf8" });
    assert.equal(output.trim(), `fold-engine ${version}`);
  });
}
