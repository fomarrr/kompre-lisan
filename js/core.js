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

  // ---------- cards + SRS ----------

  function cardIdFor(kasus, bagianId, poinId) {
    const b = (kasus.bagian || []).find((x) => x.id === bagianId);
    const p = b && (b.poin || []).find((x) => x.id === poinId);
    return `${kasus.id}/${bagianId}/${p && p.q ? poinId : "_"}`;
  }

  function cardsFromCases(cases) {
    const out = [];
    for (const c of cases) for (const b of c.bagian || []) {
      const base = { caseId: c.id, bagianId: b.id, stase: c.stase, tambahan: isTambahanBaru(b) };
      const rest = [];
      for (const p of b.poin || []) {
        if (p.q) out.push({ ...base, id: `${c.id}/${b.id}/${p.id}`, poinIds: [p.id], front: p.q, back: [p.t], jenis: p.jenis || "" });
        else rest.push(p);
      }
      if (rest.length) out.push({ ...base, id: `${c.id}/${b.id}/_`, poinIds: rest.map((p) => p.id), front: b.tanya || "Sebutkan poinnya.", back: rest.map((p) => p.t), jenis: "" });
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
      (!o.jenis || c.jenis === o.jenis) && (!o.caseId || c.caseId === o.caseId));
    const due = ok.filter((c) => srs[c.id] && num(srs[c.id].due) <= now).sort((a, b) => srs[a.id].due - srs[b.id].due);
    const jatah = Math.max(0, num(o.baruPerHari, 20) - num(o.baruHariIni));
    const baru = ok.filter((c) => !srs[c.id]).slice(0, jatah);
    return [...due, ...baru];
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

  function scoreSesi(kasus, centang, bagianIds) {
    const ids = bagianIds || (kasus.bagian || []).map((b) => b.id);
    const perBagian = [], terlewat = [];
    const sum = { sumber: [0, 0], tambahan: [0, 0] };
    for (const id of ids) {
      const b = (kasus.bagian || []).find((x) => x.id === id);
      if (!b) continue;
      const on = new Set((centang && centang[id]) || []);
      const poin = b.poin || [];
      const kena = poin.filter((p) => on.has(p.id)).length;
      const tambahan = isTambahanBaru(b);
      perBagian.push({ id, jenis: b.jenis, kena, total: poin.length, tambahan });
      const k = tambahan ? "tambahan" : "sumber";
      sum[k][0] += kena; sum[k][1] += poin.length;
      for (const p of poin) if (!on.has(p.id)) terlewat.push(`${id}/${p.id}`);
    }
    const pack = ([kena, total]) => ({ kena, total, persen: pct(kena, total) });
    return { perBagian, sumber: pack(sum.sumber), tambahan: pack(sum.tambahan), terlewat };
  }

  // Follow-up questions: missed dosage points first, then dosage, then missed, then the rest.
  function pickLanjutan(kasus, centang, n, rng, bagianIds) {
    const ids = new Set(bagianIds || (kasus.bagian || []).map((b) => b.id));
    const pool = [];
    for (const b of kasus.bagian || []) {
      if (!ids.has(b.id)) continue;
      const on = new Set((centang && centang[b.id]) || []);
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
    const tahap = ["tanya", "kunci", "lanjutan", "selesai"].includes(s.tahap) ? s.tahap : "tanya";
    const lanjutan = (Array.isArray(s.lanjutan) ? s.lanjutan : []).filter((l) => isObj(l) && byId.has(l.bagianId));
    return { id: String(s.id || ""), caseId: s.caseId, bagianIds, idx, tahap, centang, lanjutan,
      jawab: isObj(s.jawab) ? s.jawab : {}, mulai: num(s.mulai), opsi: isObj(s.opsi) ? s.opsi : {} };
  }

  // ---------- progress state ----------

  const SET_DEFAULT = { baruPerHari: 20, timer: 0, tambahan: null, kartuTambahan: false };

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
    cardIdFor, cardsFromCases, review, queue,
    pickCase, scoreSesi, pickLanjutan, restoreSesi,
    emptyState, normState, mergeState, createStore, dayKey, encodeTransfer, decodeTransfer,
    utcDay, syncTotal, bumpSync, syncPlan,
    buildTinjauan, createDictation,
  };
});
