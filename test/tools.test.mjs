import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { A, T, V, G } from "../tools/pasien.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("tools/segmen: one spec per case, named after its @id", () => {
  const ids = JSON.parse(fs.readFileSync(path.join(root, "data/cases/index.js"), "utf8").match(/CASE_FILES = (\[[^\]]*\])/)[1]);
  for (const id of ids) {
    const f = path.join(root, "tools/segmen", `${id}.spec`);
    assert.ok(fs.existsSync(f), id);
    assert.match(fs.readFileSync(f, "utf8"), new RegExp(`^@${id}\\b`, "m"));
  }
});

test("tools/pasien helpers build rows in the data shape", () => {
  assert.deepEqual(A("a1", "Onset", "Tanyakan onset", "RPS", "Sejak kapan?", "Tadi pagi.", true, ["anamnesis/c1"]),
    { id: "a1", label: "Onset", aksi: "Tanyakan onset", grup: "RPS", tanya: "Sejak kapan?", jawab: "Tadi pagi.", kunci: true, segmen: ["anamnesis/c1"] });
  assert.deepEqual(T("asa", "Aspirin", "Berikan aspirin", "Aspirin", "obat", "benar", "x", [["160 mg", true, "160 mg dikunyah"], ["80 mg", false]]).dosisOpsi,
    [{ teks: "160 mg", benar: true, label: "160 mg dikunyah" }, { teks: "80 mg", benar: false }]);
  assert.deepEqual(V("120/80", 80, 18, 36.6, 98), { td: "120/80", nadi: 80, napas: 18, suhu: 36.6, spo2: 98 });
  assert.deepEqual(G("img/a.jpg"), [{ src: "img/a.jpg" }]);
});
