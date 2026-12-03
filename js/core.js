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
      for (const k of (b.komponen || []).filter((k) => rapi(k.isi))) out.push({ ...base, tipe: "komponen", id: kompCardId(c.id, b.id, k.id), kompId: k.id, poinIds: k.poin || [], front: k.label, back: [k.isi], jenis: "" });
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

  // ---------- patient simulation (Mode Pasien) ----------
  // A patient file (data/pasien/kXX.json) drives an interactive case: questions, exam, tests with
  // turnaround time, treatments that move a status graph, diagnosis, education and disposition.
  // The clock is simulated seconds; every action costs time once per item.

  const BIAYA_PASIEN = { anamnesis: 15, pf: 30, pp: 30, tindakan: 60 };
  const DAFTAR_PASIEN = { anamnesis: "anamnesis", pf: "pf", pp: "pp", tindakan: "tindakan" };

  function mulaiPasien(p, t) {
    const st = (p.status || [])[0];
    return { caseId: p.id, jam: 0, tanya: [], pf: [], pp: {}, tindakan: [], status: st ? st.id : "",
      riwayatStatus: st ? [{ id: st.id, t: 0 }] : [], diagnosis: { kerja: "", dd: [], derajat: "" }, edukasi: [],
      disposisi: { pilih: "", alasan: "" }, mulai: num(t), selesai: false };
  }

  const itemPasien = (p, jenis, id) => (p[DAFTAR_PASIEN[jenis]] || []).find((x) => x.id === id);
  const diberi = (ses, id) => ses.tindakan.some((x) => x.id === id);

  function aksiPasien(ses, p, jenis, id, extra = {}) {
    const it = itemPasien(p, jenis, id);
    if (!it) return ses;
    if (jenis === "anamnesis" || jenis === "pf") {
      const daftar = jenis === "anamnesis" ? ses.tanya : ses.pf;
      if (daftar.includes(id)) return ses;
      ses.jam += BIAYA_PASIEN[jenis];
      daftar.push(id);
    } else if (jenis === "pp") {
      if (ses.pp[id] !== undefined) return ses;
      if (it.tersedia !== false) ses.jam += BIAYA_PASIEN.pp;
      ses.pp[id] = ses.jam;
    } else if (jenis === "tindakan") {
      if (diberi(ses, id)) return ses;
      ses.jam += BIAYA_PASIEN.tindakan;
      const d = Number.isInteger(extra.dosis) ? extra.dosis : -1, sebelum = ses.status;
      const entri = { id, dosis: d, t: ses.jam };
      ses.tindakan.push(entri);
      evaluasiStatus(ses, p);
      // the row shows how the patient responded: the new status when this treatment moved it
      if (ses.status !== sebelum) entri.statusKe = ses.status;
      return ses;
    }
    evaluasiStatus(ses, p);
    return ses;
  }

  function majuJam(ses, p, detik) {
    ses.jam += Math.max(0, num(detik));
    evaluasiStatus(ses, p);
    return ses;
  }

  // A transition fires when all its conditions hold: menit (clock ≥ menit), tanpa (none given), dengan (all given).
  function syaratTransisi(ses, tr) {
    if (tr.menit !== undefined && ses.jam < tr.menit * 60) return false;
    if ((tr.tanpa || []).some((id) => diberi(ses, id))) return false;
    if ((tr.dengan || []).some((id) => !diberi(ses, id))) return false;
    return true;
  }
  function evaluasiStatus(ses, p) {
    const graf = p.status || [];
    for (let i = 0; i < 20; i++) {
      const st = graf.find((x) => x.id === ses.status);
      if (!st || st.akhir) return ses;
      const tr = (st.transisi || []).find((x) => syaratTransisi(ses, x));
      if (!tr) return ses;
      ses.status = tr.ke;
      ses.riwayatStatus.push({ id: tr.ke, t: ses.jam });
    }
    return ses;
  }
  function vitalPasien(ses, p) {
    const st = (p.status || []).find((x) => x.id === ses.status);
    return (st && st.vital) || p.vitalAwal || {};
  }
  const statusPasien = (ses, p) => (p.status || []).find((x) => x.id === ses.status) || null;

  function hasilPP(ses, p, id) {
    const it = itemPasien(p, "pp", id);
    if (!it || ses.pp[id] === undefined) return { status: "belum", sisaDetik: 0 };
    if (it.tersedia === false) return { status: "tidak-tersedia", sisaDetik: 0 };
    const sisa = ses.pp[id] + num(it.waktuMenit) * 60 - ses.jam;
    return sisa > 0 ? { status: "menunggu", sisaDetik: sisa } : { status: "ada", sisaDetik: 0 };
  }

  // Seconds until the nearest pending test result (0 when nothing is waiting): for "wait for the next result"
  function sisaHasilBerikutnya(ses, p) {
    const sisa = Object.keys(ses.pp).map((id) => hasilPP(ses, p, id)).filter((h) => h.status === "menunggu").map((h) => h.sisaDetik);
    return sisa.length ? Math.min(...sisa) : 0;
  }

  const normDiag = (s) => String(s || "").toLocaleLowerCase("id").normalize("NFKD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();
  function cocokDiagnosis(teks, daftar) {
    const t = normDiag(teks);
    return !!t && (daftar || []).some((d) => normDiag(d) === t);
  }

  const persenArea = (kena, total) => ({ kena, total, persen: pct(kena, total) });
  // Diagnosis options are objects {teks, alasan}; plain strings are still accepted
  const teksOpsi = (o) => (typeof o === "string" ? o : (o && o.teks) || "");
  // A correct treatment can carry a timing rule: given only after other treatments (setelah) and/or by a minute (maksMenit)
  function tepatWaktu(ses, x, g) {
    const w = x.waktu;
    if (!w) return true;
    const i = ses.tindakan.indexOf(g);
    if ((w.setelah || []).some((id) => !ses.tindakan.slice(0, i).some((y) => y.id === id))) return false;
    if (w.maksMenit !== undefined && g.t > w.maksMenit * 60) return false;
    return true;
  }
  // Every option the student can pick in a patient file, for the debrief and the validator
  const GRUP_TINDAKAN = { oksigen: "Oksigen & jalan napas", cairan: "Cairan", obat: "Obat", prosedur: "Prosedur", monitoring: "Monitoring", rujukan: "Rujukan/konsultasi" };
  const TIPE_PENGECOH = { segolongan: "Obat segolongan/mirip, bukan pilihan", kontraindikasi: "Kontraindikasi pada pasien ini", berlebihan: "Tidak perlu (berlebihan)",
    usang: "Praktik usang/mitos", waktu: "Waktu salah", lain: "Tidak tepat" };
  const JEBAKAN_DOSIS = { "mg-mcg": "mg vs mcg", "dewasa-anak": "dosis dewasa pada anak", "harian-perkali": "dosis harian vs per kali", rute: "rute salah", frekuensi: "frekuensi salah", dosis: "besar dosis salah" };
  const JENIS_PENGECOH_DIAG = { lookalike: "Mirip, dibedakan satu temuan kunci", derajat: "Klasifikasi/derajat salah", komplikasi: "Komplikasi/penyerta belum terbukti", lain: "Lain" };
  function opsiDiagnosis(p) {
    const d = p.diagnosis || {};
    return [d.kerja, ...(d.dd || []).map(teksOpsi), ...(d.pengecoh || []).map(teksOpsi)].filter(Boolean);
  }
  function skorPasien(ses, p) {
    const area = {}, terlewat = [], tidakPerlu = [], tindakanBuruk = [], pengecoh = [];
    const kunciDari = (daftar, dipakai, jenis) => {
      const k = (daftar || []).filter((x) => x.kunci);
      for (const x of k) if (!dipakai(x.id)) terlewat.push({ jenis, id: x.id });
      return persenArea(k.filter((x) => dipakai(x.id)).length, k.length);
    };
    area.anamnesis = kunciDari(p.anamnesis, (id) => ses.tanya.includes(id), "anamnesis");
    area.pf = kunciDari(p.pf, (id) => ses.pf.includes(id), "pf");
    area.pp = kunciDari(p.pp, (id) => ses.pp[id] !== undefined, "pp");
    for (const x of p.pp || []) if (!x.kunci && ses.pp[x.id] !== undefined) tidakPerlu.push(x.id);
    const benar = (p.tindakan || []).filter((x) => x.nilai === "benar");
    let kena = 0;
    for (const x of benar) {
      const g = ses.tindakan.find((y) => y.id === x.id);
      if (!g) { terlewat.push({ jenis: "tindakan", id: x.id }); continue; }
      const opsi = x.dosisOpsi || [];
      let nilai = 1;
      if (opsi.length && !(opsi[g.dosis] && opsi[g.dosis].benar)) { nilai *= 0.5; tindakanBuruk.push({ id: x.id, masalah: "dosis", dosis: g.dosis }); }
      if (!tepatWaktu(ses, x, g)) { nilai *= 0.5; tindakanBuruk.push({ id: x.id, masalah: "waktu" }); }
      kena += nilai;
    }
    for (const g of ses.tindakan) {
      const x = itemPasien(p, "tindakan", g.id);
      if (x && (x.nilai === "salah" || x.nilai === "berbahaya")) tindakanBuruk.push({ id: x.id, masalah: x.nilai });
    }
    area.tindakan = persenArea(kena, benar.length);
    const d = p.diagnosis || {}, sd = ses.diagnosis;
    const kerjaOk = cocokDiagnosis(sd.kerja, [d.kerja, ...(d.sinonim || [])]);
    const dd = (d.dd || []).map(teksOpsi);
    const ddOk = dd.filter((x) => (sd.dd || []).some((y) => normDiag(y) === normDiag(x))).length;
    const klas = d.klasifikasi, klasOk = !!klas && (klas.opsi || []).some((o) => o.benar && o.teks === sd.derajat);
    // every distractor picked (as working diagnosis or differential) is explained in the debrief
    for (const y of [sd.kerja, ...(sd.dd || [])].filter(Boolean)) {
      const x = (d.pengecoh || []).find((o) => normDiag(teksOpsi(o)) === normDiag(y));
      if (x && !pengecoh.some((z) => z.teks === teksOpsi(x))) pengecoh.push({ teks: teksOpsi(x), jenis: x.jenis || "", alasan: x.alasan || "", sebagai: y === sd.kerja ? "kerja" : "dd" });
    }
    let kerjaSalah = null;
    if (sd.kerja && !kerjaOk) {
      const x = [...(d.dd || []), ...(d.pengecoh || [])].find((o) => normDiag(teksOpsi(o)) === normDiag(sd.kerja));
      kerjaSalah = { teks: sd.kerja, alasan: (x && x.alasan) || "" };
    }
    const ddTerlewat = (d.dd || []).filter((o) => !(sd.dd || []).some((y) => normDiag(y) === normDiag(teksOpsi(o))) && normDiag(sd.kerja) !== normDiag(teksOpsi(o)))
      .map((o) => ({ teks: teksOpsi(o), alasan: o.alasan || "" }));
    const derajatSalah = klas && sd.derajat && !klasOk ? (klas.opsi || []).find((o) => o.teks === sd.derajat) || null : null;
    area.diagnosis = persenArea((kerjaOk ? 1 : 0) + ddOk + (klasOk ? 1 : 0), 1 + dd.length + (klas ? 1 : 0));
    const ek = (p.edukasi || []).filter((x) => x.kunci);
    for (const x of ek) if (!ses.edukasi.includes(x.id)) terlewat.push({ jenis: "edukasi", id: x.id });
    area.edukasi = persenArea(ek.filter((x) => ses.edukasi.includes(x.id)).length, ek.length);
    const edukasiSalah = (p.edukasi || []).filter((x) => !x.kunci && ses.edukasi.includes(x.id)).map((x) => x.id);
    const disp = p.disposisi || {}, alasanOk = (disp.alasanOpsi || []).some((x) => x.benar && x.teks === ses.disposisi.alasan);
    area.disposisi = persenArea((ses.disposisi.pilih === disp.benar ? 1 : 0) + (alasanOk ? 1 : 0), 2);
    const disposisiSalah = {
      pilih: ses.disposisi.pilih && ses.disposisi.pilih !== disp.benar ? { teks: ses.disposisi.pilih, alasan: (disp.penjelasan || {})[ses.disposisi.pilih] || "" } : null,
      alasan: ses.disposisi.alasan && !alasanOk ? (disp.alasanOpsi || []).find((x) => x.teks === ses.disposisi.alasan) || null : null,
    };
    const target = (p.targetWaktu || []).map((x) => {
      const t = x.jenis === "pp" ? ses.pp[x.ref] : (ses.tindakan.find((y) => y.id === x.ref) || {}).t;
      return { id: x.id, label: x.label, ok: t !== undefined && t <= x.menit * 60, menit: t === undefined ? null : Math.round(t / 60) };
    });
    const sum = Object.values(area).reduce((a, x) => [a[0] + x.kena, a[1] + x.total], [0, 0]);
    return { area, total: persenArea(sum[0], sum[1]), kerjaOk, kerjaSalah, ddTerlewat, derajatSalah, terlewat, tidakPerlu, tindakanBuruk, pengecoh, edukasiSalah, disposisiSalah, target };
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
  const DISPOSISI = ["pulang", "kontrol", "rawat", "rujuk"];

  function cekPasien(p, kasus) {
    const errors = [], warnings = [];
    const e = (m) => errors.push(m);
    if (!kasus) return { errors: [`kasus ${p.id} tidak ada di data/cases`], warnings };
    for (const k of ["setting", "identitas", "keluhan", "pembuka"]) if (!String(p[k] || "").trim()) e(`field ${k} kosong`);
    const semua = [...(p.anamnesis || []), ...(p.pf || []), ...(p.pp || []), ...(p.tindakan || []), ...(p.edukasi || [])];
    const ids = semua.map((x) => x.id);
    for (const id of ids.filter((x, i) => ids.indexOf(x) !== i)) e(`id ganda: ${id}`);
    const segAda = new Set();
    for (const b of kasus.bagian || []) for (const k of b.komponen || []) segAda.add(`${b.id}/${k.id}`);
    const terpetakan = new Set();
    for (const x of [...(p.anamnesis || []), ...(p.pf || []), ...(p.pp || [])]) {
      for (const s of x.segmen || []) {
        if (!segAda.has(s)) e(`${x.id}: segmen tak dikenal: ${s}`);
        else if (x.kunci) terpetakan.add(s);
      }
    }
    for (const x of p.edukasi || []) for (const s of x.segmen || []) if (!segAda.has(s)) e(`${x.id}: segmen tak dikenal: ${s}`);
    for (const b of kasus.bagian || []) if (["anamnesis", "pf", "pp"].includes(b.jenis))
      for (const k of b.komponen || []) if (!terpetakan.has(`${b.id}/${k.id}`)) e(`segmen kunci tak terwakili item kunci: ${b.id}/${k.id} (${k.label})`);
    // every row shows a short label (1–3 words) and an action text
    for (const x of [...(p.anamnesis || []), ...(p.pf || []), ...(p.pp || []), ...(p.tindakan || [])]) {
      const kata = String(x.label || "").trim().split(/\s+/).filter(Boolean).length;
      if (kata < 1 || kata > 3) e(`${x.id}: label harus 1–3 kata`);
      if (!String(x.aksi || "").trim()) e(`${x.id}: aksi kosong`);
    }
    for (const x of p.pp || []) if (!String(x.grup || "").trim()) e(`${x.id}: grup penunjang kosong`);
    for (const x of p.anamnesis || []) if (!x.tanya || !x.jawab || !x.grup) e(`${x.id}: anamnesis butuh grup, tanya, jawab`);
    for (const x of p.pf || []) if (!x.nama || !x.temuan || !x.grup) e(`${x.id}: pf butuh grup, nama, temuan`);
    for (const x of p.pp || []) {
      if (!x.tes) e(`${x.id}: pp tanpa nama tes`);
      if (x.tersedia !== false && !(num(x.waktuMenit) > 0)) e(`${x.id}: waktuMenit harus > 0`);
      if (!String(x.hasil || "").trim()) (x.kunci ? e : (m) => warnings.push(m))(`${x.id}: pp ${x.kunci ? "kunci " : ""}tanpa hasil`);
    }
    const teksKasus = normDosis((kasus.bagian || []).map((b) => b.isi).join("\n"));
    const tidSemua = new Set((p.tindakan || []).map((x) => x.id));
    for (const x of p.tindakan || []) {
      if (!["benar", "netral", "salah", "berbahaya"].includes(x.nilai)) e(`${x.id}: nilai tindakan tidak dikenal`);
      if (!String(x.alasan || "").trim()) e(`${x.id}: tindakan tanpa alasan`);
      if (!GRUP_TINDAKAN[x.grup]) e(`${x.id}: grup tindakan harus salah satu dari ${Object.keys(GRUP_TINDAKAN).join("/")}`);
      if (x.nilai !== "benar" && !TIPE_PENGECOH[x.tipe]) e(`${x.id}: pengecoh butuh tipe (${Object.keys(TIPE_PENGECOH).join("/")})`);
      const benar = (x.dosisOpsi || []).filter((o) => o.benar);
      if (x.nilai === "benar" && (x.dosisOpsi || []).length) {
        if (benar.length !== 1) e(`${x.id}: harus tepat satu dosis benar`);
        for (const o of benar) if (!teksKasus.includes(normDosis(o.teks))) e(`${x.id}: dosis benar "${o.teks}" tidak ada di jawaban kasus`);
      } else if (benar.length && x.nilai !== "benar") e(`${x.id}: dosis benar pada tindakan yang tidak benar`);
      for (const o of x.dosisOpsi || []) {
        if (!o.benar && !String(o.alasan || "").trim()) e(`${x.id}: opsi dosis "${o.teks}" tanpa alasan`);
        if (o.jebakan && !JEBAKAN_DOSIS[o.jebakan]) e(`${x.id}: jebakan dosis tidak dikenal: ${o.jebakan}`);
      }
      const ts = (x.dosisOpsi || []).map((o) => o.label || o.teks);
      if (new Set(ts).size !== ts.length) e(`${x.id}: opsi dosis ganda`);
      if (x.waktu) {
        if (x.nilai !== "benar") e(`${x.id}: aturan waktu hanya untuk tindakan benar`);
        for (const id of x.waktu.setelah || []) if (!tidSemua.has(id) || id === x.id) e(`${x.id}: waktu.setelah merujuk tindakan tak dikenal: ${id}`);
        if (!String(x.waktu.alasan || "").trim()) e(`${x.id}: aturan waktu tanpa alasan`);
      }
    }
    const graf = p.status || [];
    if (!graf.length) {
      if (p.akut) e("kasus akut butuh status");
      if (!isObj(p.vitalAwal)) e("kasus tanpa status butuh vitalAwal");
    } else {
      const sid = new Set(graf.map((x) => x.id)), tid = new Set((p.tindakan || []).map((x) => x.id));
      for (const st of graf) {
        if (!isObj(st.vital) || !st.deskripsi) e(`status ${st.id}: butuh vital dan deskripsi`);
        for (const tr of st.transisi || []) {
          if (!sid.has(tr.ke)) e(`status ${st.id}: transisi ke status tak dikenal: ${tr.ke}`);
          for (const id of [...(tr.tanpa || []), ...(tr.dengan || [])]) if (!tid.has(id)) e(`status ${st.id}: tindakan tak dikenal: ${id}`);
          if (tr.menit === undefined && !(tr.tanpa || []).length && !(tr.dengan || []).length) e(`status ${st.id}: transisi tanpa syarat`);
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
    if (!d.kerja) e("diagnosis kerja kosong");
    if (!Array.isArray(d.dd) || !Array.isArray(d.pengecoh) || !Array.isArray(d.sinonim)) e("diagnosis butuh sinonim, dd, pengecoh (daftar)");
    else {
      for (const o of [...d.dd, ...d.pengecoh]) {
        if (!isObj(o) || !String(o.teks || "").trim()) { e("opsi diagnosis harus {teks, alasan}"); continue; }
        if (!String(o.alasan || "").trim()) e(`diagnosis "${o.teks}": tanpa alasan pembeda`);
      }
      for (const o of d.pengecoh) if (isObj(o) && !JENIS_PENGECOH_DIAG[o.jenis]) e(`diagnosis "${o.teks}": jenis pengecoh harus ${Object.keys(JENIS_PENGECOH_DIAG).join("/")}`);
      const semuaD = opsiDiagnosis(p).map(normDiag);
      for (const t of semuaD.filter((x, i) => semuaD.indexOf(x) !== i)) e(`opsi diagnosis ganda: ${t}`);
      for (const o of [...d.dd, ...d.pengecoh]) if (isObj(o) && cocokDiagnosis(o.teks, d.sinonim)) e(`diagnosis "${o.teks}" sama dengan sinonim diagnosis kerja`);
    }
    if (d.klasifikasi) {
      const k = d.klasifikasi;
      if (!String(k.tanya || "").trim()) e("klasifikasi tanpa pertanyaan");
      if ((k.opsi || []).filter((o) => o.benar).length !== 1) e("klasifikasi butuh tepat satu opsi benar");
      if ((k.opsi || []).length < 3) e("klasifikasi butuh minimal 3 opsi");
      for (const o of k.opsi || []) if (!o.benar && !String(o.alasan || "").trim()) e(`klasifikasi "${o.teks}": tanpa alasan`);
    }
    if (!(p.edukasi || []).some((x) => x.kunci)) e("edukasi tanpa poin kunci");
    for (const x of p.edukasi || []) if (!x.kunci && !String(x.alasan || "").trim()) e(`${x.id}: edukasi pengecoh tanpa alasan`);
    const disp = p.disposisi || {};
    if (!DISPOSISI.includes(disp.benar)) e("disposisi benar harus pulang/kontrol/rawat/rujuk");
    if ((disp.alasanOpsi || []).filter((x) => x.benar).length !== 1) e("disposisi butuh tepat satu alasan benar");
    for (const x of disp.alasanOpsi || []) if (!x.benar && !String(x.alasan || "").trim()) e(`disposisi "${x.teks}": pengecoh tanpa alasan`);
    for (const k of DISPOSISI) if (k !== disp.benar && !String((disp.penjelasan || {})[k] || "").trim()) e(`disposisi: penjelasan "${k}" kosong`);
    for (const t of p.targetWaktu || []) {
      const ada = t.jenis === "pp" ? (p.pp || []).some((x) => x.id === t.ref) : (p.tindakan || []).some((x) => x.id === t.ref);
      if (!ada || !(num(t.menit) > 0)) e(`target waktu ${t.id}: rujukan atau menit tidak sah`);
    }
    for (const m of labBertentangan((p.pp || []).map((x) => x.hasil).join("; "))) e(`lab bertentangan: ${m}`);
    return { errors, warnings };
  }

  // Volume and variety of options (owner's distractor rules 2026-12-03). Separate from cekPasien so the structural
  // checks stay testable on small fixtures; the validator runs both on real data.
  const BATAS_PASIEN = { tindakanMin: 15, tindakanMaks: 25, grupMin: 3, diagnosisMin: 10, diagnosisMaks: 15, edukasiPengecohMin: 3, alasanDisposisiMin: 5 };
  function cekJumlahPasien(p) {
    const errors = [], warnings = [], B = BATAS_PASIEN;
    const t = p.tindakan || [];
    if (t.length < B.tindakanMin) errors.push(`tindakan ${t.length} opsi, minimal ${B.tindakanMin}`);
    if (t.length > B.tindakanMaks) warnings.push(`tindakan ${t.length} opsi, target maksimal ${B.tindakanMaks}`);
    const grup = new Set(t.map((x) => x.grup));
    if (grup.size < B.grupMin) errors.push(`tindakan hanya di ${grup.size} kelompok, minimal ${B.grupMin}`);
    if (!t.some((x) => x.nilai === "berbahaya")) {
      if (String(p.tanpaBerbahaya || "").trim()) warnings.push(`tanpa opsi berbahaya: ${p.tanpaBerbahaya}`);
      else errors.push("tidak ada opsi tindakan berbahaya (isi tanpaBerbahaya dengan alasan bila memang tidak relevan)");
    }
    const tipe = new Set(t.filter((x) => x.nilai !== "benar").map((x) => x.tipe));
    if (t.some((x) => x.waktu)) tipe.add("waktu");
    for (const k of ["segolongan", "berlebihan", "usang", "waktu"]) if (!tipe.has(k)) warnings.push(`tidak ada pengecoh tindakan tipe ${k}`);
    if (!t.some((x) => x.nilai === "benar" && (x.dosisOpsi || []).some((o) => !o.benar))) warnings.push("tidak ada jebakan dosis pada obat benar");
    const n = opsiDiagnosis(p).length, d = p.diagnosis || {};
    if (n < B.diagnosisMin) errors.push(`diagnosis ${n} opsi, minimal ${B.diagnosisMin}`);
    if (n > B.diagnosisMaks) warnings.push(`diagnosis ${n} opsi, target maksimal ${B.diagnosisMaks}`);
    for (const k of ["lookalike", "komplikasi"]) if (!(d.pengecoh || []).some((o) => o.jenis === k)) warnings.push(`tidak ada pengecoh diagnosis jenis ${k}`);
    const ep = (p.edukasi || []).filter((x) => !x.kunci).length;
    if (ep < B.edukasiPengecohMin) errors.push(`edukasi pengecoh ${ep}, minimal ${B.edukasiPengecohMin}`);
    const ao = (p.disposisi || {}).alasanOpsi || [];
    if (ao.length < B.alasanDisposisiMin) errors.push(`alasan disposisi ${ao.length} opsi, minimal ${B.alasanDisposisiMin}`);
    for (const k of ["ringan", "berlebihan"]) if (!ao.some((x) => x.jenis === k)) errors.push(`alasan disposisi tanpa opsi yang terlalu ${k === "ringan" ? "ringan" : "berlebihan"} (jenis: ${k})`);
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

  return {
    BAKU, DAY, usableCases, isTambahanBaru, bagianTampil, searchCases,
    punyaKomponen, cekKomponen, labelTerlarang, sisaCatatan, dedent, isiTampil, barisSkeleton, kompCardId,
    cardIdFor, cardsFromCases, review, queue, jatuhTempo,
    pickCase, scoreSesi, pickLanjutan, restoreSesi,
    siapSimulasi, bagianUjian, antreanStase, ambilAntrean, lanjutanBagian, biayaSegmen, fmtJam, fmtBiaya, isiSegmen, tambahWaktu, jamBagian, jamTotal,
    bukaSegmen, cekSegmen, sudahCek, statusSegmen, belumDikerjakan, nilaiSegmen, ringkasVignette,
    emptyState, normState, mergeState, bersihkanProgres, jalankanMigrasi,
    hitungJatuhTempo, BIAYA_PASIEN, mulaiPasien, aksiPasien, majuJam, evaluasiStatus, vitalPasien, statusPasien, hasilPP, sisaHasilBerikutnya, cocokDiagnosis, skorPasien, labBertentangan, cekPasien, cekJumlahPasien, BATAS_PASIEN, GRUP_TINDAKAN, TIPE_PENGECOH, JEBAKAN_DOSIS, JENIS_PENGECOH_DIAG, opsiDiagnosis, teksOpsi, createStore, dayKey, encodeTransfer, decodeTransfer,
    utcDay, syncTotal, bumpSync, syncPlan, progresBerubah,
    createDictation,
  };
});
