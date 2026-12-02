// Pure logic for Kompre Lisan: cases, cards, SRS, exam scoring, progress state, transfer, dictation.
// Every function takes `now` (ms) and `rng` (() => number) as arguments where time or chance matters.
// Exposed as window.KL in the browser and module.exports in Node.
(function (root, factory) {
  const KL = factory();
  if (typeof module === "object" && module.exports) module.exports = KL;
  else root.KL = KL;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const BAKU = ["anamnesis", "pf", "pp", "diagnosis", "holistik", "tatalaksana", "edukasi", "pencegahan", "skdi"];
  const DAY = 864e5;
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const num = (x, d = 0) => (typeof x === "number" && isFinite(x) ? x : d);

  // ---------- cases ----------

  function usableCases(raw) {
    const seen = new Set(), out = [];
    for (const c of Array.isArray(raw) ? raw : []) {
      if (!isObj(c) || typeof c.id !== "string" || !c.id || typeof c.vignette !== "string" || !Array.isArray(c.bagian)) continue;
      if (seen.has(c.id)) continue;
      seen.add(c.id);
      out.push(c);
    }
    return out.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  }

  // Insert private (unreviewed) sections after the section named in `setelah` (null = front).
  // Id collisions are left in place so the validator can report them.
  function gabungTambahan(kasus, privat) {
    const bagian = [...(kasus.bagian || [])];
    let depan = 0;
    for (const b of (privat && privat.bagian) || []) {
      const i = b.setelah === null ? depan++ : bagian.findIndex((x) => x.id === b.setelah) + 1;
      bagian.splice(i === 0 && b.setelah !== null ? bagian.length : i, 0, b);
    }
    return { ...kasus, bagian };
  }

  const isTambahanBaru = (b) => !!(b && b.tambahan && !b.ditinjau);

  // Sections shown for a case; unreviewed additions only when `tambahan` is on.
  function bagianTampil(kasus, tambahan) {
    return (kasus.bagian || []).filter((b) => tambahan || !isTambahanBaru(b));
  }

  const lower = (s) => String(s || "").toLocaleLowerCase("id");

  function searchCases(cases, q, f = {}) {
    const words = lower(q).split(/\s+/).filter(Boolean);
    return cases.filter((c) => {
      if (f.stase && c.stase !== f.stase) return false;
      if (f.topik && !(c.topik || []).includes(f.topik)) return false;
      if (!words.length) return true;
      const hay = lower([c.judul, c.stase, (c.topik || []).join(" "), c.vignette,
        ...(c.bagian || []).flatMap((b) => [b.tanya, b.isi, ...(b.poin || []).map((p) => p.t + " " + (p.q || ""))])].join(" \n "));
      return words.every((w) => hay.includes(w));
    });
  }

  // ---------- answer components ----------
  // A section's answer split into small labelled pieces: komponen[] = {id, label, isi, poin[], catatan?}.
  // `isi` pieces are verbatim lines of the section answer; a piece may merge non-adjacent lines but keeps their order.

  const punyaKomponen = (b) => !!(b && Array.isArray(b.komponen) && b.komponen.length);
  // Comparison form: bullet markers, indentation, blank lines and repeated spaces do not count
  const rapi = (s) => String(s || "").split("\n")
    .map((l) => l.trim().replace(/^([-*•]|\d+[.)])\s+/, "").replace(/\s+/g, " "))
    .filter(Boolean).join(" ");

  const barisRapi = (s) => String(s || "").split("\n").map(rapi).filter(Boolean);
  // Every answer line is used exactly once, and each component lists its lines in answer order
  function isiSama(jawaban, potongan) {
    const a = barisRapi(jawaban), dipakai = new Array(a.length).fill(false);
    for (const isi of potongan) {
      let pos = -1;
      for (const l of barisRapi(isi)) {
        let j = pos + 1;
        while (j < a.length && (dipakai[j] || a[j] !== l)) j++;
        if (j >= a.length) return false;
        dipakai[j] = true; pos = j;
      }
    }
    return dipakai.every(Boolean);
  }

  function cekKomponen(b) {
    const errors = [], warnings = [];
    const ids = new Set(), poin = new Set((b.poin || []).map((p) => p.id)), terkait = new Set();
    let catatan = String(b.catatan || "");
    for (const k of b.komponen || []) {
      if (!k.id || ids.has(k.id)) errors.push(k.id ? `id komponen ganda: ${k.id}` : "komponen tanpa id");
      ids.add(k.id);
      if (!String(k.label || "").trim()) errors.push(`${k.id}: label kosong`);
      if (!rapi(k.isi)) errors.push(`${k.id}: isi komponen kosong`);
      if (!Array.isArray(k.poin)) errors.push(`${k.id}: poin komponen harus daftar`);
      for (const p of k.poin || []) {
        if (!poin.has(p)) errors.push(`${k.id}: poin tak dikenal: ${p}`);
        terkait.add(p);
      }
      if (k.catatan !== undefined) {
        if (!k.catatan || !catatan.includes(k.catatan)) errors.push(`${k.id}: catatan komponen bukan bagian dari catatan (atau dipakai dua kali)`);
        else catatan = catatan.replace(k.catatan, "");
      }
    }
    if (!isiSama(b.isi, (b.komponen || []).map((k) => k.isi))) errors.push("gabungan isi komponen tidak sama dengan jawaban (ada yang hilang, dobel, atau berubah)");
    for (const p of poin) if (!terkait.has(p)) warnings.push(`poin ${p} tidak terkait komponen mana pun`);
    return { errors, warnings };
  }

  // Section note minus the sentences already shown inside a component
  function sisaCatatan(b) {
    let s = String(b.catatan || "");
    for (const k of b.komponen || []) if (k.catatan) s = s.replace(k.catatan, "");
    return s.replace(/\s+/g, " ").trim();
  }

  // Drop the indentation all lines share, so a nested slice renders as a normal list
  function dedent(isi) {
    const lines = String(isi || "").split("\n");
    const n = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    return n > 0 && isFinite(n) ? lines.map((l) => l.slice(n)).join("\n") : lines.join("\n");
  }

  const indent = (l) => l.match(/^ */)[0].length;
  const polos = (s) => rapi(s).replace(/\*\*/g, "");
  const kunciLabel = (s) => polos(s).replace(/\s*:$/, "").toLowerCase();

  // Display form of a component: a first line that only repeats the label is dropped, its sub-bullets move up
  function isiTampil(k) {
    const lines = dedent(k.isi).split("\n");
    const i = lines.findIndex((l) => l.trim());
    if (i < 0 || kunciLabel(lines[i]) !== kunciLabel(k.label)) return lines.join("\n");
    const sisa = lines.slice(i + 1);
    if (!sisa.some((l) => l.trim())) return lines.join("\n");
    const induk = indent(lines[i]);
    let n = sisa.findIndex((l) => l.trim() && indent(l) <= induk);
    if (n < 0) n = sisa.length;
    const anak = sisa.slice(0, n).filter((l) => l.trim());
    const naik = anak.length ? Math.min(...anak.map(indent)) - induk : 0;
    const out = sisa.map((l, j) => (j < n ? l.slice(Math.min(naik, indent(l))) : l));
    while (out.length && !out[0].trim()) out.shift();
    return dedent(out.join("\n"));
  }

  // Placeholder bars for a closed component: bullet level and relative width per visual line, never the text
  function barisSkeleton(md, cols) {
    const out = [];
    for (const l of String(md || "").split("\n")) {
      if (!l.trim() || /^\s*\|[\s|:-]+$/.test(l)) continue;
      const bullet = /^\s*([-*•]|\d+[.)])\s+/.test(l), lvl = bullet ? (indent(l) >= 2 ? 2 : 1) : 0;
      const teks = polos(/^\s*\|/.test(l) ? l.replace(/\|/g, " ") : l);
      const muat = Math.max(8, cols - lvl * 3), n = Math.max(1, Math.ceil(teks.length / muat));
      for (let i = 0; i < n; i++) out.push({ lvl, w: i < n - 1 ? 1 : Math.min(1, Math.max(0.18, (teks.length - muat * i) / muat)) });
    }
    return out;
  }

  const NILAI = { ingat: 1, sebagian: 0.5, lupa: 0 };
  const nilaiKomp = (nilai, bagianId, kompId) => {
    const v = nilai && nilai[bagianId] && nilai[bagianId][kompId];
    return v in NILAI ? v : "";
  };
  const kompCardId = (caseId, bagianId, kompId) => `${caseId}/${bagianId}/k-${kompId}`;

  // Points of a section that count as said: ticked ones, or those whose components are all rated Ingat
  function poinKena(b, centang, nilai) {
    if (!punyaKomponen(b)) return new Set((centang && centang[b.id]) || []);
    return new Set((b.poin || []).map((p) => p.id).filter((id) => {
      const ks = b.komponen.filter((k) => (k.poin || []).includes(id));
      return ks.length > 0 && ks.every((k) => nilaiKomp(nilai, b.id, k.id) === "ingat");
    }));
  }

  // ---------- cards + SRS ----------

  function cardIdFor(kasus, bagianId, poinId) {
    const b = (kasus.bagian || []).find((x) => x.id === bagianId);
    const p = b && (b.poin || []).find((x) => x.id === poinId);
    return `${kasus.id}/${bagianId}/${p && p.q ? poinId : "_"}`;
  }

  function cardsFromCases(cases) {
    const out = [];
    for (const c of cases) for (const b of c.bagian || []) {
      const base = { caseId: c.id, bagianId: b.id, stase: c.stase, tambahan: isTambahanBaru(b), tipe: "poin" };
      const rest = [];
      for (const p of b.poin || []) {
        if (p.q) out.push({ ...base, id: `${c.id}/${b.id}/${p.id}`, poinIds: [p.id], front: p.q, back: [p.t], jenis: p.jenis || "" });
        else rest.push(p);
      }
      if (rest.length) out.push({ ...base, id: `${c.id}/${b.id}/_`, poinIds: rest.map((p) => p.id), front: b.tanya || "Sebutkan poinnya.", back: rest.map((p) => p.t), jenis: "" });
      for (const k of b.komponen || []) out.push({ ...base, tipe: "komponen", id: kompCardId(c.id, b.id, k.id), kompId: k.id, poinIds: k.poin || [], front: k.label, back: [k.isi], jenis: "" });
    }
    return out;
  }

  function review(st, nilai, now) {
    const s = isObj(st) ? st : null;
    const ivl0 = s ? num(s.ivl) : 0, ease0 = s ? num(s.ease, 2.5) : 2.5;
    const n = (s ? num(s.n) : 0) + 1, lapses = s ? num(s.lapses) : 0;
    const r2 = (x) => Math.round(x * 100) / 100;
    if (nilai === "lagi") {
      return { due: now + 600000, ivl: 0, ease: r2(Math.max(1.3, ease0 - 0.2)), n, lapses: lapses + 1, t: now };
    }
    let ivl, ease = ease0;
    if (nilai === "sulit") { ivl = Math.max(1, Math.round(ivl0 * 1.2)); ease = Math.max(1.3, ease0 - 0.15); }
    else ivl = ivl0 === 0 ? 1 : ivl0 === 1 ? 3 : Math.round(ivl0 * ease0);
    return { due: now + ivl * DAY, ivl, ease: r2(ease), n, lapses, t: now };
  }

  function queue(cards, srs, now, o = {}) {
    const ok = cards.filter((c) => (o.tambahan || !c.tambahan) && (!o.stase || c.stase === o.stase) &&
      (!o.jenis || c.jenis === o.jenis) && (!o.caseId || c.caseId === o.caseId) && (!o.tipe || c.tipe === o.tipe));
    const due = ok.filter((c) => srs[c.id] && num(srs[c.id].due) <= now).sort((a, b) => srs[a.id].due - srs[b.id].due);
    const jatah = Math.max(0, num(o.baruPerHari, 20) - num(o.baruHariIni));
    const baru = ok.filter((c) => !srs[c.id]).slice(0, jatah);
    return [...due, ...baru];
  }

  // Put a card in today's queue without grading it
  function jatuhTempo(st, now) {
    return { ...(isObj(st) ? st : { ivl: 0, ease: 2.5, n: 0, lapses: 0 }), due: now, t: now };
  }

  // ---------- exam ----------

  function pickCase(cases, riwayat, rng) {
    if (!cases.length) return null;
    const last = {};
    for (const e of riwayat || []) if (e && e.caseId) last[e.caseId] = Math.max(last[e.caseId] || 0, num(e.t));
    const belum = cases.filter((c) => !last[c.id]);
    if (belum.length) return belum[Math.floor(rng() * belum.length) % belum.length];
    return cases.slice().sort((a, b) => last[a.id] - last[b.id])[0];
  }

  const pct = (k, t) => (t ? Math.round((k / t) * 100) : 0);

  // A section with components scores by rating (Ingat 1, Sebagian 0.5, else 0); others by ticked points.
  function scoreSesi(kasus, centang, bagianIds, nilai) {
    const ids = bagianIds || (kasus.bagian || []).map((b) => b.id);
    const perBagian = [], terlewat = [], lemah = [];
    const sum = { sumber: [0, 0, new Set()], tambahan: [0, 0, new Set()] };
    for (const id of ids) {
      const b = (kasus.bagian || []).find((x) => x.id === id);
      if (!b) continue;
      let kena = 0, total, unit;
      if (punyaKomponen(b)) {
        unit = "komponen"; total = b.komponen.length;
        for (const k of b.komponen) {
          const v = nilaiKomp(nilai, id, k.id);
          kena += NILAI[v] || 0;
          if (v !== "ingat") lemah.push({ bagianId: id, kompId: k.id, nilai: v || "lupa" });
        }
      } else {
        const on = new Set((centang && centang[id]) || []), poin = b.poin || [];
        unit = "poin"; total = poin.length; kena = poin.filter((p) => on.has(p.id)).length;
        for (const p of poin) if (!on.has(p.id)) terlewat.push(`${id}/${p.id}`);
      }
      const tambahan = isTambahanBaru(b);
      perBagian.push({ id, jenis: b.jenis, kena, total, unit, tambahan });
      const t = sum[tambahan ? "tambahan" : "sumber"];
      t[0] += kena; t[1] += total; t[2].add(unit);
    }
    // `unit` is set only when components are involved ("butir" when mixed with plain points)
    const pack = ([kena, total, units]) => ({ kena, total, persen: pct(kena, total), ...(units.has("komponen") && { unit: units.size > 1 ? "butir" : "komponen" }) });
    return { perBagian, sumber: pack(sum.sumber), tambahan: pack(sum.tambahan), terlewat, lemah };
  }

  // Follow-up questions: missed dosage points first, then dosage, then missed, then the rest.
  function pickLanjutan(kasus, centang, n, rng, bagianIds, nilai) {
    const ids = new Set(bagianIds || (kasus.bagian || []).map((b) => b.id));
    const pool = [];
    for (const b of kasus.bagian || []) {
      if (!ids.has(b.id)) continue;
      const on = poinKena(b, centang, nilai);
      for (const p of b.poin || []) {
        if (!p.q) continue;
        const pr = (p.jenis === "dosis" ? 2 : 0) + (on.has(p.id) ? 0 : 1);
        pool.push({ pr, r: rng(), item: { bagianId: b.id, poinId: p.id, q: p.q, a: p.t } });
      }
    }
    return pool.sort((x, y) => y.pr - x.pr || x.r - y.r).slice(0, Math.max(0, n)).map((x) => x.item);
  }

  function restoreSesi(raw, cases) {
    let s;
    try { s = typeof raw === "string" ? JSON.parse(raw) : null; } catch (e) { return null; }
    if (!isObj(s) || typeof s.caseId !== "string") return null;
    const kasus = cases.find((c) => c.id === s.caseId);
    if (!kasus) return null;
    const byId = new Map((kasus.bagian || []).map((b) => [b.id, b]));
    const bagianIds = (Array.isArray(s.bagianIds) ? s.bagianIds : [...byId.keys()]).filter((id) => byId.has(id));
    if (!bagianIds.length) return null;
    const idx = num(s.idx, -1);
    if (!Number.isInteger(idx) || idx < 0 || idx > bagianIds.length) return null;
    const centang = {};
    for (const id of bagianIds) {
      const ada = new Set((byId.get(id).poin || []).map((p) => p.id));
      const v = isObj(s.centang) && Array.isArray(s.centang[id]) ? s.centang[id] : [];
      centang[id] = v.filter((p) => ada.has(p));
    }
    const buka = {}, nilai = {};
    for (const id of bagianIds) {
      const ada = new Set((byId.get(id).komponen || []).map((k) => k.id));
      if (isObj(s.buka) && Array.isArray(s.buka[id])) buka[id] = s.buka[id].filter((k) => ada.has(k));
      if (isObj(s.nilai) && isObj(s.nilai[id])) nilai[id] = pickMap(s.nilai[id], (v) => v in NILAI);
      for (const k of Object.keys(nilai[id] || {})) if (!ada.has(k)) delete nilai[id][k];
    }
    const tahap = ["tanya", "kunci", "lanjutan", "selesai"].includes(s.tahap) ? s.tahap : "tanya";
    const lanjutan = (Array.isArray(s.lanjutan) ? s.lanjutan : []).filter((l) => isObj(l) && byId.has(l.bagianId));
    return { id: String(s.id || ""), caseId: s.caseId, bagianIds, idx, tahap, centang, buka, nilai, lanjutan,
      jawab: isObj(s.jawab) ? s.jawab : {}, mulai: num(s.mulai), opsi: isObj(s.opsi) ? s.opsi : {} };
  }

  // ---------- progress state ----------

  const SET_DEFAULT = { baruPerHari: 20, timer: 0, tambahan: null, kartuTambahan: false, sulit: false };

  function emptyState() {
    return { v: 1, srs: {}, belajar: {}, riwayat: [], baru: {}, tinjau: {}, sync: {}, set: { ...SET_DEFAULT }, setT: 0, resetAt: 0 };
  }

  const pickMap = (m, ok) => {
    const out = {};
    if (isObj(m)) for (const k of Object.keys(m)) if (ok(m[k])) out[k] = m[k];
    return out;
  };

  function normState(x) {
    const s = emptyState();
    if (!isObj(x) || x.v !== 1) return s;
    s.srs = pickMap(x.srs, (v) => isObj(v) && typeof v.due === "number" && typeof v.t === "number");
    s.belajar = pickMap(x.belajar, (v) => isObj(v) && typeof v.t === "number");
    s.tinjau = pickMap(x.tinjau, (v) => isObj(v) && typeof v.t === "number" && (v.status === "setuju" || v.status === "ubah"));
    s.riwayat = (Array.isArray(x.riwayat) ? x.riwayat : []).filter((e) => isObj(e) && e.id && typeof e.t === "number" && e.caseId).slice(0, 100);
    s.baru = pickMap(x.baru, (v) => typeof v === "number");
    s.sync = pickMap(x.sync, (v) => isObj(v) && typeof v.d === "string" && typeof v.n === "number" && typeof v.t === "number");
    if (isObj(x.set)) for (const k of Object.keys(SET_DEFAULT)) {
      const v = x.set[k];
      if (k === "tambahan" ? v === null || typeof v === "boolean" : typeof v === typeof SET_DEFAULT[k]) s.set[k] = v;
    }
    s.setT = num(x.setT);
    s.resetAt = num(x.resetAt);
    return s;
  }

  // Deterministic "newest wins"; ties break on serialized value so merge(a,b) === merge(b,a).
  const newer = (x, y) => {
    if (!x) return y;
    if (!y) return x;
    if (x.t !== y.t) return x.t > y.t ? x : y;
    return JSON.stringify(x) >= JSON.stringify(y) ? x : y;
  };

  function mergeMap(a, b, cut) {
    const out = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const v = newer(a[k], b[k]);
      if (v && v.t >= cut) out[k] = v;
    }
    return out;
  }

  function mergeState(a0, b0) {
    const a = normState(a0), b = normState(b0);
    const cut = Math.max(a.resetAt, b.resetAt);
    const out = emptyState();
    out.resetAt = cut;
    out.srs = mergeMap(a.srs, b.srs, cut);
    out.belajar = mergeMap(a.belajar, b.belajar, cut);
    // "components already opened" only grows, so keep both devices' entries
    for (const id of Object.keys(out.belajar)) {
      const keys = [a, b].flatMap((x) => (x.belajar[id] && x.belajar[id].t >= cut ? Object.keys(x.belajar[id].lihat || {}) : []));
      if (keys.length) out.belajar[id] = { ...out.belajar[id], lihat: Object.fromEntries([...new Set(keys)].sort().map((k) => [k, 1])) };
    }
    out.tinjau = mergeMap(a.tinjau, b.tinjau, cut);
    out.sync = mergeMap(a.sync, b.sync, 0); // write counters survive a reset, so the daily budget holds
    const seen = new Map();
    for (const e of [...a.riwayat, ...b.riwayat]) if (e.t >= cut) seen.set(e.id, newer(seen.get(e.id), e));
    out.riwayat = [...seen.values()].sort((x, y) => y.t - x.t || (x.id < y.id ? -1 : 1)).slice(0, 100);
    for (const k of new Set([...Object.keys(a.baru), ...Object.keys(b.baru)])) out.baru[k] = Math.max(a.baru[k] || 0, b.baru[k] || 0);
    const win = a.setT !== b.setT ? (a.setT > b.setT ? a : b) : (JSON.stringify(a.set) >= JSON.stringify(b.set) ? a : b);
    out.set = { ...win.set };
    out.setT = win.setT;
    return out;
  }

  // ---------- private sync write budget ----------
  // Cloudflare's free KV allows 1,000 writes/day per account (reset 00:00 UTC), shared with other apps.
  // Kompre stays under 100/day across all devices: the gap between writes grows with today's count.
  const SYNC_TIERS = [[30, 20e3], [60, 120e3], [85, 600e3]]; // [writes so far, min gap ms]
  const utcDay = (now) => new Date(now).toISOString().slice(0, 10);
  const syncTotal = (s, day) => Object.values((s && s.sync) || {}).reduce((a, v) => a + (v.d === day ? v.n : 0), 0);
  function bumpSync(s, dev, day, now) {
    const cur = s.sync && s.sync[dev];
    return { ...s, sync: { ...s.sync, [dev]: { d: day, n: (cur && cur.d === day ? cur.n : 0) + 1, t: now } } };
  }
  // reason: "change" (auto), "hide" (tab hidden), "manual" (button). Returns whether to write now, else how long to wait.
  function syncPlan(total, sinceLast, reason) {
    if (reason === "manual") return total < 95 ? { ok: true, wait: 0 } : { ok: false, wait: Infinity };
    if (reason === "hide") return total < 90 && sinceLast >= 60e3 ? { ok: true, wait: 0 } : { ok: false, wait: Infinity };
    const tier = SYNC_TIERS.find(([max]) => total < max);
    if (!tier) return { ok: false, wait: Infinity };
    return sinceLast >= tier[1] ? { ok: true, wait: 0 } : { ok: false, wait: tier[1] - sinceLast };
  }

  function createStore(storage, key) {
    let mem = emptyState(), ok = !!storage;
    try { if (storage) mem = normState(JSON.parse(storage.getItem(key) || "null")); } catch (e) { mem = emptyState(); }
    return {
      get ok() { return ok; },
      load() { return mem; },
      save(s) {
        mem = s;
        if (!storage) return false;
        try { storage.setItem(key, JSON.stringify(s)); ok = true; return true; } catch (e) { ok = false; return false; }
      },
    };
  }

  const dayKey = (now) => {
    const d = new Date(now);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  // ---------- transfer code ----------

  const b64u = (u8) => {
    let s = "";
    for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  const unb64u = (str) => {
    const s = atob(str.replace(/-/g, "+").replace(/_/g, "/"));
    const u8 = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i);
    return u8;
  };
  async function pipe(u8, stream) {
    const out = await new Response(new Blob([u8]).stream().pipeThrough(stream)).arrayBuffer();
    return new Uint8Array(out);
  }

  async function encodeTransfer(s) {
    const u8 = new TextEncoder().encode(JSON.stringify(normState(s)));
    if (typeof CompressionStream === "undefined") return "KL0." + b64u(u8);
    return "KL1." + b64u(await pipe(u8, new CompressionStream("gzip")));
  }

  async function decodeTransfer(str) {
    const m = String(str || "").trim().match(/^KL([01])\.([A-Za-z0-9_-]+)$/);
    if (!m) throw new Error("format");
    try {
      let u8 = unb64u(m[2]);
      if (m[1] === "1") u8 = await pipe(u8, new DecompressionStream("gzip"));
      const x = JSON.parse(new TextDecoder().decode(u8));
      if (!isObj(x) || x.v !== 1) throw new Error("format");
      return normState(x);
    } catch (e) { throw new Error("format"); }
  }

  // ---------- review export ----------

  // Review decisions of unreviewed sections, as written to tinjauan.json.
  function buildTinjauan(cases, tinjau, now) {
    const items = [];
    for (const c of cases) for (const b of c.bagian || []) {
      if (!isTambahanBaru(b)) continue;
      const d = tinjau[`${c.id}/${b.id}`];
      if (d) items.push({ caseId: c.id, bagianId: b.id, status: d.status, catatan: d.catatan || "" });
    }
    return { v: 1, dibuat: new Date(now).toISOString(), items };
  }

  // ---------- dictation ----------

  const DIKTE_ERR = {
    "not-allowed": "Izin mikrofon ditolak. Jawaban tetap bisa diketik.",
    "service-not-allowed": "Dikte tidak diizinkan di browser ini. Jawaban tetap bisa diketik.",
    "no-speech": "Tidak ada suara terdengar.",
    "audio-capture": "Mikrofon tidak ditemukan.",
    network: "Dikte butuh koneksi internet.",
  };

  function createDictation(win, cb) {
    const Ctor = win && (win.SpeechRecognition || win.webkitSpeechRecognition);
    if (typeof Ctor !== "function") return null;
    let rec = null;
    const fail = (msg) => { try { cb.onError && cb.onError(msg); } catch (e) {} };
    return {
      start() {
        try {
          rec = new Ctor();
          rec.lang = "id-ID";
          rec.continuous = true;
          rec.interimResults = false;
          rec.onresult = (e) => {
            let t = "";
            for (let i = e.resultIndex || 0; i < e.results.length; i++) if (e.results[i].isFinal !== false) t += e.results[i][0].transcript;
            if (t.trim()) cb.onText && cb.onText(t.trim());
          };
          rec.onerror = (e) => fail(DIKTE_ERR[e && e.error] || "Dikte gagal. Jawaban tetap bisa diketik.");
          rec.onend = () => { cb.onEnd && cb.onEnd(); };
          rec.start();
        } catch (e) { fail("Dikte gagal dimulai. Jawaban tetap bisa diketik."); try { cb.onEnd && cb.onEnd(); } catch (x) {} }
      },
      stop() { try { rec && rec.stop(); } catch (e) {} },
    };
  }

  return {
    BAKU, DAY, usableCases, gabungTambahan, isTambahanBaru, bagianTampil, searchCases,
    punyaKomponen, cekKomponen, sisaCatatan, dedent, isiTampil, barisSkeleton, kompCardId,
    cardIdFor, cardsFromCases, review, queue, jatuhTempo,
    pickCase, scoreSesi, pickLanjutan, restoreSesi,
    emptyState, normState, mergeState, createStore, dayKey, encodeTransfer, decodeTransfer,
    utcDay, syncTotal, bumpSync, syncPlan,
    buildTinjauan, createDictation,
  };
});
