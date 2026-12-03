import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("tools/segmen: one spec per case, named after its @id", () => {
  const ids = JSON.parse(fs.readFileSync(path.join(root, "data/cases/index.js"), "utf8").match(/CASE_FILES = (\[[^\]]*\])/)[1]);
  for (const id of ids) {
    const f = path.join(root, "tools/segmen", `${id}.spec`);
    assert.ok(fs.existsSync(f), id);
    assert.match(fs.readFileSync(f, "utf8"), new RegExp(`^@${id}\\b`, "m"));
  }
});

