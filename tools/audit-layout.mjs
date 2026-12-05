#!/usr/bin/env node
// Layout audit: opens every page/state at 390px (touch) and 1440px (mouse), light and dark,
// and reports spacing, edge padding, off-scale values, overlap/clipping, touch targets and
// inconsistencies. Playwright lives outside the repo (the app itself has no dependencies):
//   mkdir -p ~/.cache/kompre-audit && cd ~/.cache/kompre-audit && npm i playwright && npx playwright install chromium
// Usage: node tools/audit-layout.mjs [--gerak] [--grup 1|2|3] [--out file.json] [--shot dir] [--only nama,nama]
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join, extname, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(import.meta.url), "../..");
const PW_DIR = process.env.AUDIT_PW || join(homedir(), ".cache/kompre-audit");
const { chromium } = createRequire(join(PW_DIR, "x.js"))("playwright");

const arg = (n) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : ""; };

// ----- static server -----
const MIME = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".css": "text/css", ".webp": "image/webp", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json" };
const server = createServer(async (req, res) => {
  try {
    let p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
    if (p.endsWith("/")) p += "index.html";
    const body = await readFile(join(ROOT, p));
    res.writeHead(200, { "content-type": MIME[extname(p)] || "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}/`;

// ----- states -----
const tunggu = (p, ms = 450) => p.waitForTimeout(ms);
const ke = async (p, hash) => { await p.evaluate((h) => { location.hash = h; }, hash); await tunggu(p); };
const klik = async (p, sel) => { const l = p.locator(sel).first(); await l.waitFor({ state: "visible", timeout: 5000 }); await l.click(); await tunggu(p, 350); };

async function mulaiUjian(p) {
  await ke(p, "#/simulasi");
  await klik(p, "#mulai");
}
async function selesaikanUjian(p) {
  await mulaiUjian(p);
  await klik(p, ".seg-h");
  await p.fill("[data-jawab]", "jawaban uji");
  await klik(p, "[data-cek]");
  await klik(p, '[data-v="sebagian"]');
  for (let i = 0; i < 30 && !(await p.evaluate(() => location.hash.startsWith("#/hasil"))); i++) {
    if (await p.locator(".modal:not(.closing) #okBtn").count()) await klik(p, ".modal:not(.closing) #okBtn");
    else await klik(p, "#aksi");
  }
  await tunggu(p);
}
async function mulaiPasien(p) {
  await ke(p, "#/pasien");
  await klik(p, ".pmulai");
  await klik(p, "#pMulai");
}
async function cariPasien(p, tab, q) {
  await klik(p, `[data-tab="${tab}"]`);
  await p.fill("#pCari", q);
  await tunggu(p, 250);
}
async function isiPasien(p) {
  await mulaiPasien(p);
  await cariPasien(p, "pasien", "nyeri");
  await klik(p, ".pres");
  await cariPasien(p, "penunjang", "darah");
  await klik(p, ".pres");
}
async function debriefPasien(p) {
  await isiPasien(p);
  await klik(p, '[data-tab="dd"]');
  await klik(p, "details.pkat summary");
  await klik(p, "[data-dd]");
  await klik(p, '[data-tab="disposisi"]');
  await klik(p, "[data-final]");
  if (await p.$("#pKunci")) { await klik(p, "#pKunci"); await klik(p, ".modal #okBtn"); }
  const n = await p.evaluate(() => new Set([...document.querySelectorAll("[data-klas]")].map((b) => b.dataset.klas)).size);
  for (let i = 0; i < n; i++) await klik(p, `[data-klas="${i}"]`);
  await klik(p, "[data-disp]");
  await klik(p, "#pSelesai2");
  await klik(p, ".modal #okBtn");
  await tunggu(p, 600);
}
const kasusId = (p) => p.evaluate(() => (window.KOMPRE_CASES || [])[0]?.id || "k01");

const GRUP = {
  1: {
    beranda: async (p) => ke(p, "#/"),
    "beranda-tanpa-disclaimer": async (p) => { await ke(p, "#/"); await klik(p, '[data-disc="tutup"]'); },
    "belajar-daftar": async (p) => ke(p, "#/belajar"),
    "belajar-kosong": async (p) => { await ke(p, "#/belajar"); await p.fill("#q", "zzzzqqq"); },
    "belajar-kasus": async (p) => ke(p, "#/belajar/k01"),
    "belajar-terbuka": async (p) => { await ke(p, "#/belajar/k01"); await klik(p, "#bukaSemua"); },
    "belajar-tap": async (p) => { await ke(p, "#/belajar/k02"); await klik(p, ".komp:not(.open)"); },
    flashcard: async (p) => { await ke(p, "#/belajar/k01"); await klik(p, "#kartuBtn"); },
    "flashcard-jawaban": async (p) => { await ke(p, "#/belajar/k01"); await klik(p, "#kartuBtn"); await klik(p, "#tampil"); },
  },
  2: {
    simulasi: async (p) => ke(p, "#/simulasi"),
    "simulasi-atur": async (p) => { await ke(p, "#/simulasi"); await klik(p, "details summary"); },
    ujian: async (p) => mulaiUjian(p),
    "ujian-jawab": async (p) => { await mulaiUjian(p); await klik(p, ".seg-h"); },
    "ujian-cek": async (p) => { await mulaiUjian(p); await klik(p, ".seg-h"); await klik(p, "[data-cek]"); },
    "ujian-lipat": async (p) => { await mulaiUjian(p); await klik(p, "#vigBtn"); },
    "debrief-ujian": async (p) => selesaikanUjian(p),
    "simulasi-riwayat": async (p) => { await selesaikanUjian(p); await ke(p, "#/simulasi"); },
    konfirmasi: async (p) => { await mulaiUjian(p); await klik(p, "#keluar"); },
    pengaturan: async (p) => { await ke(p, "#/"); await klik(p, "#setBtn"); },
    reset: async (p) => { await ke(p, "#/"); await klik(p, "#setBtn"); await klik(p, "#reset1"); },
    "pindah-device": async (p) => { await ke(p, "#/"); await klik(p, "#pindahBtn"); await tunggu(p, 900); },
    sync: async (p) => { await ke(p, "#/belajar"); await p.fill("#q", "syncdevice"); await tunggu(p); },
  },
  3: {
    "pasien-daftar": async (p) => { await ke(p, "#/pasien"); await p.waitForSelector(".pmulai"); },
    "pasien-mulai": async (p) => { await ke(p, "#/pasien"); await klik(p, ".pmulai"); },
    "pasien-sesi": async (p) => mulaiPasien(p),
    "pasien-cari": async (p) => { await mulaiPasien(p); await cariPasien(p, "pasien", "nyeri"); },
    "pasien-rekap": async (p) => isiPasien(p),
    "pasien-obat": async (p) => { await mulaiPasien(p); await cariPasien(p, "obat", "paracetamol"); await klik(p, ".pres"); },
    "pasien-konsul": async (p) => { await mulaiPasien(p); await klik(p, '[data-tab="konsul"]'); await klik(p, "details.pkat summary"); },
    "pasien-dd": async (p) => { await mulaiPasien(p); await klik(p, '[data-tab="dd"]'); await klik(p, "details.pkat summary"); await klik(p, "[data-dd]"); },
    "pasien-disposisi": async (p) => { await mulaiPasien(p); await klik(p, '[data-tab="disposisi"]'); await klik(p, "#pSelesai2"); },
    "pasien-final": async (p) => { await mulaiPasien(p); await klik(p, '[data-tab="dd"]'); await klik(p, "details.pkat summary"); await klik(p, "[data-dd]"); await klik(p, '[data-tab="disposisi"]'); await klik(p, "[data-final]"); },
    "pasien-terkunci": async (p) => { await mulaiPasien(p); await klik(p, '[data-tab="dd"]'); await klik(p, "details.pkat summary"); await klik(p, "[data-dd]"); await klik(p, '[data-tab="disposisi"]'); await klik(p, "[data-final]"); await klik(p, "#pKunci"); await klik(p, ".modal #okBtn"); },
    "pasien-log": async (p) => { await isiPasien(p); await klik(p, "#pLogT"); },
    "pasien-debrief": async (p) => debriefPasien(p),
    "pasien-debrief-kategori": async (p) => { await debriefPasien(p); await klik(p, ".dkat a"); },
    "pasien-riwayat": async (p) => { await debriefPasien(p); await ke(p, "#/pasien"); },
  },
};

// ----- in-page measurements -----
function ukur({ mobile }) {
  const out = [];
  const cs = (e) => getComputedStyle(e);
  const root = cs(document.documentElement);
  // Spacing scale: --sp-* tokens when present, otherwise the provisional 4px scale
  const tokens = [];
  for (const sh of document.styleSheets) for (const r of sh.cssRules) if (r.selectorText === ":root" && r.style) for (const n of r.style) if (n.startsWith("--sp-")) tokens.push(parseFloat(r.style.getPropertyValue(n)));
  const SKALA = new Set(tokens.length ? [0, 1, ...tokens] : [0, 1, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40]); // 1px = optical nudge
  const PAD = new Set(["--pad-card"].map((n) => parseFloat(root.getPropertyValue(n))).filter(Boolean));
  const tepiHalaman = parseFloat(cs(document.querySelector("main")).paddingLeft); // responsive page gutter (--tepi)
  // Controls keep their optical padding (tied to fixed heights, parity with Recall UKMPPD)
  const KONTROL = ".btn, .chip, .pchip, .nav a, .nav, .ptabs, .ptabs button, .seg-h, .pres, input, select, textarea, kbd, .bubble, .item, .komp, .q, .opt, .due-badge, .skel-t, .ai-label, .pw-tag, .vt, .mon, .vig-mini, .pick label, .dkat a, .poin li, .pkat > summary, .pact, figure button";
  const terdekat = (v) => [...SKALA].sort((a, b) => Math.abs(a - Math.abs(v)) - Math.abs(b - Math.abs(v)))[0] * Math.sign(v || 1);

  const sel1 = (e) => e.tagName.toLowerCase() + [...e.classList].filter((c) => !/^(st-|pita-|masuk$|in$|baru$)/.test(c)).slice(0, 3).map((c) => "." + c).join("") + (e.id && !e.classList.length ? "#" + e.id : "");
  const sel = (e) => (e.parentElement && e.parentElement !== document.body ? sel1(e.parentElement) + " > " : "") + sel1(e);
  const lapor = (el, masalah, nilai, saran) => out.push({ selector: typeof el === "string" ? el : sel(el), masalah, nilai, saran });

  const modal = document.querySelector(".modal, .viewer");
  const scope = modal || document.body;
  const all = [scope, ...scope.querySelectorAll("*")].filter((e) => !e.closest("svg *, noscript, #updateBanner, .sr, .tbl table, option") && !["SCRIPT", "STYLE", "OPTION", "BR"].includes(e.tagName));
  const tampak = (e) => {
    const r = e.getBoundingClientRect(), s = cs(e);
    if (!(r.width > 0 && r.height > 0) || s.visibility === "hidden" || +s.opacity === 0) return false;
    return e.checkVisibility ? e.checkVisibility() : true;
  };
  const vis = all.filter(tampak);
  const transparan = (c) => c === "transparent" || /rgba\(.*,\s*0\)$|\/\s*0\)$/.test(c);
  const berkotak = (e) => {
    const s = cs(e);
    return !transparan(s.backgroundColor) && e !== document.body || s.boxShadow !== "none" || (parseFloat(s.borderTopWidth) > 0 && parseFloat(s.borderLeftWidth) > 0 && !transparan(s.borderTopColor)) || ["INPUT", "SELECT", "TEXTAREA"].includes(e.tagName) && !["checkbox", "radio"].includes(e.type);
  };
  const inFlow = (e) => !["absolute", "fixed", "sticky"].includes(cs(e).position);
  const segmen = ".nav, .ptabs-in, .mon, .steps"; // segmented controls: tight by design

  const tepi = (e, sisi) => {
    if (berkotak(e)) return true;
    const r = e.getBoundingClientRect()[sisi];
    return [...e.querySelectorAll("*")].some((d) => vis.includes(d) && inFlow(d) && berkotak(d) && Math.abs(d.getBoundingClientRect()[sisi] - r) < 1);
  };

  // Visible content of an unboxed element: its text rects and boxed descendants (padding excluded)
  const isi = (e) => {
    const rs = [];
    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) if (n.textContent.trim() && vis.includes(n.parentElement)) { const g = document.createRange(); g.selectNodeContents(n); rs.push(...g.getClientRects()); }
    for (const d of e.querySelectorAll("*")) if (vis.includes(d) && inFlow(d) && (berkotak(d) || d.tagName === "svg")) rs.push(d.getBoundingClientRect());
    if (!rs.length) return e.getBoundingClientRect();
    return { top: Math.min(...rs.map((x) => x.top)), bottom: Math.max(...rs.map((x) => x.bottom)) };
  };

  // 1a. adjacent boxes closer than 8px; 4. overlapping siblings
  for (const p of vis) {
    if (p.matches(segmen) || p.tagName === "svg") continue;
    const kids = [...p.children].filter((k) => vis.includes(k) && inFlow(k) && cs(k).display !== "inline")
      .sort((x, y) => { const a = x.getBoundingClientRect(), b = y.getBoundingClientRect(); return a.bottom <= b.top + 1 ? -1 : b.bottom <= a.top + 1 ? 1 : a.left - b.left; });
    for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
      const a = kids[i].getBoundingClientRect(), b = kids[j].getBoundingClientRect();
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 2 && oy > 2) { lapor(kids[j], "tumpang-tindih", `${Math.round(ox)}x${Math.round(oy)}px dengan ${sel1(kids[i])}`, "periksa layout"); continue; }
      if (j !== i + 1) continue;
      const bawah = oy <= 2; // stacked vertically: compare the facing edges, also through unboxed wrappers
      const ka = tepi(kids[i], bawah ? "bottom" : "right"), kb = tepi(kids[j], bawah ? "top" : "left");
      if (!ka && !kb) continue;
      if (!(ka && kb)) { // box against plain content: flag only when they practically touch
        const g1 = (kb ? b.top : isi(kids[j]).top) - (ka ? a.bottom : isi(kids[i]).bottom);
        if (bawah && ox > 2 && g1 >= -0.5 && g1 < 3.5 && kids[i].textContent.trim() && kids[j].textContent.trim()) lapor(kids[j], "jarak-sempit", `${Math.round(g1)}px kotak-teks dari ${sel1(kids[i])}`, "gap >= 4px");
        continue;
      }
      const g = oy > 2 ? Math.max(b.left - a.right, a.left - b.right) : ox > 2 ? Math.max(b.top - a.bottom, a.top - b.bottom) : null;
      const label = kids[i].matches(".chip, .ai-label") && kids[j].matches(".chip, .ai-label") || p.matches(".bubbles, .vitals"); // tag rows
      if (g !== null && g >= -0.5 && g < (label ? 5.5 : 7.5)) lapor(kids[j], "jarak-sempit", `${Math.round(g)}px ${oy > 2 ? "horizontal" : "vertikal"} dari ${sel1(kids[i])}`, "gap >= 8px");
    }
  }
  // 1b. text touching the edge of a card/container
  for (const box of vis) {
    if (!berkotak(box) || ["INPUT", "SELECT", "TEXTAREA", "IMG", "KBD", "HTML", "BODY"].includes(box.tagName)) continue;
    const r = box.getBoundingClientRect();
    if (r.width < 160 || r.height < 40 || box.matches(".nav, .ptabs, .ptabs-in, .hdr, .exambar, .phdr, .bar, .modal, .viewer, figure button, .tbl")) continue;
    const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    const min = { kiri: 1e9, kanan: 1e9, atas: 1e9, bawah: 1e9 };
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (!n.textContent.trim() || !vis.includes(n.parentElement)) continue;
      let q = n.parentElement, lewati = false;
      while (q && q !== box) { const s = cs(q); if (["absolute", "fixed"].includes(s.position) || /(auto|scroll)/.test(s.overflowX + s.overflowY)) lewati = true; q = q.parentElement; }
      if (lewati) continue;
      const g = document.createRange(); g.selectNodeContents(n);
      for (const t of g.getClientRects()) {
        if (t.width < 1) continue;
        const clip = cs(n.parentElement).textOverflow === "ellipsis";
        min.kiri = Math.min(min.kiri, t.left - r.left); if (!clip) min.kanan = Math.min(min.kanan, r.right - t.right);
        min.atas = Math.min(min.atas, t.top - r.top); min.bawah = Math.min(min.bawah, r.bottom - t.bottom);
      }
    }
    const pil = box.matches("button, a, .chip, label") && r.height <= 56;
    for (const [sisi, v] of Object.entries(min)) {
      if (v > 1e8) continue;
      const batas = sisi === "kiri" || sisi === "kanan" ? (pil ? 8 : 12) : pil ? 2 : 6; // line boxes add ~4px above/below
      if (v < batas - 0.5) lapor(box, "teks-menempel", `${sisi} ${Math.round(v)}px`, `padding ${sisi} >= 12px`);
    }
  }
  // 3. spacing values outside the scale
  const PROP = ["margin-top", "margin-right", "margin-bottom", "margin-left", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap"];
  for (const e of vis) {
    if (e === document.documentElement || e.tagName === "KBD") continue;
    const s = cs(e), map = e.computedStyleMap ? e.computedStyleMap() : null;
    for (const pr of PROP) {
      const raw = s.getPropertyValue(pr);
      if (!raw.endsWith("px")) continue;
      if (map && pr.startsWith("margin") && String(map.get(pr)) === "auto") continue;
      if (/^(INPUT|BUTTON|SELECT)$/.test(e.tagName) && ["checkbox", "radio"].includes(e.type)) continue;
      const v = parseFloat(raw);
      if (Math.abs(v) > 48 || SKALA.has(Math.round(Math.abs(v) * 100) / 100)) continue;
      if (pr.startsWith("padding") && (e.matches(KONTROL) || PAD.has(v) || Math.abs(v - tepiHalaman) < 0.1)) continue;
      lapor(sel1(e), "di-luar-skala", `${pr}: ${raw}`, `${terdekat(v)}px`);
    }
  }
  // 4. horizontal scroll and clipped content
  const lebar = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > lebar + 1) {
    lapor("html", "scroll-horizontal", `${document.documentElement.scrollWidth}px > ${lebar}px`, "cegah elemen melebar");
  }
  for (const e of vis) {
    const r = e.getBoundingClientRect(), s = cs(e);
    let q = e.parentElement, digulir = false;
    while (q) { if (/(auto|scroll|hidden)/.test(cs(q).overflowX) && q !== document.body && q !== document.documentElement) digulir = true; q = q.parentElement; }
    if (!digulir && (r.right > lebar + 1 || r.left < -1) && !e.closest(".viewer")) lapor(e, "keluar-layar", `${Math.round(r.left)}..${Math.round(r.right)} dari ${lebar}`, "batasi lebar");
    if (e.scrollWidth > e.clientWidth + 2 && /hidden|clip/.test(s.overflowX) && s.textOverflow !== "ellipsis" && !e.closest(".viewer, .bar") && !["INPUT", "SELECT"].includes(e.tagName)) lapor(e, "terpotong", `scrollWidth ${e.scrollWidth} > ${e.clientWidth}`, "bungkus teks atau ellipsis");
    if (e.matches("button, a.btn, .chip") && e.scrollWidth > e.clientWidth + 2 && s.overflowX === "visible") lapor(e, "terpotong", `isi ${e.scrollWidth} > ${e.clientWidth}`, "izinkan wrap");
  }
  // 5. touch targets
  if (mobile) {
    for (const e of vis.filter((x) => x.matches("a[href], button, input, select, textarea, summary, [role=button]"))) {
      let t = e;
      if (e.matches("input[type=checkbox], input[type=radio]") && e.closest("label")) t = e.closest("label");
      if (e.tagName === "A" && cs(e).display === "inline" && e.parentElement.textContent.trim().length > e.textContent.trim().length + 15) continue;
      const r = t.getBoundingClientRect();
      if (r.height < 43.5 || r.width < 43.5) lapor(t, "target-sentuh", `${Math.round(r.width)}x${Math.round(r.height)}`, "min 44x44");
    }
  }
  // 6. samples for cross-page consistency
  const sampel = {};
  const KOMP = { kartu: ".card:not(.tile):not(.disc):not(.vig-mini)", tombol: ".btn:not(.btn-icon):not(.btn-sm):not(.btn-lg)", "tombol-kecil": ".btn-sm:not(.btn-icon)", chip: ".chip", "judul-bagian": ".label", h1: "h1", h2: ".card h2", soft: ".soft", kembali: ".view > .row:first-of-type, .view > div > .row:first-child" };
  for (const [nama, q] of Object.entries(KOMP)) {
    for (const e of vis.filter((x) => x.matches(q))) {
      const s = cs(e), next = e.nextElementSibling;
      let bawah = "-";
      if (next && vis.includes(next) && inFlow(next)) { const g = next.getBoundingClientRect().top - e.getBoundingClientRect().bottom; if (g >= -0.5) bawah = Math.round(g); }
      (sampel[nama] ||= []).push({ padding: s.padding, bawah, konteks: sel(e) });
    }
  }
  return { out, sampel, skala: [...SKALA] };
}

// ----- run -----
const only = arg("only").split(",").filter(Boolean);
const grup = arg("grup") ? [arg("grup")] : Object.keys(GRUP);
const states = grup.flatMap((g) => Object.entries(GRUP[g])).filter(([n]) => !only.length || only.includes(n));
const GERAK = process.argv.includes("--gerak"); // motion on: check nothing is left running or transformed
const VIEW = [
  { nama: "390", opt: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }, mobile: true },
  { nama: "1440", opt: { viewport: { width: 1440, height: 900 } }, mobile: false },
];
const browser = await chromium.launch();
const temuan = new Map(), sampel = {}, galat = [], halaman = {};
let skala = [];
const shotDir = arg("shot");
if (shotDir) await mkdir(shotDir, { recursive: true });
for (const v of VIEW) for (const tema of ["light", "dark"]) {
  for (const [nama, jalan] of states) {
    const ctx = await browser.newContext({ ...v.opt, colorScheme: tema, reducedMotion: GERAK ? "no-preference" : "reduce", serviceWorkers: "block" });
    // Never touch the network outside the local server (Pindah Device talks to a Worker)
    await ctx.route("**/*", (r) => (r.request().url().startsWith(BASE) ? r.continue() : r.abort()));
    const page = await ctx.newPage();
    const id = `${nama}@${v.nama}-${tema}`;
    page.on("pageerror", (e) => galat.push(`${id}: ${e.message}`));
    try {
      await page.goto(BASE);
      await page.waitForSelector("#app .view");
      await jalan(page);
      await tunggu(page, GERAK ? 2200 : 300);
      if (GERAK) {
        const sisa = await page.evaluate(() => {
          const jalan = document.getAnimations().filter((a) => a.playState === "running" && a.effect.getTiming().iterations !== Infinity).length;
          const kunci = [...document.querySelectorAll(".hdr, .exambar, .phdr, .ptabs, .p2side, .split .side")].flatMap((e) => { const xs = []; for (let q = e.parentElement; q; q = q.parentElement) if (getComputedStyle(q).transform !== "none") xs.push(q.className); return xs; });
          return jalan || kunci.length ? `animasi tersisa ${jalan}, transform di induk sticky: ${kunci.join(",")}` : "";
        });
        if (sisa) galat.push(`${id}: ${sisa}`);
      }
      const r = await page.evaluate(ukur, { mobile: v.mobile });
      skala = r.skala;
      halaman[id] = r.out.length;
      for (const f of r.out) {
        const k = [f.masalah, f.selector, f.nilai.replace(/\d+x\d+px dengan/, "dengan")].join("|");
        const x = temuan.get(k) || { ...f, halaman: [] };
        x.halaman.push(id);
        temuan.set(k, x);
      }
      for (const [k, xs] of Object.entries(r.sampel)) for (const s of xs) {
        const key = `${v.nama}|${k}`;
        ((sampel[key] ||= {})[`padding ${s.padding}`] ||= new Set()).add(nama);
        if (s.bawah !== "-") (sampel[key][`jarak-bawah ${s.bawah}px`] ||= new Set()).add(nama);
      }
      if (shotDir) await page.screenshot({ path: join(shotDir, id + ".png"), fullPage: true });
    } catch (e) {
      galat.push(`${id}: ${e.message.split("\n")[0]}`);
    }
    await ctx.close();
  }
}
await browser.close();
server.close();

const daftar = [...temuan.values()].map((x) => ({ ...x, jumlah: x.halaman.length, halaman: [...new Set(x.halaman.map((h) => h.split("-").slice(0, -1).join("-")))].slice(0, 6) }));
const perKategori = {};
for (const f of daftar) perKategori[f.masalah] = (perKategori[f.masalah] || 0) + 1;
const konsistensi = Object.entries(sampel).map(([k, m]) => {
  const [lebar, komponen] = k.split("|");
  const varian = (awal) => Object.entries(m).filter(([n]) => n.startsWith(awal)).map(([n, s]) => `${n.slice(awal.length + 1)} (${[...s].slice(0, 3).join(", ")})`);
  return { lebar, komponen, padding: varian("padding"), jarakBawah: varian("jarak-bawah") };
}).filter((x) => x.padding.length > 1 || x.jarakBawah.length > 1);
const hasil = { skala, ringkasan: { keadaan: Object.keys(halaman).length, temuanUnik: daftar.length, perKategori }, galat, temuan: daftar, konsistensi };
const out = arg("out");
if (out) await writeFile(out, JSON.stringify(hasil, null, 1));
console.log(JSON.stringify({ ringkasan: hasil.ringkasan, galat: galat.slice(0, 20), out: out || undefined }));
