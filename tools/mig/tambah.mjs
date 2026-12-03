// node tambah.mjs <modul> <afterId|== Header> "<line>" ["<line>" ...] — insert catalog table lines after an anchor line
import fs from "node:fs";
const [mod, anchor, ...lines] = process.argv.slice(2);
const f = new URL(`../katalog/${mod}.mjs`, import.meta.url);
const xs = fs.readFileSync(f, "utf8").split("\n");
const ada = new Set(xs.map((l) => l.split(" | ")[0]));
const baru = lines.filter((l) => !ada.has(l.split(" | ")[0]));
const i = xs.findIndex((l) => (anchor.startsWith("==") ? l.startsWith(anchor) : l.split(" | ")[0] === anchor));
if (i < 0) { console.error("anchor tidak ketemu: " + anchor); process.exit(1); }
xs.splice(i + 1, 0, ...baru);
fs.writeFileSync(f, xs.join("\n"));
console.log(`${mod}: +${baru.length}`);
