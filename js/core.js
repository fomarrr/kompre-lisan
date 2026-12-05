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
  // A line that is only a bold heading ("**Hasil**") may be left out; it is never used twice
  // (also a table separator row "|---|---|")
  const judulSaja = (l) => /^\*\*[^*]+\*\*:?$/.test(l) || /^\|?[\s:|-]*-{3,}[\s:|-]*$/.test(l);
  // Every answer line is used exactly once, and each piece lists its lines in answer order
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
    return dipakai.every((x, i) => x || judulSaja(a[i]));
  }

  // Segment labels must be answerable from the question alone: no generic/meta labels, no section names.
  const NAMA_BAGIAN = {
    anamnesis: ["anamnesis"], pf: ["pemeriksaan fisik", "pf"], pp: ["pemeriksaan penunjang", "penunjang", "pp"],
    diagnosis: ["diagnosis", "diagnosis kerja"], holistik: ["diagnosis holistik", "holistik"],
    tatalaksana: ["tata laksana", "tatalaksana"], edukasi: ["edukasi"], pencegahan: ["pencegahan"], skdi: ["skdi"],
    lain: ["pertanyaan lain"],
  };
  const LABEL_GENERIK = /^(hasil|temuan|catatan|data|umum|lainnya|lain-lain|lain lain|lain|tambahan|slide|halaman|bagian|segmen|poin|kondisi|diagnosis|tabel)\b(\s*\d+|\s+(lain|lainnya|pemeriksaan|tulisan tangan)|\s*:.*)?$/;
  function labelTerlarang(label, jenis) {
    const l = String(label || "").trim().toLocaleLowerCase("id").replace(/\s+/g, " ");
    if (!l) return true;
    if (/^(hasil|temuan|catatan|slide)\b/.test(l)) return true;
    if (LABEL_GENERIK.test(l)) return true;
    return Object.values(NAMA_BAGIAN).some((xs) => xs.includes(l)) || (NAMA_BAGIAN[jenis] || []).includes(l);
  }

  // A segment whose key text only repeats its label teaches nothing ("Pola makan" -> "Pola makan")
  const SINGKAT = { ku: "keadaan umum", ttv: "tanda vital", rpd: "riwayat penyakit dahulu", rpk: "riwayat penyakit keluarga" };
  const kataInti = (s) => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").split(" ").filter((w) => w && !/^(dan|atau)$/.test(w)).flatMap((w) => (SINGKAT[w] || w).split(" "));
  function gemaLabel(k) {
    const isi = kataInti(k.isi), label = new Set(kataInti(k.label));
    return isi.length > 0 && isi.every((w) => label.has(w));
  }

  // Blood tests are one segment in the work-up section, and its label must not name a test ("Profil lipid")
  const TES_DARAH = /darah perifer|hematologi|lipid|gula|fungsi (ginjal|hati)|serologi|hemostasis|elektrolit|\bbesi\b|\bLED\b/i;
  const LABEL_DARAH = new RegExp("darah|" + TES_DARAH.source, "i");
  const namaTesDarah = (b) => (b.jenis === "pp" ? (b.komponen || []).map((k) => k.label).filter((l) => TES_DARAH.test(l || "") && !/^alasan/i.test(l)) : []);

  function darahTerpecah(b) {
    const xs = b.jenis === "pp" ? (b.komponen || []).filter((k) => LABEL_DARAH.test(k.label || "")) : [];
    return xs.length > 1 ? xs.map((k) => k.label) : [];
  }

  function cekKomponen(b) {
    const errors = [], warnings = [];
    const ids = new Set(), poin = new Set((b.poin || []).map((p) => p.id)), terkait = new Set();
    let catatan = String(b.catatan || "");
    for (const k of b.komponen || []) {
      if (!k.id || ids.has(k.id)) errors.push(k.id ? `id komponen ganda: ${k.id}` : "komponen tanpa id");
      ids.add(k.id);
      if (!String(k.label || "").trim()) errors.push(`${k.id}: label kosong`);
      else if (labelTerlarang(k.label, b.jenis)) errors.push(`${k.id}: label terlarang (generik, meta, atau nama bagian): ${k.label}`);
      if (k.temuan !== undefined && !(typeof k.temuan === "string" && rapi(k.temuan))) errors.push(`${k.id}: temuan harus teks`);
      // A segment may have no key text when the source only records the result: its label is the key
      if (!rapi(k.isi) && !rapi(k.temuan)) errors.push(`${k.id}: isi komponen kosong`);
      if (!k.temuan && gemaLabel(k)) errors.push(`${k.id}: isi hanya mengulang label, gabungkan dengan segmen terkait: ${k.label}`);
      if (!Array.isArray(k.poin)) errors.push(`${k.id}: poin komponen harus daftar`);
      if (k.waktuMenit !== undefined && !(num(k.waktuMenit) > 0)) errors.push(`${k.id}: waktuMenit harus angka lebih dari 0`);
      for (const p of k.poin || []) {
        if (!poin.has(p)) errors.push(`${k.id}: poin tak dikenal: ${p}`);
        terkait.add(p);
      }
      if (k.catatan !== undefined) {
        if (!k.catatan || !catatan.includes(k.catatan)) errors.push(`${k.id}: catatan komponen bukan bagian dari catatan (atau dipakai dua kali)`);
        else catatan = catatan.replace(k.catatan, "");
      }
    }
    if (b.temuanBagian !== undefined && !(typeof b.temuanBagian === "string" && rapi(b.temuanBagian))) errors.push("temuanBagian harus teks");
    const potongan = [...(b.komponen || []).flatMap((k) => [k.isi, k.temuan]), b.temuanBagian].filter((x) => typeof x === "string");
    if (!isiSama(b.isi, potongan)) errors.push("gabungan isi komponen, temuan, dan temuanBagian tidak sama dengan jawaban (ada yang hilang, dobel, atau berubah)");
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

  // ---------- exam segments ----------
  // In the simulation every component of a section is a segment: opened, answered, checked, then rated.
  // A session keeps, per section id: buka (opened, cost charged), cek, nilai, jawab, kategori, waktu {nyata ms, aksi s}.
  // The follow-up round is a pseudo section "lanjutan" with one segment per question.

  const LANJUTAN = "lanjutan";
  const siapSimulasi = (c) => {
    const bagian = (c && c.bagian) || [];
    return bagian.some(punyaKomponen) && bagian.every((b) => !String(b.isi || "").trim() || punyaKomponen(b));
  };
  // jenis: section kinds chosen in the setup (null = all)
  const bagianUjian = (c, tambahan, jenis) => bagianTampil(c, tambahan).filter((b) => punyaKomponen(b) && (!jenis || jenis.includes(b.jenis)));

  // "Shuffle cases per stase": stases in name order, cases shuffled inside each, every case once.
  function antreanStase(cases, rng) {
    const per = new Map();
    for (const c of cases) per.set(c.stase, [...(per.get(c.stase) || []), c.id]);
    return [...per.keys()].sort((a, b) => a.localeCompare(b, "id")).flatMap((st) => {
      const ids = per.get(st).slice();
      for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
      return ids;
    });
  }
  // Next queued case that is still in the pool; a used-up queue is refilled from the pool.
  function ambilAntrean(antrean, pool, rng) {
    const ada = new Set(pool.map((c) => c.id));
    let q = (antrean || []).slice();
    let i = q.findIndex((id) => ada.has(id));
    if (i < 0) { q = antreanStase(pool, rng); i = q.length ? 0 : -1; }
    if (i < 0) return { id: null, sisa: [] };
    return { id: q[i], sisa: q.slice(i + 1) };
  }
  const lanjutanBagian = (ses) => ({ id: LANJUTAN, jenis: LANJUTAN, komponen: (ses.lanjutan || []).map((l, i) => ({ id: "l" + i, label: l.q, isi: l.a, poin: [] })) });

  const BIAYA = { anamnesis: 15, pf: 30, pp: 60 };
  const biayaSegmen = (b, k) => {
    const menit = num(k && k.waktuMenit) || num(b && b.waktuMenit);
    return menit > 0 ? Math.round(menit * 60) : BIAYA[b && b.jenis] || 30;
  };
  const fmtJam = (detik) => `${String(Math.floor(detik / 60)).padStart(2, "0")}:${String(detik % 60).padStart(2, "0")}`;
  const fmtBiaya = (detik) => (detik < 60 ? `${detik} dtk` : `${(detik / 60).toLocaleString("id-ID", { maximumFractionDigits: 1 })} mnt`);

  const daftar = (ses, key, bid) => ((ses[key] = ses[key] || {})[bid] || []);
  const tandai = (ses, key, bid, kid) => { const a = daftar(ses, key, bid); if (!a.includes(kid)) ses[key][bid] = [...a, kid]; };
  const isiSegmen = (ses, key, bid, kid, teks) => { (ses[key] = ses[key] || {})[bid] = { ...ses[key][bid], [kid]: teks }; };
  const waktuDari = (ses, bid) => { ses.waktu = ses.waktu || {}; return (ses.waktu[bid] = ses.waktu[bid] || { nyata: 0, aksi: 0 }); };
  const tambahWaktu = (ses, bid, ms) => { waktuDari(ses, bid).nyata += Math.max(0, ms); };
  const jamBagian = (ses, bid) => { const w = (ses.waktu || {})[bid]; return w ? Math.round(num(w.nyata) / 1000) + num(w.aksi) : 0; };
  const jamTotal = (ses) => Object.keys(ses.waktu || {}).reduce((a, bid) => a + jamBagian(ses, bid), 0);

  function bukaSegmen(ses, b, kid) {
    if (!daftar(ses, "buka", b.id).includes(kid)) {
      tandai(ses, "buka", b.id, kid);
      waktuDari(ses, b.id).aksi += biayaSegmen(b, b.komponen.find((k) => k.id === kid));
    }
    ses.aktif = kid;
  }
  const cekSegmen = (ses, bid, kid) => tandai(ses, "cek", bid, kid);
  const sudahCek = (ses, bid, kid) => daftar(ses, "cek", bid).includes(kid);
  function statusSegmen(ses, bid, kid) {
    const v = nilaiKomp(ses.nilai, bid, kid);
    if (v) return v;
    const teks = ((ses.jawab || {})[bid] || {})[kid];
    return sudahCek(ses, bid, kid) || String(teks || "").trim() ? "dijawab" : "belum";
  }
  const belumDikerjakan = (ses, b) => b.komponen.map((k) => k.id).filter((id) => !nilaiKomp(ses.nilai, b.id, id));
  // Rating closes the row and highlights the next unrated segment after it, wrapping around
  function nilaiSegmen(ses, b, kid, v) {
    cekSegmen(ses, b.id, kid);
    isiSegmen(ses, "nilai", b.id, kid, v);
    const ids = b.komponen.map((k) => k.id), i = ids.indexOf(kid), sisa = new Set(belumDikerjakan(ses, b));
    ses.aktif = "";
    ses.sorot = [...ids.slice(i + 1), ...ids.slice(0, i)].find((id) => sisa.has(id)) || "";
    return ses.sorot;
  }

  // One-line stand-in for the vignette: who and how old, never the complaint
  function ringkasVignette(v) {
    const s = String(v || "").slice(0, 120);
    const inisial = s.match(/\b(Ny|Tn|An|By)\.\s*([A-Z]{1,2})\b/);
    const sebut = [[/anak laki-laki/i, "Anak laki-laki"], [/anak perempuan/i, "Anak perempuan"], [/laki-laki|\bpria\b|\bTn\./i, "Laki-laki"],
      [/perempuan|wanita|\bNy\./i, "Perempuan"], [/\banak\b/i, "Anak"], [/\bbayi\b/i, "Bayi"]].find(([re]) => re.test(s));
    const siapa = inisial ? `${inisial[1]}. ${inisial[2]}` : sebut ? sebut[1] : "Pasien";
    const u = s.match(/(\d+(?:,\d+)?)\s*(tahun|bulan|hari)/i);
    return u ? `${siapa}, ${u[1]} ${{ tahun: "th", bulan: "bln", hari: "hr" }[u[2].toLowerCase()]}` : siapa;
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
      for (const k of (b.komponen || []).filter((k) => rapi(k.isi) && !gemaLabel(k))) out.push({ ...base, tipe: "komponen", id: kompCardId(c.id, b.id, k.id), kompId: k.id, poinIds: k.poin || [], front: k.label, back: [k.isi], jenis: "" });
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

  // Due cards per case (for the per-case flashcard badge)
  function hitungJatuhTempo(cards, srs, t, tambahan) {
    const out = {};
    for (const c of cards) if ((tambahan || !c.tambahan) && srs[c.id] && num(srs[c.id].due) <= t) out[c.caseId] = (out[c.caseId] || 0) + 1;
    return out;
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
    const lanjutan = (Array.isArray(s.lanjutan) ? s.lanjutan : []).filter((l) => isObj(l) && byId.has(l.bagianId));
    const buka = {}, cek = {}, nilai = {}, jawab = {}, kategori = {}, waktu = {};
    const segmen = new Map(bagianIds.map((id) => [id, new Set((byId.get(id).komponen || []).map((k) => k.id))]));
    segmen.set(LANJUTAN, new Set(lanjutan.map((l, i) => "l" + i)));
    for (const [id, ada] of segmen) {
      for (const [dari, ke] of [[s.buka, buka], [s.cek, cek]]) if (isObj(dari) && Array.isArray(dari[id])) ke[id] = dari[id].filter((k) => ada.has(k));
      for (const [dari, ke, ok] of [[s.nilai, nilai, (v) => v in NILAI], [s.jawab, jawab, (v) => typeof v === "string"], [s.kategori, kategori, (v) => typeof v === "string"]]) {
        if (isObj(dari) && isObj(dari[id])) ke[id] = Object.fromEntries(Object.entries(dari[id]).filter(([k, v]) => ada.has(k) && ok(v)));
      }
      if (isObj(s.waktu) && isObj(s.waktu[id])) waktu[id] = { nyata: num(s.waktu[id].nyata), aksi: num(s.waktu[id].aksi) };
    }
    const tahap = ["tanya", "kunci", "lanjutan", "selesai"].includes(s.tahap) ? s.tahap : "tanya";
    const aktifDi = segmen.get(tahap === LANJUTAN ? LANJUTAN : bagianIds[idx]) || new Set();
    const pilih = (k) => (aktifDi.has(k) ? k : "");
    return { id: String(s.id || ""), caseId: s.caseId, bagianIds, idx, tahap, centang, buka, cek, nilai, jawab, kategori, waktu,
      aktif: pilih(s.aktif), sorot: pilih(s.sorot), lipat: !!s.lipat, lanjutan, mulai: num(s.mulai), opsi: isObj(s.opsi) ? s.opsi : {} };
  }

  // ---------- progress state ----------

  const SET_DEFAULT = { baruPerHari: 20, timer: 0, tambahan: null, kartuTambahan: false, sulit: false, simJenis: null, simAcak: false };

  function emptyState() {
    return { v: 1, srs: {}, belajar: {}, riwayat: [], baru: {}, sync: {}, migrasi: [], set: { ...SET_DEFAULT }, setT: 0, resetAt: 0 };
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
    s.riwayat = (Array.isArray(x.riwayat) ? x.riwayat : []).filter((e) => isObj(e) && e.id && typeof e.t === "number" && e.caseId).slice(0, 100);
    s.baru = pickMap(x.baru, (v) => typeof v === "number");
    s.migrasi = Array.isArray(x.migrasi) ? x.migrasi.filter((m) => typeof m === "string") : [];
    s.sync = pickMap(x.sync, (v) => isObj(v) && typeof v.d === "string" && typeof v.n === "number" && typeof v.t === "number");
    if (isObj(x.set)) for (const k of Object.keys(SET_DEFAULT)) {
      const v = x.set[k];
      if (k === "simJenis") { if (Array.isArray(v)) s.set[k] = v.filter((x) => typeof x === "string"); }
      else if (k === "tambahan" ? v === null || typeof v === "boolean" : typeof v === typeof SET_DEFAULT[k]) s.set[k] = v;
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
    out.migrasi = [...new Set([...a.migrasi, ...b.migrasi])].sort();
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

  // ---------- patient simulation ----------
  // A patient file (data/pasien/kXX.json) drives an interactive case. There is no simulated clock: the UI runs a real
  // timer (seconds since Mulai, stored on every log entry) and the case unfolds by the ORDER of actions. Every catalog
  // action (question, exam, test, treatment, consult, education item) counts as one action; status transitions and
  // order targets are written in actions ("O2 not given within 5 actions → SpO2 falls").

  const diberi = (ses, id) => ses.tindakan.some((x) => x.id === id);

  // A transition fires when all its conditions hold: aksi (at least that many actions done), tanpa (none given), dengan (all given)
  // tr.aksi counts the actions taken since the patient entered the current status
  function syaratTransisi(ses, tr) {
    const r = ses.riwayatStatus || [], masuk = r.length ? num(r[r.length - 1].n) : 0;
    if (tr.aksi !== undefined && num(ses.aksi) - masuk < tr.aksi) return false;
    if ((tr.tanpa || []).some((id) => diberi(ses, id))) return false;
    if ((tr.dengan || []).some((id) => !diberi(ses, id))) return false;
    return true;
  }
  function evaluasiStatus(ses, p, t = 0) {
    const graf = p.status || [];
    for (let i = 0; i < 20; i++) {
      const st = graf.find((x) => x.id === ses.status);
      if (!st || st.akhir) return ses;
      const tr = (st.transisi || []).find((x) => syaratTransisi(ses, x));
      if (!tr) return ses;
      ses.status = tr.ke;
      ses.riwayatStatus.push({ id: tr.ke, t, n: num(ses.aksi) });
    }
    return ses;
  }
  function vitalPasien(ses, p) {
    const st = (p.status || []).find((x) => x.id === ses.status);
    return (st && st.vital) || p.vitalAwal || {};
  }
  const statusPasien = (ses, p) => (p.status || []).find((x) => x.id === ses.status) || null;
  // Vital signs right after action n (PF findings show the vitals of the moment they were examined)
  function vitalSetelah(ses, p, n) {
    const g = p.status || [];
    let sid = g[0] ? g[0].id : "";
    for (const r of ses.riwayatStatus || []) if (r.n === undefined || r.n <= n) sid = r.id;
    const st = g.find((x) => x.id === sid);
    return (st && st.vital) || p.vitalAwal || {};
  }

  const normDiag = (s) => String(s || "").toLocaleLowerCase("id").normalize("NFKD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();

  // A correct treatment can carry an order rule: only after other treatments (setelah) and/or within the first N actions (maksAksi)
  function tepatWaktu(ses, x, g) {
    const w = x.waktu;
    if (!w) return true;
    const i = ses.tindakan.indexOf(g);
    if ((w.setelah || []).some((id) => !ses.tindakan.slice(0, i).some((y) => y.id === id))) return false;
    if (w.maksAksi !== undefined && g.n !== undefined && g.n > w.maksAksi) return false;
    return true;
  }

  // Lab pairs that must agree within one patient
  const angkaLab = (teks, re) => { const m = teks.match(re); return m ? Number(m[1].replace(",", ".")) : null; };
  function labBertentangan(teks) {
    const out = [];
    const gdp = angkaLab(teks, /GDP\s*:?\s*(\d+(?:[.,]\d+)?)/i), a1c = angkaLab(teks, /HbA1c\s*:?\s*(\d+(?:[.,]\d+)?)/i);
    if (gdp !== null && a1c !== null && ((a1c >= 6.5 && gdp < 100) || (a1c < 5.7 && gdp >= 126))) out.push(`GDP ${gdp} tidak sejalan dengan HbA1c ${a1c}`);
    const hb = angkaLab(teks, /(?:^|[^A-Za-z])Hb\s*:?\s*(\d+(?:[.,]\d+)?)/), ht = angkaLab(teks, /(?:^|[^A-Za-z])(?:Ht|Hct|hematokrit)\s*:?\s*(\d+(?:[.,]\d+)?)/i);
    if (hb !== null && ht !== null && (ht / hb < 2.4 || ht / hb > 3.8)) out.push(`Hb ${hb} tidak sejalan dengan Ht ${ht}`);
    return out;
  }
  const normDosis = (s) => String(s || "").toLowerCase().replace(/[–—]/g, "-").replace(/×/g, "x").replace(/\s+/g, "");

  // ---------- catalog search ----------
  // The search tabs (history, exam, stabilisation, tests, drugs/procedures, education) show no list: the student names what
  // they want, like in an oral exam. Results appear from 3 letters, at most 6, tolerant of typos and matching synonyms,
  // abbreviations, lay and English terms (item.sinonim). Every query word must match a word of the item.
  const normCari = (s) => String(s || "").toLocaleLowerCase("id").normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const STOP_CARI = new Set(["dan", "atau", "yang", "di", "ke", "dari", "pada", "untuk", "dengan", "apakah", "ada", "apa", "pasien", "tanya", "tanyakan",
    "periksa", "pemeriksaan", "beri", "berikan", "lakukan", "jelaskan", "cek", "the", "of", "and", "for"]);
  // Edit distance with adjacent transpositions, giving up once it exceeds maks
  function jarakEdit(a, b, maks) {
    if (Math.abs(a.length - b.length) > maks) return maks + 1;
    let p2 = null, p1 = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      let min = i;
      for (let j = 1; j <= b.length; j++) {
        let v = Math.min(p1[j] + 1, cur[j - 1] + 1, p1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        cur[j] = v;
        if (v < min) min = v;
      }
      if (min > maks) return maks + 1;
      p2 = p1; p1 = cur;
    }
    return p1[b.length];
  }
  const batasSalah = (n) => (n >= 8 ? 2 : n >= 4 ? 1 : 0);
  // One query word against one item word: 3 exact, 2.5 prefix, 2 inside a longer word, 1.5 typo (whole word or its prefix)
  function cocokKata(q, t) {
    if (q === t) return 3;
    if (t.startsWith(q)) return 2.5;
    if (q.length >= 4 && t.includes(q)) return 2;
    const m = batasSalah(q.length);
    if (m && (jarakEdit(q, t, m) <= m || (t.length > q.length && jarakEdit(q, t.slice(0, q.length), m) <= m))) return 1.5;
    return 0;
  }
  const MEDAN = typeof WeakMap === "function" ? new WeakMap() : null;
  // Searchable fields of an item with weights: name/label 1, synonyms .95, action/teaching text .8
  function medanCari(it) {
    if (MEDAN && MEDAN.has(it)) return MEDAN.get(it);
    const m = [[it.label || it.nama, 1], ...(it.sinonim || []).map((s) => [s, 0.95]), [it.aksi || it.teks, 0.8]]
      .filter(([s]) => s).map(([s, w]) => { const n = normCari(s); return { n, w, kata: n.split(" ").filter(Boolean) }; });
    if (MEDAN) MEDAN.set(it, m);
    return m;
  }
  function cariKatalog(items, q, maks = 6) {
    const nq = normCari(q);
    if (nq.replace(/ /g, "").length < 3) return [];
    let kata = nq.split(" ").filter((x) => x.length > 1 || /\d/.test(x));
    const inti = kata.filter((x) => !STOP_CARI.has(x));
    if (inti.length) kata = inti;
    if (!kata.length) return [];
    const frasa = kata.join(" "), hasil = [];
    for (const it of items || []) {
      const medan = medanCari(it);
      let skor = 0;
      for (const k of kata) {
        let best = 0;
        for (const f of medan) for (const t of f.kata) { const c = cocokKata(k, t) * f.w; if (c > best) best = c; }
        if (!best) { skor = -1; break; }
        skor += best;
      }
      if (skor < 0) continue;
      const f = medan.find((x) => x.n.includes(frasa));
      if (f) skor += 3 * f.w;
      if (medan.some((x) => x.n === frasa)) skor += 2;
      hasil.push([skor, it]);
    }
    const nama = (x) => String(x.label || x.nama || "").length;
    return hasil.sort((a, b) => b[0] - a[0] || nama(a[1]) - nama(b[1])).slice(0, maks).map((x) => x[1]);
  }

  // ---------- patient simulation, format 2 (universal catalog) ----------
  // Every case offers the same global catalog (data/katalog/*.json): history by system, exam, ~150 tests,
  // stabilisation, drugs with route/dose chips, procedures, consults, ~400 diagnoses, dispositions.
  // A format-2 patient file only overrides catalog ids (abnormal answers/findings/results, key items with their
  // level, correct and harmful treatments, required differentials). Everything else resolves to the catalog's
  // normal value for the patient's age group and sex.

  const JENIS_EDUKASI = ["mitos", "keliru", "berlebihan"];
  const SETTING_KATALOG = ["puskesmas", "poli", "igd"];
  const KELOMPOK_USIA = ["dewasa", "anak", "bayi"];
  const DISPOSISI_KATALOG = ["pulang", "pulang-kontrol", "rawat-inap", "icu", "rujuk", "operasi"];
  const TINGKAT = ["kritis", "rekomendasi"];
  // Debrief categories, in display order; tindakan = drugs and procedures (stabilisation is its own category)
  const KATEGORI_PASIEN = ["anamnesis", "pf", "stabilisasi", "penunjang", "tindakan", "edukasi", "konsul", "dd"];
  // Score: per category (2 × critical + recommended) / (2 × all critical + all recommended) × 100, minus 5 per
  // unnecessary item (at most 20) and 25 per harmful item, floor 0. Overall = mean of the categories with key items,
  // minus 10 for a wrong final diagnosis and 10 for a wrong disposition.
  const PENALTI_PASIEN = { tidakPerlu: 5, maksTidakPerlu: 20, berbahaya: 25, diagnosis: 10, disposisi: 10 };
  // Tests whose results must agree on one patient; when the final or comorbid diagnosis is listed, the core tests are overridden together
  // "sama": the tests measure the same analyte, so overriding one requires overriding all of them
  const KONSISTENSI = {
    glukosa: { inti: ["gds", "gdp", "hba1c"], diagnosis: ["dm2", "dm1", "prediabetes", "dm-gestasional", "kad", "hhs"] },
    hb: { inti: ["dpl", "hb-poct"], sama: true, diagnosis: [] },
  };

  const kelompokUsia = (tahun) => (num(tahun) < 1 ? "bayi" : num(tahun) < 18 ? "anak" : "dewasa");
  function pilihUsia(v, kelompok, jk, fallback = false) {
    const sex = (x) => (isObj(x) ? x[jk] || x.L || x.P || "" : x || "");
    if (!isObj(v)) return String(v || "");
    if ("L" in v || "P" in v) return sex(v);
    let x = sex(v[kelompok]);
    if (!x && fallback) for (const k of KELOMPOK_USIA) if ((x = sex(v[k]))) break;
    return x;
  }
  const usiaPasien = (p) => kelompokUsia(isObj(p.identitas) ? p.identitas.umur : 30);
  const jkPasien = (p) => (isObj(p.identitas) && p.identitas.jk === "P" ? "P" : "L");

  // Map per catalog; tindakan merges stabilisasi, obat and prosedur (ids are unique across them) and remembers the tab
  const IX = typeof WeakMap === "function" ? new WeakMap() : null;
  function indeksKatalog(kat) {
    if (IX && IX.has(kat)) return IX.get(kat);
    const peta = (xs) => new Map((xs || []).map((x) => [x.id, x]));
    const t = kat.tindakan || {};
    const tind = new Map();
    for (const tab of ["stabilisasi", "obat", "prosedur"]) for (const x of t[tab] || []) tind.set(x.id, { ...x, tab });
    const ix = { anamnesis: peta(kat.anamnesis), pf: peta(kat.pf), penunjang: peta(kat.penunjang), tindakan: tind,
      konsul: peta(kat.konsul), diagnosis: peta(kat.diagnosis), disposisi: peta(kat.disposisi), edukasi: peta(kat.edukasi) };
    if (IX) IX.set(kat, ix);
    return ix;
  }
  const ovr = (p, area, id) => (isObj(p[area]) && isObj(p[area][id]) ? p[area][id] : null);
  const isiVital = (s, v) => String(s || "").replace(/\{(td|nadi|napas|suhu|spo2)\}/g, (m, k) => (v && v[k] !== undefined ? String(v[k]).replace(".", ",") : m));

  function jawabAnamnesis(p, kat, id) {
    const o = ovr(p, "anamnesis", id), it = indeksKatalog(kat).anamnesis.get(id);
    if (o && o.jawab) return o.jawab;
    return it ? pilihUsia(it.jawab, usiaPasien(p), jkPasien(p), true) : "";
  }
  function temuanPF(p, kat, id, vital) {
    const o = ovr(p, "pf", id), it = indeksKatalog(kat).pf.get(id);
    const s = o && o.temuan ? o.temuan : it ? pilihUsia(it.temuan, usiaPasien(p), jkPasien(p)) : "";
    return isiVital(s, vital);
  }
  const hasilNormal = (p, kat, id) => { const it = indeksKatalog(kat).penunjang.get(id); return it ? pilihUsia(it.normal, usiaPasien(p), jkPasien(p)) : ""; };
  function teksHasil(p, kat, id) {
    const o = ovr(p, "penunjang", id);
    return o && o.hasil ? o.hasil : hasilNormal(p, kat, id);
  }
  // Availability: the catalog sets it per setting; a case may mark a test unavailable here (it has to be referred out)
  const tersediaDi = (p, it) => !it || ((ovr(p, "penunjang", it.id) || {}).tersedia !== false && (!isObj(it.tersedia) || it.tersedia[p.setting] !== false));
  const tersediaPenunjang = (p, kat, id) => tersediaDi(p, indeksKatalog(kat).penunjang.get(id));

  // target: minutes for the optional real-time goal (0 = free); the timer itself lives in the UI (mulai = Date.now() at Mulai)
  function mulaiPasien2(p, t, target = 0) {
    const st = (p.status || [])[0];
    return { caseId: p.id, format: 2, aksi: 0, target: num(target), tanya: [], pf: [], pp: {}, tindakan: [], konsul: [], edukasi: [], dd: [], final: "", klas: [], disposisi: "",
      status: st ? st.id : "", riwayatStatus: st ? [{ id: st.id, t: 0, n: 0 }] : [], log: [], mulai: num(t), selesai: false };
  }
  // A stored session belongs to this patient only when the case id and the format match (clock-based sessions are dropped)
  const sesiCocok = (ses, p) => isObj(ses) && ses.caseId === p.id && ses.format === 2 && typeof ses.aksi === "number" && Array.isArray(ses.log) && Array.isArray(ses.tindakan);

  // Prerequisites: an IV drug or fluid needs venous/intraosseous access first, an NGT drug needs an NGT,
  // a second line needs a first. Returns the nurse's reply ("" = allowed).
  const AKSES_IV = ["iv-perifer", "iv-kedua", "iv-io", "iv-cvc"];
  const ruteEfektif = (it, rute) => String(rute || (it && (it.rute || []).length === 1 ? it.rute[0] : ""));
  function prasyaratTindakan(ses, kat, id, rute) {
    const it = indeksKatalog(kat).tindakan.get(id), r = ruteEfektif(it, rute);
    const ada = (ids) => ses.tindakan.some((x) => ids.includes(x.id));
    if (id === "iv-kedua" && !ada(["iv-perifer", "iv-cvc"])) return "IV line pertama belum terpasang, Dok.";
    if (r === "IV" && !ada(AKSES_IV)) return "IV line belum terpasang, Dok. Pasang akses IV atau intraoseus dulu.";
    if (r === "NGT" && !ada(["kt-ngt"])) return "NGT belum terpasang, Dok.";
    return "";
  }
  // The classification questions name the disease, so they stay hidden until the player locks the
  // diagnosis; locking freezes the differential and the final diagnosis. Sessions stored before the
  // lock existed count as locked once a classification was answered.
  const diagnosisTerkunci = (ses) => ses.finalKunci === true || (!!ses.final && (ses.klas || []).some(Boolean));
  // Required before finishing: final diagnosis, every classification question, disposition
  function kurangSelesai(ses, p) {
    const d = p.diagnosis || {}, kurang = [], klas = d.klasifikasi || [];
    if (!ses.final) kurang.push("Diagnosis final");
    if (klas.length && !diagnosisTerkunci(ses)) kurang.push("Klasifikasi (setelah diagnosis dikunci)");
    else klas.forEach((q, i) => { if (!(ses.klas || [])[i]) kurang.push(q.tanya); });
    if (!ses.disposisi) kurang.push("Disposisi");
    return kurang;
  }

  // extra.t: seconds on the real timer when the action was taken (for the log only)
  function aksiKatalog(ses, p, kat, jenis, id, extra = {}) {
    const ix = indeksKatalog(kat), t = Math.max(0, Math.round(num(extra.t)));
    const hitung = () => (ses.aksi = num(ses.aksi) + 1);
    const catat = (info, n) => ses.log.push({ t, ...(n ? { n } : {}), jenis, id, ...(info ? { info } : {}) });
    if (jenis === "anamnesis" || jenis === "pf") {
      const daftar = jenis === "anamnesis" ? ses.tanya : ses.pf;
      if (!ix[jenis].has(id) || daftar.includes(id)) return ses;
      daftar.push(id);
      catat("", hitung());
    } else if (jenis === "penunjang") {
      const it = ix.penunjang.get(id);
      if (!it || ses.pp[id] !== undefined) return ses;
      ses.pp[id] = hitung();
      catat(tersediaDi(p, it) ? "" : "tidak tersedia", ses.aksi);
    } else if (jenis === "tindakan") {
      if (!ix.tindakan.has(id) || diberi(ses, id)) return ses;
      const tolak = prasyaratTindakan(ses, kat, id, extra.rute);
      if (tolak) {
        ses.log.push({ t, jenis: "tolak", id, info: tolak, ...(extra.rute ? { rute: String(extra.rute) } : {}) });
        return ses;
      }
      const sebelum = ses.status;
      const entri = { id, dosis: String(extra.dosis || ""), rute: String(extra.rute || ""), t, n: hitung() };
      ses.tindakan.push(entri);
      catat([entri.rute, entri.dosis].filter(Boolean).join(" · "), entri.n);
      evaluasiStatus(ses, p, t);
      if (ses.status !== sebelum) entri.statusKe = ses.status;
      return ses;
    } else if (jenis === "konsul") {
      if (!ix.konsul.has(id) || ses.konsul.some((x) => x.id === id)) return ses;
      ses.konsul.push({ id, cito: !!extra.cito, t, n: hitung() });
      catat(extra.cito ? "cito" : "elektif", ses.aksi);
    } else if (jenis === "edukasi") {
      if (!Array.isArray(ses.edukasi)) ses.edukasi = [];
      if (!ix.edukasi.has(id) || ses.edukasi.includes(id)) return ses;
      ses.edukasi.push(id);
      catat("", hitung());
    } else if (jenis === "dd") {
      if (!ix.diagnosis.has(id) || diagnosisTerkunci(ses)) return ses;
      const i = ses.dd.indexOf(id);
      if (i < 0) ses.dd.push(id);
      else { ses.dd.splice(i, 1); if (ses.final === id) ses.final = ""; }
      catat(i < 0 ? "tambah" : "hapus");
      return ses;
    } else if (jenis === "final") {
      if (!ses.dd.includes(id) || diagnosisTerkunci(ses)) return ses;
      ses.final = id;
      catat();
      return ses;
    } else if (jenis === "kunci") {
      if (!ses.final || diagnosisTerkunci(ses) || !((p.diagnosis || {}).klasifikasi || []).length) return ses;
      ses.finalKunci = true;
      ses.log.push({ t, jenis, id: ses.final });
      return ses;
    } else if (jenis === "klas") {
      if (!diagnosisTerkunci(ses)) return ses;
      const i = Number.isInteger(extra.i) ? extra.i : 0;
      ses.klas[i] = String(extra.teks || "");
      ses.log.push({ t, jenis, id: String(i), info: ses.klas[i] });
      return ses;
    } else if (jenis === "disposisi") {
      if (!ix.disposisi.has(id)) return ses;
      ses.disposisi = id;
      catat();
      return ses;
    } else return ses;
    evaluasiStatus(ses, p, t);
    return ses;
  }
  // A test's result is given as soon as it is ordered, like an examiner answering on request
  function hasilPenunjang2(ses, p, kat, id) {
    const it = indeksKatalog(kat).penunjang.get(id);
    if (!it || ses.pp[id] === undefined) return { status: "belum" };
    return { status: tersediaDi(p, it) ? "ada" : "tidak-tersedia" };
  }
  // Position (1-based) of an id among the tests ordered or the treatments given, by order of action
  function urutanKe(ses, jenis, id) {
    const ids = jenis === "penunjang" ? Object.keys(ses.pp).sort((a, b) => ses.pp[a] - ses.pp[b]) : ses.tindakan.map((x) => x.id);
    const i = ids.indexOf(id);
    return i < 0 ? null : i + 1;
  }

  const bulat1 = (x) => Math.round(x * 10) / 10;
  // Category score from credits: kritis/rekomendasi = [credit earned, item count]; tidakPerlu/berbahaya = counts
  function rumusSkorKategori(kritis, rekomendasi, tidakPerlu = 0, berbahaya = 0) {
    const bobot = 2 * kritis[1] + rekomendasi[1];
    if (!bobot) return null;
    const pen = Math.min(PENALTI_PASIEN.maksTidakPerlu, PENALTI_PASIEN.tidakPerlu * tidakPerlu) + PENALTI_PASIEN.berbahaya * berbahaya;
    return Math.max(0, bulat1(((2 * kritis[0] + rekomendasi[0]) / bobot) * 100 - pen));
  }
  // Overall: mean of the category scores, minus loose penalties (from categories without key items), a wrong final and disposition
  function rumusSkorTotal(persen, penaltiLepas, finalOk, disposisiOk) {
    const xs = persen.filter((x) => typeof x === "number");
    const rerata = xs.length ? xs.reduce((a, x) => a + x, 0) / xs.length : 0;
    const v = rerata - penaltiLepas - (finalOk ? 0 : PENALTI_PASIEN.diagnosis) - (disposisiOk ? 0 : PENALTI_PASIEN.disposisi);
    return Math.min(100, Math.max(0, bulat1(v)));
  }

  // Running score shown during the session: how complete the work-up is, rising with every useful
  // question, exam, test and action. The differential, final diagnosis and disposition are left out
  // (and not penalised while open), otherwise the number would confirm a guess.
  function skorProses(ses, p, kat) {
    const s = skorKatalog(ses, p, kat);
    return rumusSkorTotal(Object.entries(s.kategori).filter(([k]) => k !== "dd").map(([, c]) => c.persen), s.penaltiLepas, true, true);
  }

  // konsul urgency from the case override: "cito" / "elektif"; absent = urgency not graded
  const citoKonsul = (o) => (o.urgensi ? o.urgensi === "cito" : undefined);
  function skorKatalog(ses, p, kat) {
    const ix = indeksKatalog(kat);
    const nama = (peta, id) => { const x = ix[peta].get(id); return x ? (peta === "edukasi" ? x.teks : peta === "anamnesis" || peta === "pf" ? x.aksi || x.label : x.label || x.nama) || id : id; };
    const kat2 = Object.fromEntries(KATEGORI_PASIEN.map((k) => [k, { items: [], tidakPerlu: [], berbahaya: [] }]));
    const katTindakan = (id) => ((ix.tindakan.get(id) || {}).tab === "stabilisasi" ? "stabilisasi" : "tindakan");
    const item = (k, jenis, id, o, kredit, extra = {}) => kat2[k].items.push({ id, jenis, nama: nama(jenis === "dd" ? "diagnosis" : jenis, id),
      tingkat: o.tingkat === "kritis" ? "kritis" : "rekomendasi", kredit, alasan: o.alasan || "", segmen: o.segmen || [], ...(o.detail ? { detail: o.detail } : {}), ...extra });
    const lepas = (k, jenis, id, o, bahaya, extra = {}) => kat2[k][bahaya ? "berbahaya" : "tidakPerlu"].push({ id, jenis, nama: nama(jenis === "dd" ? "diagnosis" : jenis, id), alasan: (o && o.alasan) || "", ...extra });
    // history, exam, tests, education: a key item counts when it was asked/done
    const dipakai = { anamnesis: (id) => ses.tanya.includes(id), pf: (id) => ses.pf.includes(id), penunjang: (id) => ses.pp[id] !== undefined, edukasi: (id) => (ses.edukasi || []).includes(id) };
    for (const a of ["anamnesis", "pf", "penunjang", "edukasi"])
      for (const [id, o] of Object.entries(p[a] || {})) if (o.kunci) item(a, a, id, o, dipakai[a](id) ? 1 : 0);
    for (const id of Object.keys(ses.pp)) if (!ovr(p, "penunjang", id)) lepas("penunjang", "penunjang", id, null, false);
    for (const id of ses.edukasi || []) {
      const o = ovr(p, "edukasi", id), it = ix.edukasi.get(id) || {};
      if (o && o.kunci) continue;
      const nilai = o && o.nilai ? o.nilai : it.jenis ? "salah" : "netral";
      if (nilai !== "netral") lepas("edukasi", "edukasi", id, { alasan: (o && o.alasan) || it.alasan || "" }, nilai === "berbahaya");
    }
    // treatments: a correct one earns full credit, half for a wrong dose/route or order
    for (const [id, o] of Object.entries(p.tindakan || {})) {
      if (o.nilai !== "benar") continue;
      const g = ses.tindakan.find((y) => y.id === id), masalah = [];
      let kredit = 0;
      if (g) {
        kredit = 1;
        const dosisOk = !o.dosis || [o.dosis, ...(o.dosisDiterima || [])].some((d) => normDosis(d) === normDosis(g.dosis));
        if (!dosisOk) masalah.push({ jenis: "dosis", dipilih: g.dosis, benar: o.dosis });
        else if (o.rute && g.rute !== o.rute) masalah.push({ jenis: "rute", dipilih: g.rute, benar: o.rute });
        if (!tepatWaktu(ses, o, g)) masalah.push({ jenis: "waktu", alasan: (o.waktu && o.waktu.alasan) || "" });
        if (masalah.length) kredit = 0.5;
      }
      item(katTindakan(id), "tindakan", id, o, kredit, { masalah, ...(g ? { dosis: g.dosis, rute: g.rute } : {}) });
    }
    // access placed for a later IV drug or fluid was needed, so it is never unnecessary
    const pakaiIV = ses.tindakan.some((g) => ruteEfektif(indeksKatalog(kat).tindakan.get(g.id), g.rute) === "IV");
    const pakaiNGT = ses.tindakan.some((g) => ruteEfektif(indeksKatalog(kat).tindakan.get(g.id), g.rute) === "NGT");
    for (const g of ses.tindakan) {
      const o = ovr(p, "tindakan", g.id);
      if (!o && ((pakaiIV && AKSES_IV.includes(g.id)) || (pakaiNGT && g.id === "kt-ngt"))) continue;
      if (!o || o.nilai === "salah") lepas(katTindakan(g.id), "tindakan", g.id, o, false, { ...(o ? { salah: true } : {}) });
      else if (o.nilai === "berbahaya") lepas(katTindakan(g.id), "tindakan", g.id, o, true);
    }
    // consults: half credit for the wrong urgency
    for (const [id, o] of Object.entries(p.konsul || {})) {
      if (o.nilai !== "benar") continue;
      const g = ses.konsul.find((y) => y.id === id), cito = citoKonsul(o), ok = !!g && (cito === undefined || g.cito === cito);
      item("konsul", "konsul", id, o, g ? (ok ? 1 : 0.5) : 0, { urgensi: cito === undefined ? "" : cito ? "cito" : "elektif", ...(g ? { diminta: g.cito ? "cito" : "elektif" } : {}),
        masalah: g && !ok ? [{ jenis: "urgensi", dipilih: g.cito ? "cito" : "elektif", benar: cito ? "cito" : "elektif" }] : [] });
    }
    for (const g of ses.konsul) {
      const o = ovr(p, "konsul", g.id);
      if (!o || o.nilai === "salah") lepas("konsul", "konsul", g.id, o, false, { ...(o ? { salah: true } : {}) });
      else if (o.nilai === "berbahaya") lepas("konsul", "konsul", g.id, o, true);
    }
    // differential: every required DD and comorbidity; a distractor chosen is unnecessary (its reason tells them apart)
    const d = p.diagnosis || {}, punya = (id) => ses.dd.includes(id) || ses.final === id;
    for (const o of [...(d.dd || []), ...(d.penyerta || [])]) item("dd", "dd", o.id, o, punya(o.id) ? 1 : 0, (d.penyerta || []).includes(o) ? { penyerta: true } : {});
    for (const id of ses.dd) if (isObj(d.pengecoh) && d.pengecoh[id]) lepas("dd", "dd", id, { alasan: d.pengecoh[id] }, false, { sebagai: ses.final === id ? "final" : "dd" });
    const finalOk = !!ses.final && ses.final === d.final;
    const klas = (d.klasifikasi || []).map((q, i) => {
      const pilih = ses.klas[i] || "", o = (q.opsi || []).find((x) => x.teks === pilih);
      return { tanya: q.tanya, pilih, benar: ((q.opsi || []).find((x) => x.benar) || {}).teks || "", ok: !!(o && o.benar), alasan: (o && !o.benar && o.alasan) || "" };
    });
    const disp = p.disposisi || {}, disposisiOk = !!ses.disposisi && ses.disposisi === disp.benar;
    // order targets ("ECG within the first 3 tests") are shown on their item
    const target = (p.targetUrutan || []).map((x) => { const ke = urutanKe(ses, x.jenis, x.ref); return { id: x.id, label: x.label || "", jenis: x.jenis, ref: x.ref, dalam: x.dalam, ok: ke !== null && ke <= x.dalam, ke }; });
    let penaltiLepas = 0;
    const kategori = {};
    for (const k of KATEGORI_PASIEN) {
      const c = kat2[k];
      if (!c.items.length && !c.tidakPerlu.length && !c.berbahaya.length) continue;
      const krit = c.items.filter((x) => x.tingkat === "kritis"), rek = c.items.filter((x) => x.tingkat !== "kritis");
      const jumlah = (xs) => xs.reduce((a, x) => a + x.kredit, 0);
      c.kritis = { kena: jumlah(krit), total: krit.length };
      c.rekomendasi = { kena: jumlah(rek), total: rek.length };
      c.persen = rumusSkorKategori([c.kritis.kena, c.kritis.total], [c.rekomendasi.kena, c.rekomendasi.total], c.tidakPerlu.length, c.berbahaya.length);
      if (c.persen === null) penaltiLepas += Math.min(PENALTI_PASIEN.maksTidakPerlu, PENALTI_PASIEN.tidakPerlu * c.tidakPerlu.length) + PENALTI_PASIEN.berbahaya * c.berbahaya.length;
      kategori[k] = c;
    }
    const persen = rumusSkorTotal(Object.values(kategori).map((c) => c.persen), penaltiLepas, finalOk, disposisiOk);
    return { kategori, persen, penaltiLepas, finalOk, final: ses.final, finalBenar: d.final, klas,
      disposisiOk, disposisi: ses.disposisi, disposisiBenar: disp.benar, disposisiAlasan: ses.disposisi && !disposisiOk ? (disp.penjelasan || {})[ses.disposisi] || "" : "", target };
  }

  // Automatic summary without AI: categories ≥ 80% are "good"; at most 3 priorities to fix, in this order:
  // harmful actions, missed critical items, missed required differentials, categories < 50%. One sentence each.
  const NAMA_KATEGORI = { anamnesis: "Anamnesis", pf: "PF", stabilisasi: "Stabilisasi", penunjang: "Penunjang", tindakan: "Tindakan & Obat", edukasi: "Edukasi", konsul: "Konsul", dd: "Differential" };
  const kalimat = (s) => { const x = String(s || "").trim(); return x && !/[.!?]$/.test(x) ? x + "." : x; };
  function ringkasPasien(sk) {
    const ks = KATEGORI_PASIEN.filter((k) => sk.kategori[k]);
    const baik = ks.filter((k) => sk.kategori[k].persen !== null && sk.kategori[k].persen >= 80);
    const perbaiki = [], sudah = new Set();
    const tambah = (x) => { const kunci = x.kategori + ":" + x.id; if (!sudah.has(kunci)) { sudah.add(kunci); perbaiki.push(x); } };
    for (const k of ks) for (const x of sk.kategori[k].berbahaya) tambah({ jenis: "berbahaya", kategori: k, id: x.id, teks: kalimat(`${x.nama} berbahaya${x.alasan ? ": " + x.alasan : ""}`) });
    for (const k of ks) for (const x of sk.kategori[k].items) if (x.tingkat === "kritis" && x.kredit === 0)
      tambah({ jenis: "kritis", kategori: k, id: x.id, teks: kalimat(k === "dd" ? `${x.nama} belum masuk differential: ${x.alasan}` : `${x.nama} terlewat: ${x.alasan}`) });
    for (const x of (sk.kategori.dd || { items: [] }).items) if (x.kredit === 0)
      tambah({ jenis: "dd", kategori: "dd", id: x.id, teks: kalimat(`${x.nama} belum masuk differential${x.alasan ? ": " + x.alasan : ""}`) });
    for (const k of ks) { const c = sk.kategori[k]; if (c.persen !== null && c.persen < 50) tambah({ jenis: "kategori", kategori: k, id: "", teks: `${NAMA_KATEGORI[k]} baru ${String(c.persen).replace(".", ",")}%; buka detailnya untuk melihat yang terlewat.` }); }
    return { baik, perbaiki: perbaiki.slice(0, 3) };
  }

  // Anti-spoiler: nothing shown before the diagnosis is answered may name it. Terms are the catalog
  // names and synonyms of the case's final diagnosis and comorbidities (whole words) plus hint words
  // picked per case (tools/bocor.json; word prefixes, short ones whole). Words the vignette itself
  // gives are allowed. Classification questions are not checked: the diagnosis lock hides them.
  const rata = (t) => ` ${String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
  function cekBocor(kasus, p, kat, petunjuk = []) {
    const d = p.diagnosis || {}, ix = indeksKatalog(kat).diagnosis, istilah = new Map();
    for (const id of [d.final, ...(d.penyerta || []).map((x) => x.id)]) {
      const it = ix.get(id);
      if (!it) continue;
      const nama = String(it.nama || "");
      for (const t of [nama.replace(/\([^)]*\)/g, " "), ...(nama.match(/\(([^)]*)\)/g) || []), ...(it.sinonim || [])].flatMap((x) => x.split("/"))) {
        const n = rata(t);
        if (n.trim().length >= 3) istilah.set(n.trim(), n);
      }
    }
    for (const t of petunjuk) { const n = rata(t); istilah.set(n.trim(), n.trim().length <= 3 ? n : n.slice(0, -1)); }
    const vignette = rata(kasus.vignetteSimulasi || kasus.vignette);
    const teks = [["keterangan", p.keterangan], ["laporanAwal", (p.laporanAwal || {}).teks], ["keluhan", p.keluhan], ["rps", p.rps], ["pembuka", p.pembuka]];
    for (const b of kasus.bagian || []) {
      if (b.jenis === "diagnosis") break;
      teks.push([`Simulasi ${b.id}: pertanyaan`, b.tanyaSimulasi || b.tanya]);
      for (const k of b.komponen || []) teks.push([`Simulasi ${b.id}/${k.id}`, k.label]);
    }
    const bocor = [];
    for (const [di, isi] of teks) {
      const t = rata(isi);
      for (const [kata, pola] of istilah) if (t.includes(pola) && !vignette.includes(pola)) bocor.push(`${di} membocorkan "${kata}": ${isi}`);
    }
    return bocor;
  }

  // Catalog completeness: unique ids, required fields, a normal value for every age group (and sex where split)
  function cekKatalog(kat) {
    const errors = [], warnings = [];
    const e = (m) => errors.push(m);
    const unik = (nama, xs) => { const ids = (xs || []).map((x) => x.id); for (const id of ids.filter((x, i) => ids.indexOf(x) !== i)) e(`${nama}: id ganda: ${id}`); };
    const tiapUsia = (v, cb) => { for (const k of KELOMPOK_USIA) for (const jk of ["L", "P"]) if (!pilihUsia(v, k, jk).trim()) { cb(k); return; } };
    unik("anamnesis", kat.anamnesis);
    for (const x of kat.anamnesis || []) {
      if (!x.grup || !x.label || !x.aksi) e(`anamnesis ${x.id}: butuh grup, label, aksi`);
      if (!pilihUsia(x.jawab, "dewasa", "L", true).trim()) e(`anamnesis ${x.id}: jawaban default kosong`);
    }
    unik("pf", kat.pf);
    for (const x of kat.pf || []) {
      if (!x.grup || !x.label || !x.aksi) e(`pf ${x.id}: butuh grup, label, aksi`);
      tiapUsia(x.temuan, (k) => e(`pf ${x.id}: temuan normal kosong untuk ${k}`));
    }
    unik("penunjang", kat.penunjang);
    for (const x of kat.penunjang || []) {
      if (!x.grup || !x.label) e(`penunjang ${x.id}: butuh grup dan label`);
      if (!isObj(x.tersedia) || SETTING_KATALOG.some((s) => typeof x.tersedia[s] !== "boolean")) e(`penunjang ${x.id}: tersedia butuh ${SETTING_KATALOG.join("/")}`);
      tiapUsia(x.normal, (k) => e(`${x.id}: hasil normal kosong untuk ${k}`));
      if (/^Lab/.test(x.grup) && !String(x.rujukan || "").trim()) warnings.push(`penunjang ${x.id}: tanpa nilai rujukan`);
      if (x.konsistensi && !KONSISTENSI[x.konsistensi]) e(`penunjang ${x.id}: grup konsistensi tak dikenal: ${x.konsistensi}`);
      for (const k of KELOMPOK_USIA) for (const jk of ["L", "P"]) for (const m of labBertentangan(pilihUsia(x.normal, k, jk))) e(`penunjang ${x.id} (${k} ${jk}): ${m}`);
    }
    for (const [n, g] of Object.entries(KONSISTENSI)) if ((kat.penunjang || []).some((x) => x.konsistensi === n))
      for (const id of g.inti) if (!(kat.penunjang || []).some((x) => x.id === id && x.konsistensi === n)) e(`konsistensi ${n}: ${id} tidak ada di katalog penunjang atau tanpa tanda grup`);
    const t = kat.tindakan || {};
    unik("tindakan", [...(t.stabilisasi || []), ...(t.obat || []), ...(t.prosedur || [])]);
    for (const x of [...(t.stabilisasi || []), ...(t.obat || []), ...(t.prosedur || [])]) {
      if (!x.nama) e(`tindakan ${x.id}: tanpa nama`);
      for (const k of ["dewasa", "anak"]) {
        const ds = (x.dosis && x.dosis[k]) || [];
        if (new Set(ds.map(normDosis)).size !== ds.length) e(`tindakan ${x.id}: chip dosis ${k} ganda`);
      }
    }
    for (const x of t.obat || []) {
      if (!x.golongan) e(`obat ${x.id}: tanpa golongan`);
      if (!(x.rute || []).length) e(`obat ${x.id}: tanpa rute`);
      if (!((x.dosis && x.dosis.dewasa) || []).length) warnings.push(`obat ${x.id}: tanpa dosis dewasa`);
    }
    unik("konsul", kat.konsul);
    unik("diagnosis", kat.diagnosis);
    const nd = (kat.diagnosis || []).map((x) => normDiag(x.nama));
    for (const n of nd.filter((x, i) => nd.indexOf(x) !== i)) e(`diagnosis: nama ganda: ${n}`);
    for (const x of kat.diagnosis || []) if (!x.grup || !x.nama || !Array.isArray(x.sinonim)) e(`diagnosis ${x.id}: butuh grup, nama, sinonim`);
    unik("edukasi", kat.edukasi);
    for (const x of kat.edukasi || []) {
      if (!x.grup || !x.label || !x.teks) e(`edukasi ${x.id}: butuh grup, label, teks`);
      if (x.jenis && !JENIS_EDUKASI.includes(x.jenis)) e(`edukasi ${x.id}: jenis tak dikenal: ${x.jenis}`);
      if (x.jenis && !String(x.alasan || "").trim()) e(`edukasi ${x.id}: pengecoh tanpa alasan`);
    }
    // the search tabs need synonyms (abbreviations, lay and English terms) on every item
    for (const [m, xs] of [["anamnesis", kat.anamnesis], ["pf", kat.pf], ["penunjang", kat.penunjang], ["tindakan", [...(t.stabilisasi || []), ...(t.obat || []), ...(t.prosedur || [])]], ["edukasi", kat.edukasi]])
      for (const x of xs || []) if (!Array.isArray(x.sinonim) || x.sinonim.filter((y) => String(y).trim()).length < 2) e(`${m} ${x.id}: butuh minimal 2 sinonim`);
    const di = (kat.disposisi || []).map((x) => x.id);
    for (const id of DISPOSISI_KATALOG) if (!di.includes(id)) e(`disposisi: ${id} tidak ada`);
    return { errors, warnings };
  }

  // One format-2 patient against the catalog and its case (slides): ids, key coverage, doses, consistency, status graph
  function cekPasien2(p, kat, kasus) {
    const errors = [], warnings = [];
    const e = (m) => errors.push(m), w = (m) => warnings.push(m);
    if (!kasus) return { errors: [`kasus ${p.id} tidak ada di data/cases`], warnings };
    if (p.format !== 2) return { errors: ["format harus 2 (katalog)"], warnings };
    const ix = indeksKatalog(kat);
    if (!SETTING_KATALOG.includes(p.setting)) e(`setting harus ${SETTING_KATALOG.join("/")}`);
    const idn = p.identitas || {};
    if (!String(idn.nama || "").trim() || !(num(idn.umur, -1) >= 0) || !["L", "P"].includes(idn.jk)) e("identitas butuh nama, umur (tahun), jk L/P");
    if (!isObj(p.laporanAwal) || !String(p.laporanAwal.teks || "").trim()) e("laporanAwal.teks kosong");
    for (const k of ["keluhan", "pembuka"]) if (!String(p[k] || "").trim()) e(`field ${k} kosong`);
    for (const a of ["anamnesis", "pf", "penunjang", "tindakan", "konsul", "edukasi"]) {
      if (p[a] !== undefined && !isObj(p[a])) { e(`${a} harus objek {idKatalog: override}`); continue; }
      for (const id of Object.keys(p[a] || {})) if (!ix[a].has(id)) e(`${a}: id tak dikenal di katalog: ${id}`);
    }
    const segAda = new Set(), terpetakan = new Set();
    for (const b of kasus.bagian || []) for (const k of b.komponen || []) segAda.add(`${b.id}/${k.id}`);
    for (const a of ["anamnesis", "pf", "penunjang", "tindakan", "edukasi"]) for (const [id, o] of Object.entries(p[a] || {})) for (const s of o.segmen || []) {
      if (!segAda.has(s)) e(`${id}: segmen tak dikenal: ${s}`);
      else if (o.kunci || o.nilai === "benar") terpetakan.add(s);
    }
    for (const b of kasus.bagian || []) if (["anamnesis", "pf", "pp"].includes(b.jenis))
      for (const k of b.komponen || []) if (!terpetakan.has(`${b.id}/${k.id}`)) e(`segmen kunci tak terwakili item kunci: ${b.id}/${k.id} (${k.label})`);
    for (const [id, o] of Object.entries(p.penunjang || {}))
      if (o.kunci && !String(o.hasil || "").trim() && o.normal !== true) e(`${id}: penunjang kunci tanpa hasil (isi hasil atau normal: true)`);
    // score level: every key item is "kritis" (with a one-sentence reason) or "rekomendasi"; non-key items carry none
    const cekTingkat = (lbl, o, kunci) => {
      if (kunci && !TINGKAT.includes(o.tingkat)) e(`${lbl}: item kunci butuh tingkat kritis/rekomendasi`);
      if (!kunci && o.tingkat !== undefined) e(`${lbl}: tingkat hanya untuk item kunci`);
      if (o.tingkat === "kritis" && !String(o.alasan || "").trim()) e(`${lbl}: item kritis tanpa alasan`);
    };
    for (const a of ["anamnesis", "pf", "penunjang", "edukasi"]) for (const [id, o] of Object.entries(p[a] || {})) cekTingkat(`${a} ${id}`, o, !!o.kunci);
    for (const a of ["tindakan", "konsul"]) for (const [id, o] of Object.entries(p[a] || {})) cekTingkat(`${a} ${id}`, o, o.nilai === "benar");
    for (const a of ["anamnesis", "pf", "penunjang"]) if (!Object.values(p[a] || {}).some((o) => o.kunci && o.tingkat === "kritis")) e(`${a}: minimal 1 item kritis`);
    const teksKasus = normDosis((kasus.bagian || []).map((b) => b.isi).join("\n"));
    const anak = usiaPasien(p) !== "dewasa";
    const tid = new Set(Object.keys(p.tindakan || {}));
    for (const [id, o] of Object.entries(p.tindakan || {})) {
      const it = ix.tindakan.get(id);
      if (!["benar", "netral", "salah", "berbahaya"].includes(o.nilai)) e(`${id}: nilai tindakan harus benar/netral/salah/berbahaya`);
      if (!String(o.alasan || "").trim()) e(`${id}: tindakan tanpa alasan`);
      if (o.dosis) {
        if (o.nilai !== "benar") e(`${id}: dosis benar hanya untuk tindakan benar`);
        const chips = (it && it.dosis && (anak ? it.dosis.anak || [] : it.dosis.dewasa || [])) || [];
        if (it && !chips.some((c) => normDosis(c) === normDosis(o.dosis))) e(`${id}: dosis "${o.dosis}" tidak ada di opsi dosis katalog`);
        if (!teksKasus.includes(normDosis(o.dosis))) {
          // an explicit, reasoned exception turns the "not in the slide" error into a warning
          if (String(o.dosisDiluarSlide || "").trim()) w(`${id}: dosis "${o.dosis}" di luar teks slide (${o.dosisDiluarSlide})`);
          else e(`${id}: dosis "${o.dosis}" tidak ada di jawaban kasus`);
        }
        if (o.dosisDiterima !== undefined) {
          if (!Array.isArray(o.dosisDiterima)) e(`${id}: dosisDiterima harus berupa daftar`);
          else for (const d of o.dosisDiterima) if (it && !chips.some((c) => normDosis(c) === normDosis(d))) e(`${id}: dosis diterima "${d}" tidak ada di opsi dosis katalog`);
        }
      } else if (o.nilai === "benar" && it && it.tab === "obat") w(`${id}: obat benar tanpa dosis benar`);
      if (o.rute && it && !(it.rute || []).includes(o.rute)) e(`${id}: rute "${o.rute}" tidak ada di katalog`);
      if (o.waktu) {
        if (o.nilai !== "benar") e(`${id}: aturan waktu hanya untuk tindakan benar`);
        for (const r of o.waktu.setelah || []) if (!tid.has(r) || r === id) e(`${id}: waktu.setelah merujuk tindakan tak dikenal: ${r}`);
        if (o.waktu.maksMenit !== undefined) e(`${id}: waktu.maksMenit sudah diganti maksAksi (urutan aksi)`);
        if (o.waktu.maksAksi !== undefined && !(Number.isInteger(o.waktu.maksAksi) && o.waktu.maksAksi > 0)) e(`${id}: waktu.maksAksi harus bilangan bulat > 0`);
        if (!String(o.waktu.alasan || "").trim()) e(`${id}: aturan waktu tanpa alasan`);
      }
    }
    if (!Object.values(p.edukasi || {}).some((o) => o.kunci)) e("edukasi tanpa butir kunci");
    for (const [id, o] of Object.entries(p.edukasi || {})) {
      const it = ix.edukasi.get(id);
      if (o.kunci && it && it.jenis) e(`${id}: butir mitos/keliru/berlebihan tidak boleh jadi kunci`);
      if (o.nilai && !["salah", "berbahaya", "berlebihan", "netral"].includes(o.nilai)) e(`${id}: nilai edukasi harus salah/berbahaya/berlebihan/netral`);
      if (o.nilai && o.nilai !== "netral" && !String(o.alasan || "").trim()) e(`${id}: edukasi ${o.nilai} tanpa alasan`);
      if (o.kunci && o.nilai) e(`${id}: edukasi kunci tidak memakai nilai`);
    }
    for (const b of kasus.bagian || []) if (b.jenis === "edukasi")
      for (const k of b.komponen || []) if (!terpetakan.has(`${b.id}/${k.id}`)) w(`segmen edukasi tak terwakili butir kunci: ${b.id}/${k.id} (${k.label})`);
    if (!Object.values(p.tindakan || {}).some((o) => o.nilai === "berbahaya") && !String(p.tanpaBerbahaya || "").trim()) e("tidak ada tindakan berbahaya untuk pasien ini (atau isi tanpaBerbahaya)");
    for (const [id, o] of Object.entries(p.konsul || {})) {
      if (!["benar", "netral", "salah", "berbahaya"].includes(o.nilai)) e(`konsul ${id}: nilai tidak dikenal`);
      if (!String(o.alasan || "").trim()) e(`konsul ${id}: tanpa alasan`);
      if (o.urgensi !== undefined && !["cito", "elektif"].includes(o.urgensi)) e(`konsul ${id}: urgensi harus cito atau elektif`);
      if (o.cito !== undefined) e(`konsul ${id}: field cito sudah diganti urgensi ("cito"/"elektif")`);
    }
    // status graph: transitions only use treatments that exist in the catalog; every state reachable; an end state
    const graf = p.status || [];
    if (!graf.length) {
      if (p.akut) e("kasus akut butuh status");
      if (!isObj(p.vitalAwal)) e("kasus tanpa status butuh vitalAwal");
    } else {
      const sid = new Set(graf.map((x) => x.id));
      for (const st of graf) {
        if (!isObj(st.vital) || !st.deskripsi) e(`status ${st.id}: butuh vital dan deskripsi`);
        for (const tr of st.transisi || []) {
          if (!sid.has(tr.ke)) e(`status ${st.id}: transisi ke status tak dikenal: ${tr.ke}`);
          for (const r of [...(tr.tanpa || []), ...(tr.dengan || [])]) if (!ix.tindakan.has(r)) e(`status ${st.id}: tindakan tak dikenal: ${r}`);
          if (tr.menit !== undefined) e(`status ${st.id}: transisi memakai menit; ganti dengan aksi (urutan aksi)`);
          if (tr.aksi !== undefined && !(Number.isInteger(tr.aksi) && tr.aksi > 0)) e(`status ${st.id}: aksi harus bilangan bulat > 0`);
          if (tr.aksi === undefined && !(tr.tanpa || []).length && !(tr.dengan || []).length) e(`status ${st.id}: transisi tanpa syarat`);
        }
      }
      const capai = new Set([graf[0].id]), antre = [graf[0].id];
      while (antre.length) {
        const cur = antre.shift(), st = graf.find((x) => x.id === cur);
        for (const tr of (st && st.transisi) || []) if (sid.has(tr.ke) && !capai.has(tr.ke)) { capai.add(tr.ke); antre.push(tr.ke); }
      }
      for (const st of graf) if (!capai.has(st.id)) e(`status ${st.id} tidak bisa dicapai`);
      if (!graf.some((x) => x.akhir && capai.has(x.id))) e("graf status tidak punya kondisi akhir yang bisa dicapai");
    }
    const d = p.diagnosis || {};
    if (!ix.diagnosis.has(d.final)) e(`diagnosis final tak dikenal: ${d.final}`);
    for (const o of [...(d.dd || []), ...(d.penyerta || [])]) {
      if (!ix.diagnosis.has(o.id)) e(`diagnosis: id tak dikenal: ${o.id}`);
      if (!String(o.alasan || "").trim()) e(`diagnosis ${o.id}: tanpa alasan`);
      cekTingkat(`diagnosis ${o.id}`, o, true);
    }
    for (const [id, a] of Object.entries(d.pengecoh || {})) {
      if (!ix.diagnosis.has(id)) e(`diagnosis: id tak dikenal: ${id}`);
      if (!String(a || "").trim()) e(`diagnosis ${id}: pengecoh tanpa alasan`);
    }
    const semuaD = [d.final, ...(d.dd || []).map((o) => o.id), ...(d.penyerta || []).map((o) => o.id), ...Object.keys(d.pengecoh || {})].filter(Boolean);
    for (const id of semuaD.filter((x, i) => semuaD.indexOf(x) !== i)) e(`diagnosis ganda: ${id}`);
    for (const k of d.klasifikasi || []) {
      if (!String(k.tanya || "").trim()) e("klasifikasi tanpa pertanyaan");
      if ((k.opsi || []).filter((o) => o.benar).length !== 1) e(`klasifikasi "${k.tanya}": butuh tepat satu opsi benar`);
      if ((k.opsi || []).length < 3) e(`klasifikasi "${k.tanya}": minimal 3 opsi`);
      for (const o of k.opsi || []) if (!o.benar && !String(o.alasan || "").trim()) e(`klasifikasi "${o.teks}": tanpa alasan`);
    }
    const disp = p.disposisi || {};
    if (!DISPOSISI_KATALOG.includes(disp.benar)) e(`disposisi benar harus ${DISPOSISI_KATALOG.join("/")}`);
    for (const k of DISPOSISI_KATALOG) if (k !== disp.benar && !String((disp.penjelasan || {})[k] || "").trim()) e(`disposisi: penjelasan "${k}" kosong`);
    if (p.targetWaktu !== undefined) e("targetWaktu sudah diganti targetUrutan (urutan aksi)");
    for (const t of p.targetUrutan || []) {
      const ada = t.jenis === "penunjang" ? !!(ovr(p, "penunjang", t.ref) || {}).kunci : t.jenis === "tindakan" && (ovr(p, "tindakan", t.ref) || {}).nilai === "benar";
      if (!ada || !(Number.isInteger(t.dalam) && t.dalam > 0)) e(`target urutan ${t.id}: rujukan (penunjang kunci/tindakan benar) atau dalam tidak sah`);
    }
    // consistency: resolved results (override or catalog normal) must agree; DM-type diagnoses override the core glucose tests
    const semuaHasil = [...ix.penunjang.keys()].map((id) => teksHasil(p, kat, id)).join("; ");
    for (const m of labBertentangan(semuaHasil)) e(`lab bertentangan: ${m}`);
    const dxPasien = [d.final, ...(d.penyerta || []).map((o) => o.id)];
    for (const [g, r] of Object.entries(KONSISTENSI)) if (r.diagnosis.some((x) => dxPasien.includes(x)))
      for (const id of r.inti) if (!(ovr(p, "penunjang", id) || {}).hasil) e(`grup ${g}: ${id} wajib di-override (hasil)`);
    for (const [g, r] of Object.entries(KONSISTENSI)) if (r.sama && r.inti.some((id) => (ovr(p, "penunjang", id) || {}).hasil))
      for (const id of r.inti) if (!(ovr(p, "penunjang", id) || {}).hasil) e(`grup ${g}: ${id} wajib di-override bersama ${r.inti.filter((x) => x !== id).join(", ")}`);
    return { errors, warnings };
  }

  // ---------- progress cleanup ----------
  // Drop progress that points at ids no longer in the data: opened components/sections, ratings and
  // weak-segment lists in exam history, and spaced-repetition cards. Scores in history are kept.
  // Idempotent; returns the number of removed entries. Mutates `s`.
  function bersihkanProgres(s, cases) {
    let n = 0;
    const byId = new Map(cases.map((c) => [c.id, c]));
    const kunci = (c) => {
      const out = new Set();
      for (const b of c.bagian || []) { out.add(b.id); for (const k of b.komponen || []) out.add(`${b.id}/${k.id}`); }
      return out;
    };
    const saring = (m, ok) => {
      if (!isObj(m)) return m;
      for (const k of Object.keys(m)) if (!ok(k)) { delete m[k]; n++; }
      return m;
    };
    for (const id of Object.keys(s.belajar || {})) {
      const c = byId.get(id);
      if (!c) { delete s.belajar[id]; n++; continue; }
      const ada = kunci(c);
      saring(s.belajar[id].buka, (k) => ada.has(k));
      saring(s.belajar[id].lihat, (k) => ada.has(k));
    }
    const kartu = new Set(cardsFromCases(cases).map((x) => x.id));
    saring(s.srs, (k) => kartu.has(k));
    for (const e of s.riwayat || []) {
      const c = byId.get(e.caseId);
      if (!c) continue;
      const ada = kunci(c);
      if (isObj(e.nilai)) for (const bid of Object.keys(e.nilai)) {
        if (bid === LANJUTAN) continue;
        if (!ada.has(bid)) { delete e.nilai[bid]; n++; continue; }
        saring(e.nilai[bid], (kid) => ada.has(`${bid}/${kid}`));
      }
      if (e.skor && Array.isArray(e.skor.lemah)) {
        const sisa = e.skor.lemah.filter((x) => ada.has(`${x.bagianId}/${x.kompId}`));
        n += e.skor.lemah.length - sisa.length;
        e.skor.lemah = sisa;
      }
    }
    return n;
  }

  // One-time migrations, recorded in s.migrasi so each runs once per device (and once after a merge).
  const MIGRASI = [
    // 2026-12-03: k01 and k02 segments were re-split, so their component ids now mean different things
    ["2026-12-03-segmen-k01-k02", (s) => {
      const kena = (id) => id === "k01" || id === "k02";
      for (const id of Object.keys(s.belajar)) if (kena(id)) {
        const b = s.belajar[id];
        for (const m of [b.buka, b.lihat]) if (isObj(m)) for (const k of Object.keys(m)) if (k.includes("/")) delete m[k];
      }
      for (const k of Object.keys(s.srs)) if (/^k0[12]\/[^/]+\/k-/.test(k)) delete s.srs[k];
      for (const e of s.riwayat) if (kena(e.caseId)) {
        e.nilai = {};
        if (e.skor && Array.isArray(e.skor.lemah)) e.skor.lemah = [];
      }
    }],
  ];
  function jalankanMigrasi(s) {
    let ada = false;
    for (const [id, f] of MIGRASI) if (!s.migrasi.includes(id)) { f(s); s.migrasi.push(id); ada = true; }
    return ada;
  }

  // ---------- private sync write budget ----------
  // Cloudflare's free KV allows 1,000 writes/day per account (reset 00:00 UTC), shared with other apps.
  // Kompre stays under 100/day across all devices: the gap between writes grows with today's count.
  const SYNC_TIERS = [[30, 20e3], [60, 120e3], [85, 600e3]]; // [writes so far, min gap ms]
  const utcDay = (now) => new Date(now).toISOString().slice(0, 10);
  const syncTotal = (s, day) => Object.values((s && s.sync) || {}).reduce((a, v) => a + (v.d === day ? v.n : 0), 0);
  // True when two states differ in real progress; the per-device write counters (sync) do not count
  const kanonik = (v) => Array.isArray(v) ? "[" + v.map(kanonik).join(",") + "]"
    : v && typeof v === "object" ? "{" + Object.keys(v).sort().map((k) => JSON.stringify(k) + ":" + kanonik(v[k])).join(",") + "}" : JSON.stringify(v);
  function progresBerubah(a, b) {
    const tanpaSync = (x) => { const { sync, ...rest } = normState(x); return rest; };
    return kanonik(tanpaSync(a)) !== kanonik(tanpaSync(b));
  }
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

  // ---------- patient completion tracker ----------
  // Map caseId -> { n: finished sessions, terbaik: best score %, t: last finish }. Only "Selesai" counts, never a
  // session that was started and abandoned. Stored apart from the 50-entry history so the count is not capped.
  function normSelesaiPasien(m) {
    const out = {};
    if (!m || typeof m !== "object") return out;
    for (const [id, v] of Object.entries(m)) {
      const n = Math.floor(Number(v && v.n));
      if (n > 0) out[id] = { n, terbaik: Math.max(0, Number(v.terbaik) || 0), t: Number(v.t) || 0 };
    }
    return out;
  }
  function catatSelesaiPasien(m, caseId, persen, t) {
    const out = normSelesaiPasien(m), cur = out[caseId] || { n: 0, terbaik: 0, t: 0 };
    out[caseId] = { n: cur.n + 1, terbaik: Math.max(cur.terbaik, Number(persen) || 0), t: Math.max(cur.t, Number(t) || 0) };
    return out;
  }
  // First run: rebuild the map from the saved history (every entry there was a finished session)
  function selesaiDariRiwayat(riwayat) {
    let m = {};
    for (const e of Array.isArray(riwayat) ? riwayat : []) {
      if (!e || !e.caseId) continue;
      const p = e.skor && typeof e.skor.persen === "number" ? e.skor.persen : e.skor && e.skor.total ? e.skor.total.persen : 0;
      m = catatSelesaiPasien(m, e.caseId, p, e.t);
    }
    return m;
  }

  return {
    normSelesaiPasien, catatSelesaiPasien, selesaiDariRiwayat,
    BAKU, DAY, usableCases, isTambahanBaru, bagianTampil, searchCases,
    punyaKomponen, cekKomponen, gemaLabel, darahTerpecah, namaTesDarah, labelTerlarang, sisaCatatan, dedent, isiTampil, barisSkeleton, kompCardId,
    cardIdFor, cardsFromCases, review, queue, jatuhTempo,
    pickCase, scoreSesi, pickLanjutan, restoreSesi,
    siapSimulasi, bagianUjian, antreanStase, ambilAntrean, lanjutanBagian, biayaSegmen, fmtJam, fmtBiaya, isiSegmen, tambahWaktu, jamBagian, jamTotal,
    bukaSegmen, cekSegmen, sudahCek, statusSegmen, belumDikerjakan, nilaiSegmen, ringkasVignette,
    emptyState, normState, mergeState, bersihkanProgres, jalankanMigrasi,
    hitungJatuhTempo, vitalPasien, statusPasien, labBertentangan, createStore, dayKey, encodeTransfer, decodeTransfer,
    utcDay, syncTotal, bumpSync, syncPlan, progresBerubah,
    KONSISTENSI, DISPOSISI_KATALOG, KATEGORI_PASIEN, skorProses, diagnosisTerkunci, cekBocor, NAMA_KATEGORI, PENALTI_PASIEN, tersediaPenunjang, kelompokUsia, pilihUsia, indeksKatalog, jawabAnamnesis, temuanPF, hasilNormal, teksHasil,
    mulaiPasien2, sesiCocok, aksiKatalog, prasyaratTindakan, kurangSelesai, hasilPenunjang2, urutanKe, vitalSetelah, skorKatalog, rumusSkorKategori, rumusSkorTotal, ringkasPasien, cariKatalog, normCari, cekKatalog, cekPasien2, normDosis,
    createDictation,
  };
});
