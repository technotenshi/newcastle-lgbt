import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const between = (text, name) => {
  const begin = `===== BEGIN ${name} =====\n`;
  const start = text.indexOf(begin);
  const end = text.indexOf(`===== END ${name} =====`);
  assert.ok(start >= 0 && end > start, `missing ${name} block`);
  return text.slice(start + begin.length, end);
};

const licenses = ["HL3", "Editorial", "Educational"].map(
  (name) => `LICENSES/LicenseRef-${name}-NoAnthropic-1.0.txt`,
);

test("every custom license carries the standalone exclusion unchanged", () => {
  const exclusion = between(read("NO-ANTHROPIC-EXCLUSION.txt"), "LicenseRef-NoAnthropic-1.0");
  for (const path of licenses) {
    assert.equal(between(read(path), "LicenseRef-NoAnthropic-1.0"), exclusion, path);
  }
});

// Hash of https://firstdonoharm.dev/version/3/0/sv.md, fetched 2026-12-24.
test("the software license keeps the official HL3-SV text", () => {
  const core = between(read(licenses[0]), "Hippocratic License 3.0 (HL3-SV)");
  assert.equal(
    createHash("sha256").update(core).digest("hex"),
    "7287b1962108c528bafc042b27938b9797a5dd56fdfdc818ca5bec94e7fe9ca5",
  );
});

test("robots rules name the Anthropic agents", () => {
  const config = read("nuxt.config.ts");
  for (const agent of ["ClaudeBot", "Claude-SearchBot", "Claude-User", "Claude-Agent"]) {
    assert.ok(config.includes(`"${agent}"`), agent);
  }
});
