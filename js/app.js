// UI for Kompre Lisan. Pure logic lives in js/core.js (window.KL); this file renders views and talks to the browser.
(function () {
  "use strict";
  const KL = window.KL;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad3 = (n) => String(n).padStart(3, "0");
  const app = $("#app");
  const reduceMotion = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isHttp = /^https?:$/.test(location.protocol);

  // ----- clock (?now=+2d / +3h / +30m shifts time for testing) -----
  const clockOffset = (() => {
    const m = (new URLSearchParams(location.search).get("now") || "").trim().match(/^\+?(\d+)([dhm])$/);
    return m ? Number(m[1]) * { d: 864e5, h: 36e5, m: 6e4 }[m[2]] : 0;
  })();
  const now = () => Date.now() + clockOffset;

  // ----- storage -----
  function safeStorage() {
    try { const k = "__kl"; localStorage.setItem(k, "1"); localStorage.removeItem(k); return localStorage; } catch (e) { return null; }
  }
  const LS = safeStorage();
  const lsGet = (k) => { try { return LS ? LS.getItem(k) : null; } catch (e) { return null; } };
  const lsSet = (k, v) => { try { if (LS) { if (v == null) LS.removeItem(k); else LS.setItem(k, v); } } catch (e) {} };
  const store = KL.createStore(LS, "kompre_v1");
  let S = store.load();
  function save() {
    store.save(S);
    psyncNote();
    const w = $("#storeWarn");
    if (w) w.hidden = store.ok;
  }

  // One-time migrations plus removal of progress whose ids no longer exist in the data
  function rapikan(st) {
    const a = KL.jalankanMigrasi(st), n = KL.bersihkanProgres(st, CASES);
    return a || n > 0;
  }

  // ----- data -----
  let CASES = [], BYID = new Map(), CARDS = [];
  const SLIDES = true; // original slides are published in slides/
  // AI additions are shown by default; Settings can hide them everywhere
  const tambahanOn = () => S.set.tambahan !== false;
  const JENIS = { anamnesis: "Anamnesis", pf: "Pemeriksaan fisik", pp: "Pemeriksaan penunjang", diagnosis: "Diagnosis", holistik: "Diagnosis holistik",
    tatalaksana: "Tata laksana", edukasi: "Edukasi", pencegahan: "Pencegahan", skdi: "SKDI", lain: "Pertanyaan lain" };
  const JENIS_POIN = { dosis: "Dosis", kriteria: "Kriteria", algoritma: "Algoritma" };

  function loadScript(src) {
    return new Promise((res) => {
      const s = document.createElement("script");
      s.src = src; s.async = false;
      s.onload = () => res(true);
      s.onerror = () => { console.warn("Kasus gagal dimuat:", src); res(false); };
      document.head.appendChild(s);
    });
  }
  async function loadCases() {
    window.KASUS = [];
    const ids = Array.isArray(window.CASE_FILES) ? window.CASE_FILES : [];
    await Promise.all(ids.map((id) => loadScript(`data/cases/${encodeURIComponent(id)}.js?v=${APP_VERSION}`)));
    const cases = KL.usableCases(window.KASUS);
    CASES = cases;
    BYID = new Map(cases.map((c) => [c.id, c]));
    CARDS = KL.cardsFromCases(cases);
  }


  // ----- small helpers -----
  const ICON = {
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM20 17v4H6.5A2.5 2.5 0 0 1 4 18.5"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/></svg>',
    cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    slides: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  };
  const short = (t, n = 48) => (t && t.length > n ? t.slice(0, n - 1) + "…" : t || "");
  const dupJenis = (k, b) => b.jenis === "lain" || k.bagian.filter((x) => x.jenis === b.jenis).length > 1;
  const badgeTambahan = (b) => (b.tambahan ? `<span class="chip chip-amber">${b.ditinjau ? "Tambahan, bukan dari sumber" : "Tambahan AI, belum diverifikasi"}</span>` : "");
  const fmtTgl = (t) => new Date(t).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const fmtDur = (ms) => { const m = Math.round(ms / 60000); return m < 1 ? "< 1 menit" : m + " menit"; };
  // Theme tokens so score text keeps AA contrast in light and dark
  const scoreColor = (p) => (p >= 80 ? "rgb(var(--g-600))" : p >= 60 ? "rgb(var(--a-600))" : p >= 40 ? "rgb(var(--y-700))" : "rgb(var(--r-600))");

  function toast(msg) {
    let t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.setAttribute("role", "status");
      t.style.cssText = "position:fixed;left:50%;top:calc(64px + env(safe-area-inset-top));transform:translateX(-50%);z-index:80;background:rgb(var(--p-600));color:var(--surface);padding:8px 14px;border-radius:999px;font-size:13px;font-weight:600;box-shadow:0 8px 24px -8px rgb(0 0 0 / .35);transition:opacity .2s;max-width:calc(100vw - 32px)";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    clearTimeout(t._h);
    t._h = setTimeout(() => (t.style.opacity = "0"), 2400);
  }

  // Markdown-light: escape first, then lines, 2-level bullets, numbered lists, **bold**, pipe tables.
  function renderIsi(md) {
    const inl = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    let out = "", tbl = [];
    const stack = [];
    const closeTo = (n) => { while (stack.length > n) out += `</${stack.pop()}>`; };
    const flushTbl = () => {
      if (!tbl.length) return;
      out += '<div class="tbl"><table>' + tbl.map((r) => "<tr>" + r.map((c) => `<td>${inl(c)}</td>`).join("") + "</tr>").join("") + "</table></div>";
      tbl = [];
    };
    for (const raw of String(md || "").split("\n")) {
      const l = raw.replace(/\s+$/, "");
      if (/^\s*\|/.test(l)) {
        closeTo(0);
        const cells = l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((s) => s.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) tbl.push(cells);
        continue;
      }
      flushTbl();
      const m = l.match(/^(\s*)([-*•]|\d+[.)])\s+(.*)$/);
      if (m) {
        const level = m[1].length >= 2 ? 2 : 1, tag = /\d/.test(m[2]) ? "ol" : "ul";
        if (stack.length > level) closeTo(level);
        if (stack.length === level && stack[level - 1] !== tag) closeTo(level - 1);
        while (stack.length < level) { out += `<${tag}>`; stack.push(tag); }
        out += `<li>${inl(m[3])}</li>`;
        continue;
      }
      closeTo(0);
      if (l.trim()) out += `<p>${inl(l)}</p>`;
    }
    flushTbl(); closeTo(0);
    return out;
  }

  // Figures marked `stimulus` (patient photo, EKG, X-ray to be read) are shown before answering, the rest after.
  // o.stimulus: true = only stimulus figures, false = only the others; o.tanpaKet hides captions (exam).
  function renderFigs(b, o = { stimulus: false }) {
    const g = (b.gambar || []).map((x, i) => [x, i]).filter(([x]) => !!x.stimulus === !!o.stimulus);
    if (!g.length) return "";
    const ket = (x) => (o.tanpaKet ? "Gambar dari penguji" : x.ket);
    return `<div class="figs${o.stimulus ? " stimulus" : ""}">${g.map(([x, i]) => `<figure><button type="button" data-fig="${i}" aria-label="Perbesar gambar"><img src="${esc(x.src)}" alt="${esc(ket(x))}" loading="lazy" onerror="this.closest('figure').remove()"></button><figcaption>${esc(ket(x))}</figcaption></figure>`).join("")}</div>`;
  }
  function bindFigs(el, b, tanpaKet) {
    const g = b.gambar || [];
    $$("[data-fig]", el).forEach((btn) => btn.addEventListener("click", () => openViewer(g.map((x) => ({ src: x.src, label: tanpaKet ? "Gambar dari penguji" : x.ket })), Number(btn.dataset.fig))));
  }
  const renderCatatan = (b) => (b.catatan ? `<div class="warn">${ICON.warn}<div><b>Catatan:</b> ${esc(b.catatan)}</div></div>` : "");
  const renderSumberHal = (b) => (b.sumberHal && b.sumberHal.length ? `<p class="tiny muted">Disusun ulang dari slide hlm. ${b.sumberHal.join(", ")}.</p>` : "");

  // ----- Answer components: tap-to-reveal cards. A closed card holds placeholder bars only, never the text. -----
  const NILAI_LABEL = { ingat: "Ingat", sebagian: "Sebagian", lupa: "Lupa" };
  const NILAI_CHIP = { ingat: "chip-green", sebagian: "chip-amber", lupa: "chip-red" };
  const isiKomp = (k) => (String(k.isi || "").trim() ? renderIsi(KL.isiTampil(k)) : `<p class="small muted">Sumber hanya mencatat hasilnya; kuncinya adalah meminta <b>${esc(k.label)}</b>.</p>`);
  const catatanKomp = (k) => (k.catatan ? renderCatatan({ catatan: k.catatan }) : "");
  // Patient data the examiner gives once asked: never a scored segment
  const temuanHtml = (md, judul) => (md ? `<div class="temuan"><div class="label">${esc(judul)}</div><div class="isi">${renderIsi(KL.dedent(md))}</div></div>` : "");
  const chipNilai = (v) => (v ? `<span class="chip ${NILAI_CHIP[v]}">${NILAI_LABEL[v]}</span>` : "");
  function skeleton(k, lebar) {
    // roughly 6.9px per character of .isi text; 28px is the card padding
    const bars = KL.barisSkeleton(String(k.isi || "").trim() ? KL.isiTampil(k) : k.temuan, Math.floor((lebar - 28) / 6.9));
    return `<div class="skel"><div aria-hidden="true">${bars.map((x) => `<div class="skel-l l${x.lvl}"><i style="width:${Math.round(x.w * 96)}%"></i></div>`).join("")}</div><span class="skel-t">Ketuk untuk membuka</span></div>`;
  }

  // o: shown(id) initially open, seen(id) opened before (study), onOpen(ids), onClose(ids),
  //    bacaSaja + nilai(id) (debrief: no bar, rating shown in the corner)
  function drawKomponen(host, b, o) {
    const n = b.komponen.length;
    const terbuka = new Set(b.komponen.filter((k) => o.shown(k.id)).map((k) => k.id));
    host.innerHTML = `
      ${o.bacaSaja ? "" : '<div class="komp-bar"><span class="small muted grow" data-hit aria-live="polite"></span><button type="button" class="btn btn-soft btn-sm" data-semua>Buka semua</button><button type="button" class="btn btn-ghost btn-sm" data-tutup>Tutup lagi</button></div>'}
      <div class="komps">${b.komponen.map((k) => `<div class="komp" data-k="${esc(k.id)}"><div class="komp-h"><span class="komp-l"></span><span class="komp-m"></span></div><div class="komp-body"></div></div>`).join("")}</div>
      <div class="komp-tail"></div>`;
    const box = (id) => $(`[data-k="${id}"]`, host);
    const lebar = $(".komps", host).clientWidth || Math.min(window.innerWidth - 70, 700);
    const pojok = (k) => {
      const el = $(".komp-m", box(k.id));
      if (o.bacaSaja) el.innerHTML = chipNilai(o.nilai(k.id));
      else el.innerHTML = o.seen(k.id) ? `<span class="komp-seen" title="Sudah dibuka">${ICON.check}<span class="sr">sudah dibuka</span></span>` : "";
    };
    const gambar = (k, animate) => {
      const el = box(k.id), body = $(".komp-body", el), buka = terbuka.has(k.id);
      el.classList.toggle("open", buka);
      $(".komp-l", el).textContent = k.label;
      if (buka) {
        el.removeAttribute("role"); el.removeAttribute("aria-label");
        if (el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1"); // keep focus so Tab moves on from here
        body.innerHTML = `<div class="komp-isi${animate ? " masuk" : ""}"><div class="isi">${isiKomp(k)}</div>${temuanHtml(k.temuan, "Temuan pada pasien")}${catatanKomp(k)}</div>`;
      } else {
        el.setAttribute("role", "button"); el.setAttribute("tabindex", "0"); el.setAttribute("aria-label", `${k.label}, ketuk untuk membuka`);
        body.innerHTML = skeleton(k, lebar);
      }
      pojok(k);
    };
    const ringkas = () => {
      if (o.bacaSaja) return;
      $("[data-hit]", host).textContent = `${terbuka.size}/${n} dibuka`;
      $("[data-semua]", host).disabled = terbuka.size === n;
      $("[data-tutup]", host).disabled = terbuka.size === 0;
      const tail = $(".komp-tail", host), sisa = KL.sisaCatatan(b);
      if (terbuka.size === n && !tail.firstChild) {
        tail.innerHTML = `<div class="stack" style="margin-top:10px">${temuanHtml(b.temuanBagian, "Temuan pada pasien")}${renderFigs(b)}${renderSumberHal(b)}${sisa ? renderCatatan({ catatan: sisa }) : ""}</div>`;
        bindFigs(tail, b);
      } else if (terbuka.size < n) tail.innerHTML = "";
    };
    const ubah = (ks, open) => {
      if (!ks.length) return;
      ks.forEach((k) => (open ? terbuka.add(k.id) : terbuka.delete(k.id)));
      (open ? o.onOpen : o.onClose)(ks.map((k) => k.id));
      ks.forEach((k) => gambar(k, open));
      ringkas();
    };
    const bukaSemua = () => ubah(b.komponen.filter((k) => !terbuka.has(k.id)), true);
    b.komponen.forEach((k) => {
      gambar(k, false);
      const el = box(k.id);
      el.addEventListener("click", () => { if (!terbuka.has(k.id)) ubah([k], true); });
      el.addEventListener("keydown", (e) => {
        if (e.target !== el || terbuka.has(k.id) || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault(); ubah([k], true);
      });
    });
    if (!o.bacaSaja) {
      $("[data-semua]", host).addEventListener("click", bukaSemua);
      $("[data-tutup]", host).addEventListener("click", () => ubah(b.komponen.filter((k) => terbuka.has(k.id)), false));
    }
    ringkas();
  }

  // ===== Views =====
  let route = { view: "home", arg: "" }, cleanup = [];
  function onLeave(fn) { cleanup.push(fn); }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  function parseRoute() {
    const p = location.hash.replace(/^#\/?/, "").split("/");
    return { view: p[0] || "home", arg: decodeURIComponent(p[1] || "") };
  }
  const navAktif = () => ({ hasil: "simulasi", ujian: "simulasi", "pasien-hasil": "pasien", "pasien-sesi": "pasien", hafalan: "belajar" }[route.view] || route.view);
  function render() {
    cleanup.forEach((f) => { try { f(); } catch (e) {} });
    cleanup = [];
    route = parseRoute();
    const exam = route.view === "ujian" || route.view === "pasien-sesi";
    $("#hdr").hidden = exam;
    $$("[data-nav]").forEach((a) => a.setAttribute("aria-current", a.dataset.nav === navAktif() ? "page" : "false"));
    const v = { home: vHome, belajar: vBelajar, simulasi: vSimulasi, ujian: vUjian, hasil: vHasil, hafalan: vHafalan, pasien: vPasienDaftar, "pasien-sesi": vPasien, "pasien-hasil": vPasienHasil }[route.view] || vHome;
    app.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "view";
    app.appendChild(wrap);
    if (!exam) wrap.insertAdjacentHTML("beforeend", miniDisclaimer());
    v(wrap, route.arg);
    if (!exam) bindDisclaimer(wrap);
  }

  const DISC = "Kunci jawaban berasal dari catatan kasus angkatan sebelumnya. Isinya bisa berbeda dengan penguji atau guideline terbaru.";
  const DISC_AI = " Bagian berlabel “Tambahan AI” dibuat AI dan belum diverifikasi; bisa disembunyikan di Pengaturan.";
  function miniDisclaimer() {
    const ditutup = lsGet("kompre_disc") === "1";
    const full = !ditutup && route.view === "home";
    return `<div id="storeWarn" class="err" role="alert" style="margin-bottom:10px" ${store.ok ? "hidden" : ""}>Penyimpanan browser diblokir atau penuh. Progres hanya bertahan selama tab ini terbuka.</div>` +
      (full
        ? `<div class="card disc" style="margin-bottom:14px"><span style="color:rgb(var(--y-500));width:18px;flex:none;margin-top:2px">${ICON.warn}</span><div class="grow small">${esc(DISC)}${tambahanOn() ? esc(DISC_AI) : ""}</div><button type="button" class="btn btn-ghost btn-icon btn-sm" data-disc="tutup" aria-label="Tutup disclaimer">${ICON.x}</button></div>`
        : `<div class="disc-mini"><span style="width:13px;display:inline-flex;color:rgb(var(--y-500))">${ICON.warn}</span><span>Kunci dari catatan angkatan sebelumnya, bisa berbeda dengan penguji atau guideline terbaru.</span>${ditutup && route.view === "home" ? '<button type="button" data-disc="buka">Baca</button>' : ""}</div>`);
  }
  function bindDisclaimer(wrap) {
    $$("[data-disc]", wrap).forEach((b) => b.addEventListener("click", () => { lsSet("kompre_disc", b.dataset.disc === "tutup" ? "1" : null); render(); }));
  }

  // ----- Beranda -----
  function progres() {
    const t = now();
    const dipelajari = CASES.filter((c) => S.belajar[c.id] && S.belajar[c.id].selesai).length;
    const r = S.riwayat;
    const rata = r.length ? Math.round(r.reduce((a, e) => a + ((e.skor && e.skor.sumber && e.skor.sumber.persen) || 0), 0) / r.length) : 0;
    const cards = CARDS.filter((c) => tambahanOn() || !c.tambahan);
    const due = cards.filter((c) => S.srs[c.id] && S.srs[c.id].due <= t).length;
    const dihafal = cards.filter((c) => S.srs[c.id]).length;
    return { dipelajari, ujian: r.length, rata, due, dihafal, totalKartu: cards.length };
  }
  function vHome(el) {
    const p = progres();
    const ses = loadSesi();
    el.insertAdjacentHTML("beforeend", `
      <div style="margin:6px 0 16px"><h1>Kompre Lisan</h1><p class="muted" style="margin-top:4px">Latihan ujian komprehensif lisan berbasis ${CASES.length} kasus.</p></div>
      ${ses ? `<div class="info row" style="margin-bottom:12px"><span class="grow">Ada simulasi ujian yang belum selesai.</span><a class="btn btn-primary btn-sm" href="#/ujian">Lanjutkan ujian</a></div>` : ""}
      <div class="tiles">
        <a class="card tile" href="#/belajar"><span class="ic" style="background:rgb(var(--a-100));color:rgb(var(--a-700))">${ICON.book}</span><h2>Belajar</h2><p class="small muted" style="margin-top:4px">Baca kasus, buka kunci per bagian, lalu ulang dengan flashcard kasus itu.</p></a>
        <a class="card tile" href="#/simulasi"><span class="ic" style="background:rgb(var(--g-100));color:rgb(var(--g-700))">${ICON.chat}</span><h2>Simulasi Ujian</h2><p class="small muted" style="margin-top:4px">Kasus acak seperti penguji: pilih segmen, jawab, cek kunci, lalu nilai ingatanmu.</p></a>
        <a class="card tile" href="#/pasien"><span class="ic" style="background:rgb(var(--y-100));color:rgb(var(--y-700))">${ICON.chat}</span><h2>Pasien</h2><p class="small muted" style="margin-top:4px">Pasien simulasi AI: tanyakan, periksa, beri tindakan, dan lihat responsnya.</p></a>
      </div>
      <div class="card" style="margin-top:14px">
        <div class="label" style="margin-bottom:10px">Progres</div>
        <div class="stats">
          <div class="stat"><div class="v num">${p.dipelajari}<span class="muted" style="font-size:.9rem">/${CASES.length}</span></div><div class="small muted">kasus dipelajari</div></div>
          <div class="stat"><div class="v num">${p.ujian}</div><div class="small muted">simulasi${p.ujian ? ` · rata-rata ${p.rata}%` : ""}</div></div>
          <div class="stat"><div class="v num">${p.due}</div><div class="small muted">kartu jatuh tempo</div></div>
          <div class="stat"><div class="v num">${p.dihafal}<span class="muted" style="font-size:.9rem">/${p.totalKartu}</span></div><div class="small muted">kartu pernah diulang</div></div>
        </div>
        <div class="bar" style="margin-top:12px"><i style="width:${CASES.length ? (p.dipelajari / CASES.length) * 100 : 0}%"></i></div>
      </div>`);
  }

  // ----- Belajar -----
  let belajarQ = "", belajarStase = "";
  const staseList = () => [...new Set(CASES.map((c) => c.stase))].sort((a, b) => a.localeCompare(b, "id"));
  function vBelajar(el, id) {
    const kasus = id ? BYID.get(id) : null;
    el.insertAdjacentHTML("beforeend", `
      <div class="split ${kasus ? "open" : ""}">
        <aside class="side">
          <div class="filters">
            <input type="search" id="q" placeholder="Cari kasus, keluhan, atau isi…" value="${esc(belajarQ)}" autocomplete="off" aria-label="Cari" />
            <select id="stase" aria-label="Filter stase"><option value="">Semua stase</option>${staseList().map((s) => `<option ${s === belajarStase ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
          </div>
          <div class="tiny muted" id="count" style="margin-top:8px"></div>
          <div class="list" id="list"></div>
        </aside>
        <section class="detail" id="detail">${kasus ? "" : '<div class="card muted small">Pilih kasus dari daftar.</div>'}</section>
      </div>`);
    const listEl = $("#list", el);
    const drawList = () => {
      const res = KL.searchCases(CASES, belajarQ, { stase: belajarStase });
      const due = KL.hitungJatuhTempo(CARDS, S.srs, now(), tambahanOn());
      $("#count", el).textContent = `${res.length} dari ${CASES.length} kasus`;
      listEl.innerHTML = res.map((c) => {
        const done = S.belajar[c.id] && S.belajar[c.id].selesai;
        return `<a class="item" href="#/belajar/${c.id}" aria-current="${c.id === id}"><div class="t">${esc(c.judul)}</div><div class="m">${done ? '<span class="done-dot" title="Sudah dipelajari"></span>' : ""}<span>${esc(c.stase)}</span>${due[c.id] ? `<span class="due-badge" title="Kartu jatuh tempo">${due[c.id]}</span>` : ""}</div></a>`;
      }).join("") || '<p class="small muted" role="status" style="padding:8px">Tidak ada kasus yang cocok. Coba kata lain atau pilih "Semua stase".</p>';
    };
    drawList();
    $("#q", el).addEventListener("input", (e) => {
      const v = e.target.value;
      if (v.trim().toLowerCase() === "syncdevice") { e.target.value = ""; belajarQ = ""; drawList(); openPsync(); return; }
      belajarQ = v; drawList();
    });
    $("#stase", el).addEventListener("change", (e) => { belajarStase = e.target.value; drawList(); });
    if (kasus) renderKasus($("#detail", el), kasus, true);
    else if (id) $("#detail", el).innerHTML = '<div class="err" role="alert">Kasus tidak ditemukan. <a href="#/belajar">Kembali ke daftar kasus</a></div>';
  }

  function belajarOf(id) { return { buka: {}, lihat: {}, selesai: false, t: 0, ...S.belajar[id] }; }
  function setBelajar(id, f) { const cur = belajarOf(id), b = { ...cur, buka: { ...cur.buka }, lihat: { ...cur.lihat } }; f(b); b.t = now(); S.belajar[id] = b; save(); }
  const bukaBagian = (s, b) => {
    if (!KL.punyaKomponen(b)) { s.buka[b.id] = true; return; }
    b.komponen.forEach((k) => { s.buka[`${b.id}/${k.id}`] = true; s.lihat[`${b.id}/${k.id}`] = 1; });
  };

  // Flashcards live with their case: due cards first, then today's new ones (same SRS as before)
  const antreKasus = (id) => KL.queue(CARDS, S.srs, now(), { caseId: id, tambahan: tambahanOn(), baruPerHari: S.set.baruPerHari, baruHariIni: S.baru[KL.dayKey(now())] || 0 });
  function tombolKartu(kasus) {
    const q = antreKasus(kasus.id), due = q.filter((c) => S.srs[c.id]).length, baru = q.length - due;
    const teks = due ? `Flashcard · ${due} jatuh tempo` : baru ? `Flashcard · ${baru} kartu baru` : "Flashcard · tidak ada kartu hari ini";
    return `<button type="button" class="btn ${due ? "btn-primary" : "btn-soft"} btn-sm" id="kartuBtn" ${q.length ? "" : "disabled"}>${ICON.cards}<span>${teks}</span></button>`;
  }
  function mulaiKartuKasus(id) {
    hafalCustom = null; hq = antreKasus(id); hShow = false; hDone = 0; hafBalik = "#/belajar/" + id;
    go("#/hafalan/sesi");
  }
  function renderKasus(el, kasus, awal) {
    const bag = KL.bagianTampil(kasus, tambahanOn());
    const st = belajarOf(kasus.id);
    el.innerHTML = `
      <div class="row" style="margin-bottom:10px"><a class="btn btn-ghost btn-sm" href="#/belajar">${ICON.left}<span>Daftar kasus</span></a></div>
      <div class="card">
        <div class="row" style="margin-bottom:6px"><span class="chip">${esc(kasus.stase)}</span>${(kasus.topik || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}${kasus.noSumber ? `<span class="tiny muted">No. sumber ${esc(kasus.noSumber)}</span>` : ""}</div>
        <h2 style="font-size:1.3rem">${esc(kasus.judul)}</h2>
        <p class="vignette" style="margin-top:10px">${esc(kasus.vignette)}</p>
        ${kasus.catatan ? `<div style="margin-top:10px">${renderCatatan(kasus)}</div>` : ""}
        ${kasus.pertanyaanSumber && kasus.pertanyaanSumber.length ? `<div class="soft small" style="margin-top:12px"><div class="label" style="margin-bottom:4px">Pertanyaan di sumber</div>${kasus.pertanyaanSumber.map((q) => esc(q)).join(" · ")}</div>` : ""}
        <div class="row" style="margin-top:14px">
          ${tombolKartu(kasus)}
          <button type="button" class="btn ${st.selesai ? "btn-green" : "btn-soft"} btn-sm" id="selesaiBtn">${st.selesai ? ICON.check + "<span>Sudah dipelajari</span>" : "<span>Tandai sudah dipelajari</span>"}</button>
          <button type="button" class="btn btn-soft btn-sm" id="bukaSemua">Buka semua</button>
          <button type="button" class="btn btn-soft btn-sm" id="tutupSemua">Tutup semua</button>
          ${SLIDES ? `<button type="button" class="btn btn-soft btn-sm" id="slideBtn">${ICON.slides}<span>Lihat slide asli</span></button>` : ""}
        </div>
      </div>
      <div id="secs"></div>`;
    const secs = $("#secs", el);
    bag.forEach((b) => {
      const card = document.createElement("div");
      card.className = "card sec";
      card.id = "b-" + b.id;
      secs.appendChild(card);
      drawSec(card, kasus, b, !!belajarOf(kasus.id).buka[b.id], false);
    });
    if ($("#kartuBtn", el)) $("#kartuBtn", el).addEventListener("click", () => mulaiKartuKasus(kasus.id));
    $("#selesaiBtn", el).addEventListener("click", () => { setBelajar(kasus.id, (b) => (b.selesai = !b.selesai)); renderKasus(el, kasus); refreshListDots(); });
    $("#bukaSemua", el).addEventListener("click", () => { setBelajar(kasus.id, (s) => bag.forEach((b) => bukaBagian(s, b))); renderKasus(el, kasus); });
    $("#tutupSemua", el).addEventListener("click", () => { setBelajar(kasus.id, (s) => (s.buka = {})); renderKasus(el, kasus); });
    if (SLIDES) $("#slideBtn", el).addEventListener("click", () => openSlides(kasus));
    if (awal && window.innerWidth < 1000) window.scrollTo(0, 0); // only when the case is first opened
  }
  function refreshListDots() {
    $$("#list .item").forEach((a) => {
      const id = a.getAttribute("href").split("/").pop();
      const m = $(".m", a);
      const has = !!$(".done-dot", m), done = !!(S.belajar[id] && S.belajar[id].selesai);
      if (done && !has) m.insertAdjacentHTML("afterbegin", '<span class="done-dot" title="Sudah dipelajari"></span>');
      if (!done && has) $(".done-dot", m).remove();
    });
  }
  function drawSec(card, kasus, b, open, animate) {
    if (KL.punyaKomponen(b)) {
      card.innerHTML = `
        <div class="sec-h"><span class="label">${esc(JENIS[b.jenis] || b.jenis)}</span>${badgeTambahan(b)}</div>
        <p class="sec-tanya">${esc(b.tanya)}</p>${renderFigs(b, { stimulus: true })}<div data-komp></div>`;
      bindFigs(card, b);
      const key = (id) => `${b.id}/${id}`;
      drawKomponen($("[data-komp]", card), b, {
        shown: (id) => !!belajarOf(kasus.id).buka[key(id)],
        seen: (id) => !!belajarOf(kasus.id).lihat[key(id)],
        onOpen: (ids) => setBelajar(kasus.id, (s) => ids.forEach((id) => { s.buka[key(id)] = true; s.lihat[key(id)] = 1; })),
        onClose: (ids) => setBelajar(kasus.id, (s) => ids.forEach((id) => delete s.buka[key(id)])),
      });
      return;
    }
    card.innerHTML = `
      <div class="sec-h"><span class="label">${esc(JENIS[b.jenis] || b.jenis)}</span>${badgeTambahan(b)}</div>
      <p class="sec-tanya">${esc(b.tanya)}</p>
      ${open ? `<div class="reveal ${animate ? "in" : ""} stack" style="margin-top:12px">
          ${b.isi ? `<div class="isi">${renderIsi(b.isi)}</div>` : ""}
          ${renderFigs(b)}
          ${renderSumberHal(b)}
          ${renderCatatan(b)}
          <div><button type="button" class="btn btn-ghost btn-sm" data-act="tutup">Tutup jawaban</button></div>
        </div>`
        : `<div class="row" style="margin-top:10px"><span class="small muted grow">Coba jawab dulu, lalu buka jawaban.</span><button type="button" class="btn btn-primary btn-sm" data-act="buka">Buka jawaban</button></div>`}`;
    const act = $("[data-act]", card);
    act.addEventListener("click", () => {
      const o = act.dataset.act === "buka";
      setBelajar(kasus.id, (s) => (s.buka[b.id] = o));
      drawSec(card, kasus, b, o, o);
    });
    bindFigs(card, b);
  }

  // ----- Simulasi: setup, history -----
  const SESI_KEY = "kompre_sesi";
  let ses = null, sesKasus = null;
  const kasusSim = () => CASES.filter(KL.siapSimulasi);
  function loadSesi() {
    const s = KL.restoreSesi(lsGet(SESI_KEY), kasusSim());
    if (!s) return null;
    const siap = new Set(BYID.get(s.caseId).bagian.filter(KL.punyaKomponen).map((b) => b.id));
    return s.bagianIds.every((id) => siap.has(id)) ? s : null;
  }
  function saveSesi() { lsSet(SESI_KEY, ses ? JSON.stringify(ses) : null); }
  let simOpt = null;
  const ANTREAN_KEY = "kompre_antrean"; // per-stase shuffled queue of case ids (this device only)
  const JENIS_URUT = Object.keys(JENIS);
  function vSimulasi(el) {
    const jenisAda = JENIS_URUT.filter((j) => kasusSim().some((c) => KL.bagianUjian(c, tambahanOn()).some((b) => b.jenis === j)));
    const pilihJenis = () => (S.set.simJenis ? jenisAda.filter((j) => S.set.simJenis.includes(j)) : jenisAda);
    simOpt = simOpt || { stase: "", caseId: "", timer: S.set.timer || 0 };
    const siap = kasusSim(), staseSim = [...new Set(siap.map((c) => c.stase))].sort((a, b) => a.localeCompare(b, "id"));
    const pending = loadSesi();
    const riw = S.riwayat.slice(0, 30);
    el.insertAdjacentHTML("beforeend", `
      <div style="margin:6px 0 14px"><h1>Simulasi Ujian</h1><p class="muted" style="margin-top:4px">Penguji memberi kasus, lalu tiap bagian dikerjakan per segmen. Selama ujian hanya vignette dan stase yang tampil.</p>${siap.length < CASES.length ? `<p class="tiny muted" style="margin-top:4px">Baru ${siap.length} dari ${CASES.length} kasus siap disimulasikan; sisanya tetap bisa dipelajari di Belajar.</p>` : ""}</div>

      ${pending ? `<div class="info row" style="margin-bottom:12px"><span class="grow">Ada ujian yang belum selesai (${esc(pending.idx)}/${pending.bagianIds.length} bagian).</span><a class="btn btn-primary btn-sm" href="#/ujian">Lanjutkan</a><button type="button" class="btn btn-soft btn-sm" id="buang">Buang</button></div>` : ""}
      <div class="card">
        <button type="button" class="btn btn-primary btn-lg btn-block" id="mulai">Mulai ujian</button>
        <p class="tiny muted" style="margin-top:8px;text-align:center" id="mulaiInfo"></p>
        <details style="margin-top:12px" ${simOpt.stase || simOpt.caseId || S.set.simJenis || S.set.simAcak ? "open" : ""}>
          <summary class="small" style="cursor:pointer;font-weight:600">Atur ujian (opsional)</summary>
          <div class="stack" style="margin-top:12px">
            <div class="filters" style="grid-template-columns:1fr 1fr">
              <label class="small">Stase<select id="sStase"><option value="">Semua stase</option>${staseSim.map((s) => `<option ${s === simOpt.stase ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></label>
              <label class="small">Timer per bagian<select id="sTimer">${[[0, "Mati"], [60, "60 detik"], [120, "120 detik"], [180, "180 detik"]].map(([v, l]) => `<option value="${v}" ${v === simOpt.timer ? "selected" : ""}>${l}</option>`).join("")}</select></label>
            </div>
            <label class="switch"><input type="checkbox" id="sSulit" ${S.set.sulit ? "checked" : ""}/> <span>Mode sulit: label segmen disembunyikan<span class="tiny muted" style="display:block">Tulis dulu kategorinya, baru isinya.</span></span></label>
            <div><div class="label">Pilih bagian</div><p class="tiny muted" style="margin:2px 0 6px">Skor dan debrief hanya untuk bagian yang dicentang.</p><div class="jenis-pick" id="jPick">${jenisAda.map((j) => `<label class="switch"><input type="checkbox" value="${j}" ${pilihJenis().includes(j) ? "checked" : ""}/> ${esc(JENIS[j] || j)}</label>`).join("")}</div></div>
            <label class="switch"><input type="checkbox" id="sAcak" ${S.set.simAcak ? "checked" : ""}/> <span>Acak urutan kasus per stase<span class="tiny muted" style="display:block">Semua kasus satu stase keluar sekali dalam urutan acak sebelum ada yang terulang.</span></span></label>
            <div><div class="label">Pilih kasus</div><div class="pick" id="pick"></div></div>
          </div>
        </details>
      </div>
      <div class="card"><div class="label" style="margin-bottom:8px">Riwayat ujian</div>
        ${riw.length ? `<div class="list" style="margin:0">${riw.map((e) => {
          const c = BYID.get(e.caseId), p = (e.skor && e.skor.sumber && e.skor.sumber.persen) || 0;
          return `<a class="item row" style="display:flex;flex-wrap:nowrap" href="#/hasil/${esc(e.id)}"><span class="num" style="font-weight:700;width:46px;color:${scoreColor(p)}">${p}%</span><span class="grow"><span class="t" style="display:block">${esc(c ? c.judul : e.caseId)}</span><span class="m">${esc(fmtTgl(e.t))}${c ? " · " + esc(c.stase) : ""}</span></span></a>`;
        }).join("")}</div>` : '<p class="small muted">Belum ada ujian.</p>'}
      </div>`);
    const pool = () => siap.filter((c) => (!simOpt.stase || c.stase === simOpt.stase) && KL.bagianUjian(c, tambahanOn(), pilihJenis()).length);
    const drawPick = () => {
      $("#pick", el).innerHTML = `<label><input type="radio" name="pk" value="" ${!simOpt.caseId ? "checked" : ""}/><span><b>Acak</b> <span class="muted">${S.set.simAcak ? "(antrean acak per stase)" : "(belum pernah dulu, lalu yang paling lama)"}</span></span></label>` +
        pool().map((c) => `<label><input type="radio" name="pk" value="${c.id}" ${simOpt.caseId === c.id ? "checked" : ""}/><span><span class="chip" style="margin-bottom:3px">${esc(c.stase)}</span><br>${esc(short(c.vignetteSimulasi || c.vignette, 150))}</span></label>`).join("");
      $$('input[name="pk"]', el).forEach((r) => r.addEventListener("change", () => { simOpt.caseId = r.value; info(); }));
      info();
    };
    const info = () => {
      const n = pilihJenis().length;
      $("#mulai", el).disabled = !n || !pool().length;
      $("#mulaiInfo", el).textContent = !n ? "Centang minimal satu bagian." : simOpt.caseId ? "Kasus pilihan" : `Kasus acak dari ${pool().length} kasus${simOpt.stase ? " stase " + simOpt.stase : ""}${n < jenisAda.length ? ` · ${n} jenis bagian` : ""}`;
    };
    drawPick();
    $("#sStase", el).addEventListener("change", (e) => { simOpt.stase = e.target.value; if (simOpt.caseId && !pool().some((c) => c.id === simOpt.caseId)) simOpt.caseId = ""; drawPick(); });
    $("#sTimer", el).addEventListener("change", (e) => { simOpt.timer = Number(e.target.value); S.set.timer = simOpt.timer; S.setT = now(); save(); });
    $("#sSulit", el).addEventListener("change", (e) => { S.set.sulit = e.target.checked; S.setT = now(); save(); });
    $$("#jPick input", el).forEach((x) => x.addEventListener("change", () => {
      const v = $$("#jPick input", el).filter((y) => y.checked).map((y) => y.value);
      S.set.simJenis = v.length === jenisAda.length ? null : v; S.setT = now(); save();
      if (simOpt.caseId && !pool().some((c) => c.id === simOpt.caseId)) simOpt.caseId = "";
      drawPick();
    }));
    $("#sAcak", el).addEventListener("change", (e) => { S.set.simAcak = e.target.checked; S.setT = now(); save(); drawPick(); });
    if (pending) $("#buang", el).addEventListener("click", async () => { if (await confirmBox("Buang ujian yang belum selesai?", "Nilai dan jawaban di sesi itu hilang.", "Buang", true)) { lsSet(SESI_KEY, null); render(); } });
    $("#mulai", el).addEventListener("click", async () => {
      if (pending && !(await confirmBox("Mulai ujian baru?", "Ujian yang belum selesai akan dibuang.", "Mulai baru", true))) return;
      let kasus;
      if (simOpt.caseId) kasus = BYID.get(simOpt.caseId);
      else if (S.set.simAcak) {
        let semua = {};
        try { semua = JSON.parse(lsGet(ANTREAN_KEY) || "{}") || {}; } catch (e) { semua = {}; }
        const key = simOpt.stase || "*", r = KL.ambilAntrean(semua[key], pool(), Math.random);
        semua[key] = r.sisa; lsSet(ANTREAN_KEY, JSON.stringify(semua));
        kasus = r.id && BYID.get(r.id);
      } else kasus = KL.pickCase(pool(), S.riwayat, Math.random);
      if (!kasus) { toast("Tidak ada kasus untuk filter ini."); return; }
      startUjian(kasus, { timer: simOpt.timer, tambahan: tambahanOn(), sulit: !!S.set.sulit, jenis: pilihJenis() });
      simOpt.caseId = "";
    });
  }

  function startUjian(kasus, opsi) {
    const bagianIds = KL.bagianUjian(kasus, opsi.tambahan, opsi.jenis).map((b) => b.id);
    ses = { id: "u" + now().toString(36) + Math.random().toString(36).slice(2, 6), caseId: kasus.id, bagianIds, idx: 0, tahap: "tanya",
      centang: {}, buka: {}, cek: {}, nilai: {}, jawab: {}, kategori: {}, waktu: {}, aktif: "", sorot: "", lipat: false, lanjutan: [], mulai: now(), opsi };
    saveSesi();
    tBagian = now();
    go("#/ujian");
  }

  // ----- Simulasi: running exam (no title, topic, number or diagnosis shown) -----
  // Each section is a list of segments (its components); the follow-up round uses the same list.
  let tBagian = 0, tDetak = 0, dikte = null;
  const STATUS = { belum: ["Belum", ""], dijawab: ["Sudah dijawab", "chip-blue"], ingat: ["Ingat", "chip-green"], sebagian: ["Sebagian", "chip-amber"], lupa: ["Lupa", "chip-red"] };
  const dalamLanjut = () => ses.tahap === "lanjutan";
  const curBagian = () => (dalamLanjut() ? KL.lanjutanBagian(ses) : sesKasus.bagian.find((b) => b.id === ses.bagianIds[ses.idx]));
  function vUjian(el) {
    if (!ses || !BYID.get(ses.caseId)) ses = loadSesi();
    if (!ses) { go("#/simulasi"); return; }
    sesKasus = BYID.get(ses.caseId);
    tBagian = tBagian || now();
    tDetak = now();
    drawUjian(el);
    const tick = setInterval(detak, 1000);
    const vv = window.visualViewport;
    if (vv) vv.addEventListener("resize", jagaCek);
    onLeave(() => { clearInterval(tick); if (vv) vv.removeEventListener("resize", jagaCek); if (dikte) dikte.stop(); });
  }
  // Time on screen goes to the current section; a hidden tab does not count
  function detak() {
    if (!ses) return;
    const t = now(), lewat = Math.min(t - tDetak, 1500);
    tDetak = t;
    if (!document.hidden) { KL.tambahWaktu(ses, curBagian().id, lewat); saveSesi(); }
    updJam();
  }
  function updJam() {
    const j = $("#jam");
    if (j && ses) j.textContent = KL.fmtJam(KL.jamTotal(ses));
    const t = $("#timer");
    if (!t || !ses || !ses.opsi.timer) return;
    const left = Math.round(ses.opsi.timer - (now() - tBagian) / 1000);
    t.textContent = left > 0 ? `sisa ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "waktu habis";
    t.classList.toggle("out", left <= 0);
  }
  // Keep the Cek button above the phone keyboard
  function jagaCek() {
    const seg = $(".seg.open"), btn = seg && $("[data-cek]", seg);
    if (!btn || !seg.contains(document.activeElement)) return;
    const vv = window.visualViewport, batas = (vv ? vv.offsetTop + vv.height : window.innerHeight) - 10;
    const lebih = btn.getBoundingClientRect().bottom - batas;
    if (lebih > 0) window.scrollBy(0, lebih);
  }
  function drawUjian(el) {
    const n = ses.bagianIds.length, lanjut = dalamLanjut(), b = curBagian();
    const nama = lanjut ? "Pertanyaan lanjutan" : JENIS[b.jenis] || b.jenis;
    const teks = sesKasus.vignetteSimulasi || sesKasus.vignette;
    el.innerHTML = `
      <div class="exambar"><div class="hdr-in">
        <button type="button" class="btn btn-soft btn-sm" id="keluar">Keluar</button>
        <div class="mid"><b>${esc(nama)}</b>${lanjut ? "" : `${ses.idx + 1}/${n} · `}<span class="num" id="jam" title="Jam simulasi">00:00</span>${ses.opsi.timer && !lanjut ? ` · <span class="timer num" id="timer"></span>` : ""}</div>
        <button type="button" class="btn btn-primary btn-sm act" id="aksi">${lanjut ? "Selesai" : "Selesai bagian"}</button>
      </div></div>
      <div class="uji" style="max-width:780px;margin:14px auto 0">
        <div class="steps">${ses.bagianIds.map((_, i) => `<i class="${i < ses.idx || lanjut ? "done" : i === ses.idx ? "cur" : ""}"></i>`).join("")}</div>
        <div id="vig"></div>
        <div class="card">
          <div class="sec-h"><span class="label">Penguji</span>${lanjut ? '<span class="tiny muted">tidak masuk skor</span>' : badgeTambahan(b)}</div>
          <p class="sec-tanya" style="font-size:16px">${esc(lanjut ? "Beberapa pertanyaan lagi. Satu pertanyaan satu segmen." : b.tanyaSimulasi || b.tanya)}</p>
          ${lanjut ? "" : renderFigs(b, { stimulus: true, tanpaKet: true })}
          <p class="small muted" style="margin-top:6px" data-hit></p>
          <div class="segs" id="segs"></div>
          <div id="ekor"></div>
        </div>
      </div>`;
    const gambarVig = () => {
      $("#vig", el).innerHTML = ses.lipat
        ? `<button type="button" class="card vig-mini" id="vigBtn" aria-expanded="false"><span class="grow">${esc(KL.ringkasVignette(teks))}</span><span class="vig-a">lihat kasus</span></button>`
        : `<div class="card"><div class="row" style="margin-bottom:6px"><span class="grow"><span class="chip">${esc(sesKasus.stase)}</span></span><button type="button" class="btn btn-ghost btn-sm" id="vigBtn" aria-expanded="true">Lipat kasus</button></div><p class="vignette">${esc(teks)}</p></div>`;
      $("#vigBtn", el).addEventListener("click", () => { ses.lipat = !ses.lipat; saveSesi(); gambarVig(); $("#vigBtn", el).focus({ preventScroll: true }); });
    };
    gambarVig();
    if (!dalamLanjut()) bindFigs(el.querySelector(".figs.stimulus") || el, curBagian(), true);
    drawSegmen(el);
    $("#keluar", el).addEventListener("click", async () => {
      if (await confirmBox("Keluar dari ujian?", "Ujian ini tidak disimpan ke riwayat.", "Keluar", true)) { ses = null; saveSesi(); go("#/simulasi"); }
    });
    $("#aksi", el).addEventListener("click", () => selesaiBagian(el));
    updJam();
  }
  // o: ke = segment to bring under the top bar, fokus = element to focus afterwards
  function drawSegmen(el, o = {}) {
    if (dikte) { dikte.stop(); dikte = null; }
    const b = curBagian(), lanjut = dalamLanjut(), sulit = !!ses.opsi.sulit && !lanjut;
    const host = $("#segs", el);
    host.innerHTML = b.komponen.map((k, i) => {
      const st = KL.statusSegmen(ses, b.id, k.id), buka = ses.aktif === k.id, cek = KL.sudahCek(ses, b.id, k.id);
      const label = sulit && !cek ? `Segmen ${i + 1}` : k.label;
      const jawab = (ses.jawab[b.id] || {})[k.id] || "", kat = (ses.kategori[b.id] || {})[k.id] || "";
      const dalam = !buka ? "" : !cek ? `<div class="seg-b">
          ${sulit ? `<input type="text" data-kat value="${esc(kat)}" placeholder="Kategorinya apa?" aria-label="Kategori segmen" autocomplete="off"/>` : ""}
          <textarea data-jawab rows="2" placeholder="Jawabanmu…" aria-label="Jawaban">${esc(jawab)}</textarea>
          <div class="row"><button type="button" class="btn btn-soft btn-sm" data-dikte hidden>${ICON.mic}<span>Dikte</span></button><span class="tiny muted grow" data-msg></span><button type="button" class="btn btn-primary btn-sm" data-cek>Cek</button></div>
        </div>` : `<div class="seg-b">
          <div class="soft seg-j"><div class="tiny muted">Jawabanmu</div>${sulit && kat ? `<div><b>${esc(kat)}</b></div>` : ""}<div>${jawab.trim() ? esc(jawab) : '<span class="muted">(tidak diketik)</span>'}</div></div>
          <div class="komp open"><div class="komp-h"><span class="komp-l">Kunci</span></div><div class="komp-body"><div class="komp-isi${o.kunci === k.id ? " masuk" : ""}"><div class="isi">${lanjut ? renderIsi(k.isi) : isiKomp(k)}</div>${catatanKomp(k)}</div></div></div>
          ${k.temuan ? `<div class="temuan penguji${o.kunci === k.id ? " masuk" : ""}"><div class="label">Penguji:</div><div class="isi">${renderIsi(KL.dedent(k.temuan))}</div></div>` : ""}
          <div class="komp-nilai">${Object.entries(NILAI_LABEL).map(([v, l]) => `<button type="button" class="btn btn-soft btn-sm" data-v="${v}" aria-pressed="${st === v}">${l}</button>`).join("")}</div>
        </div>`;
      return `<div class="seg st-${st}${buka ? " open" : ""}${!buka && ses.sorot === k.id ? " sorot" : ""}" data-s="${esc(k.id)}">
        <button type="button" class="seg-h" aria-expanded="${buka}"><span class="seg-l"><span class="seg-n">${esc(label)}</span><span class="seg-w">⏱ ${KL.fmtBiaya(KL.biayaSegmen(b, k))}</span></span><span class="chip ${STATUS[st][1]}">${STATUS[st][0]}</span></button>${dalam}</div>`;
    }).join("");
    const sisa = KL.belumDikerjakan(ses, b).length;
    $("[data-hit]", el).textContent = `${b.komponen.length - sisa}/${b.komponen.length} segmen dinilai. Urutannya bebas.`;
    const semuaCek = b.komponen.every((k) => KL.sudahCek(ses, b.id, k.id));
    $("#ekor", el).innerHTML = semuaCek && !lanjut ? `<div class="stack" style="margin-top:10px">${renderFigs(b)}${renderSumberHal(b)}${KL.sisaCatatan(b) ? renderCatatan({ catatan: KL.sisaCatatan(b) }) : ""}</div>` : "";
    if (semuaCek && !lanjut) bindFigs($("#ekor", el), b);

    b.komponen.forEach((k) => {
      const seg = $(`[data-s="${k.id}"]`, host);
      $(".seg-h", seg).addEventListener("click", () => {
        if (ses.aktif === k.id) ses.aktif = "";
        else { KL.bukaSegmen(ses, b, k.id); ses.sorot = ""; }
        saveSesi();
        const buka = ses.aktif === k.id;
        drawSegmen(el, { ke: buka ? k.id : "", fokus: buka && window.matchMedia("(pointer: fine)").matches ? (sulit ? `[data-s="${k.id}"] [data-kat]` : `[data-s="${k.id}"] [data-jawab]`) : `[data-s="${k.id}"] .seg-h` });
        updJam();
      });
      if (ses.aktif !== k.id) return;
      const ta = $("[data-jawab]", seg);
      if (ta) {
        const tinggi = () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight + 2, 168) + "px"; };
        const tulis = () => { KL.isiSegmen(ses, "jawab", b.id, k.id, ta.value); saveSesi(); tinggi(); jagaCek(); };
        const cek = () => { KL.cekSegmen(ses, b.id, k.id); saveSesi(); drawSegmen(el, { ke: k.id, kunci: k.id, fokus: `[data-s="${k.id}"] [data-v]` }); };
        tinggi();
        ta.addEventListener("input", tulis);
        ta.addEventListener("focus", () => setTimeout(jagaCek, 300));
        ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); cek(); } });
        const kat = $("[data-kat]", seg);
        if (kat) {
          kat.addEventListener("input", () => { KL.isiSegmen(ses, "kategori", b.id, k.id, kat.value); saveSesi(); });
          kat.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); ta.focus(); } });
        }
        $("[data-cek]", seg).addEventListener("click", cek);
        setupDikte(seg, ta, tulis);
      }
      $$("[data-v]", seg).forEach((x) => x.addEventListener("click", () => {
        const next = KL.nilaiSegmen(ses, b, k.id, x.dataset.v);
        saveSesi();
        drawSegmen(el, { lihat: next || k.id, fokus: `[data-s="${next || k.id}"] .seg-h` });
      }));
    });
    const perilaku = reduceMotion() ? "auto" : "smooth";
    if (o.fokus) { const f = $(o.fokus, host); if (f) f.focus({ preventScroll: true }); }
    if (o.ke) $(`[data-s="${o.ke}"]`, host).scrollIntoView({ block: "start", behavior: perilaku });
    if (o.lihat) $(`[data-s="${o.lihat}"]`, host).scrollIntoView({ block: "nearest", behavior: perilaku });
  }
  function setupDikte(seg, ta, tulis) {
    const btn = $("[data-dikte]", seg), msg = $("[data-msg]", seg);
    let aktif = false;
    dikte = KL.createDictation(window, {
      onText: (t) => { if (!ta.isConnected) return; ta.value = (ta.value ? ta.value.replace(/\s*$/, " ") : "") + t; tulis(); },
      onError: (m) => { msg.textContent = m; },
      onEnd: () => { aktif = false; btn.classList.remove("btn-red"); btn.classList.add("btn-soft"); $("span", btn).textContent = "Dikte"; },
    });
    if (!dikte) return;
    btn.hidden = false;
    btn.addEventListener("click", () => {
      if (aktif) { dikte.stop(); return; }
      aktif = true; msg.textContent = "Mendengarkan…";
      btn.classList.add("btn-red"); btn.classList.remove("btn-soft"); $("span", btn).textContent = "Berhenti";
      dikte.start();
    });
  }
  async function selesaiBagian(el) {
    const b = curBagian(), belum = KL.belumDikerjakan(ses, b);
    if (belum.length) {
      if (!(await confirmBox(`${belum.length} segmen belum dikerjakan`, "Hitung sebagai Lupa?", "Ya", false, "Kembali"))) return;
      if (!ses) return;
      belum.forEach((id) => KL.isiSegmen(ses, "nilai", b.id, id, "lupa"));
    }
    if (b.temuanBagian) { await infoBox("Penguji:", `<div class="temuan penguji"><div class="isi">${renderIsi(KL.dedent(b.temuanBagian))}</div></div>`, "Lanjut"); if (!ses) return; }
    detak();
    ses.aktif = ""; ses.sorot = ""; tBagian = now();
    if (dalamLanjut()) { selesaiUjian(); return; }
    ses.idx += 1;
    if (ses.idx >= ses.bagianIds.length) {
      ses.lanjutan = KL.pickLanjutan(sesKasus, {}, 4, Math.random, ses.bagianIds, ses.nilai);
      if (!ses.lanjutan.length) { selesaiUjian(); return; }
      ses.tahap = "lanjutan";
    }
    saveSesi();
    drawUjian(el);
    window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
  }
  function selesaiUjian() {
    const t = now();
    const skor = KL.scoreSesi(sesKasus, {}, ses.bagianIds, ses.nilai);
    const waktu = Object.fromEntries(Object.keys(ses.waktu).map((id) => [id, KL.jamBagian(ses, id)]));
    const entry = { id: ses.id, t, caseId: ses.caseId, skor, durasi: t - ses.mulai, jam: KL.jamTotal(ses), waktu, bagianIds: ses.bagianIds, nilai: ses.nilai,
      lanjutan: ses.lanjutan.map((l, i) => ({ bagianId: l.bagianId, poinId: l.poinId, hasil: (ses.nilai.lanjutan || {})["l" + i] || "lupa" })) };
    S.riwayat = [entry, ...S.riwayat.filter((e) => e.id !== entry.id)].slice(0, 100);
    ses = null; saveSesi(); save();
    go("#/hasil/" + entry.id);
  }

  // ----- Simulasi: result -----
  function vHasil(el, id) {
    const e = S.riwayat.find((x) => x.id === id), kasus = e && BYID.get(e.caseId);
    if (!e || !kasus) { el.insertAdjacentHTML("beforeend", '<div class="err" role="alert">Hasil tidak ditemukan. <a href="#/simulasi">Kembali ke Simulasi</a></div>'); return; }
    const sk = e.skor || KL.scoreSesi(kasus, e.centang || {}, e.bagianIds, e.nilai);
    const fmt = (x) => Number(x).toLocaleString("id-ID");
    const lemahKomp = (sk.lemah || []).map((x) => {
      const b = kasus.bagian.find((q) => q.id === x.bagianId), k = b && (b.komponen || []).find((q) => q.id === x.kompId);
      return k ? { ...x, b, k, card: KL.kompCardId(kasus.id, b.id, k.id) } : null;
    }).filter(Boolean);
    const lanjutLemah = (e.lanjutan || []).filter((l) => l.hasil === "lupa" || l.hasil === "sebagian").map((l) => KL.cardIdFor(kasus, l.bagianId, l.poinId));
    const masukan = [...new Set([...lemahKomp.map((x) => x.card), ...lanjutLemah])];
    const sudahMasuk = masukan.length > 0 && masukan.every((id) => S.srs[id] && S.srs[id].due <= now());
    const satuan = (u) => (u === "komponen" ? "segmen" : u || "poin");
    const jam = (id) => (e.waktu ? `⏱ ${KL.fmtJam(e.waktu[id] || 0)} · ` : "");
    const p = sk.sumber.persen;
    const lemahCards = new Set(sk.terlewat.map((x) => { const [b, q] = x.split("/"); return KL.cardIdFor(kasus, b, q); }));
    (e.lanjutan || []).filter((l) => l.hasil === "belum").forEach((l) => lemahCards.add(KL.cardIdFor(kasus, l.bagianId, l.poinId)));
    const byB = {};
    sk.terlewat.forEach((x) => { const [b, q] = x.split("/"); (byB[b] = byB[b] || []).push(q); });
    el.insertAdjacentHTML("beforeend", `
      <div class="row" style="margin-bottom:10px"><a class="btn btn-ghost btn-sm" href="#/simulasi">${ICON.left}<span>Simulasi</span></a></div>
      <div class="card">
        <div class="row" style="gap:18px;align-items:center">
          <div class="ring" style="--p:${p};--c:${scoreColor(p)}" role="img" aria-label="Skor ${p} persen"><div><b class="num">${p}%</b><span class="tiny muted" style="text-align:center;line-height:1.35">${fmt(sk.sumber.kena)}/${sk.sumber.total}${sk.sumber.unit ? "<br>" : " "}${satuan(sk.sumber.unit)}</span></div></div>
          <div class="grow">
            <div class="row" style="margin-bottom:6px"><span class="chip">${esc(kasus.stase)}</span>${(kasus.topik || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}${kasus.noSumber ? `<span class="tiny muted">No. sumber ${esc(kasus.noSumber)}</span>` : ""}</div>
            <h2>${esc(kasus.judul)}</h2>
            <p class="small muted" style="margin-top:4px">${esc(fmtTgl(e.t))} · ${e.jam === undefined ? esc(fmtDur(e.durasi || 0)) : `waktu simulasi ${KL.fmtJam(e.jam)}`}</p>
            ${sk.tambahan.total ? `<p class="small" style="margin-top:6px"><span class="chip chip-amber">Tambahan</span> ${fmt(sk.tambahan.kena)}/${sk.tambahan.total} ${satuan(sk.tambahan.unit)} (${sk.tambahan.persen}%), tidak masuk skor utama</p>` : ""}
          </div>
        </div>
        <div class="row" style="margin-top:14px">
          ${lemahCards.size ? `<button type="button" class="btn btn-primary btn-sm" id="hafalTerlewat">${ICON.cards}<span>Hafalkan ${lemahCards.size} kartu terlewat</span></button>` : ""}
          ${SLIDES ? `<button type="button" class="btn btn-soft btn-sm" id="slideBtn">${ICON.slides}<span>Lihat slide asli</span></button>` : ""}
          <a class="btn btn-soft btn-sm" href="#/belajar/${kasus.id}">Buka di Belajar</a>
          <a class="btn btn-soft btn-sm" href="#/simulasi">Ujian lagi</a>
        </div>
      </div>
      <div class="card"><div class="label" style="margin-bottom:10px">Skor per bagian</div>
        <div class="stack">${sk.perBagian.map((x) => {
          const pp = x.total ? Math.round((x.kena / x.total) * 100) : 0;
          const bb = kasus.bagian.find((q) => q.id === x.id);
          return `<div><div class="row small"><span class="grow">${esc(JENIS[x.jenis] || x.jenis)} ${bb && dupJenis(kasus, bb) ? `<span class="muted">· ${esc(short(bb.tanya))}</span>` : ""} ${x.tambahan ? '<span class="chip chip-amber" style="font-size:11px">Tambahan</span>' : ""}</span><span class="num muted" style="white-space:nowrap">${jam(x.id)}${fmt(x.kena)}/${x.total}</span></div><div class="bar" style="margin-top:4px"><i style="width:${pp}%;background:${scoreColor(pp)}"></i></div></div>`;
        }).join("")}</div>
      </div>
      ${masukan.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Segmen Lupa dan Sebagian</div>
        <div class="stack">${[...new Set(lemahKomp.map((x) => x.b))].map((b) => `<div><div class="small" style="font-weight:600;margin-bottom:4px">${esc(JENIS[b.jenis] || b.jenis)} ${dupJenis(kasus, b) ? `<span class="muted">· ${esc(short(b.tanya))}</span>` : ""}${b.tambahan ? ' <span class="chip chip-amber" style="font-size:11px">Tambahan</span>' : ""}</div>
          <div data-lemah="${esc(b.id)}"></div></div>`).join("")}</div>
        ${lanjutLemah.length ? `<p class="small muted" style="margin-top:10px">Termasuk ${lanjutLemah.length} pertanyaan lanjutan (lihat di bawah).</p>` : ""}
        <div class="row" style="margin-top:12px">${sudahMasuk
          ? '<span class="chip chip-green">Sudah masuk Hafalan</span><button type="button" class="btn btn-soft btn-sm" id="latihKomp">Latih sekarang</button>'
          : `<button type="button" class="btn btn-primary btn-sm" id="masukHaf">${ICON.cards}<span>Masukkan ${masukan.length} kartu ke Hafalan</span></button>`}</div>
      </div>` : ""}
      ${sk.terlewat.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Poin terlewat</div><div class="stack">${Object.keys(byB).map((bid) => {
        const b = kasus.bagian.find((x) => x.id === bid);
        if (!b) return "";
        return `<div><div class="small" style="font-weight:600">${esc(JENIS[b.jenis] || b.jenis)}</div><ul class="poin">${byB[bid].map((pid) => { const pt = (b.poin || []).find((q) => q.id === pid); return pt ? `<li><span class="bullet" style="background:rgb(var(--r-500))"></span><span>${esc(pt.t)}</span></li>` : ""; }).join("")}</ul></div>`;
      }).join("")}</div></div>` : ""}
      ${(e.lanjutan || []).length ? `<div class="card"><div class="row" style="margin-bottom:8px"><span class="label grow">Pertanyaan lanjutan</span>${e.waktu ? `<span class="tiny muted num">⏱ ${KL.fmtJam(e.waktu.lanjutan || 0)}</span>` : ""}</div><ul class="poin">${e.lanjutan.map((l) => {
        const b = kasus.bagian.find((x) => x.id === l.bagianId), pt = b && (b.poin || []).find((q) => q.id === l.poinId);
        const [teks, warna] = { tahu: ["Tahu", "chip-green"], belum: ["Belum", "chip-amber"] }[l.hasil] || STATUS[l.hasil] || STATUS.lupa;
        return pt ? `<li><span class="chip ${warna}">${teks}</span><span><b>${esc(pt.q)}</b><span class="q">${esc(pt.t)}</span></span></li>` : "";
      }).join("")}</ul></div>` : ""}`);
    $$("[data-lemah]", el).forEach((host) => {
      const xs = lemahKomp.filter((x) => x.b.id === host.dataset.lemah);
      drawKomponen(host, { komponen: xs.map((x) => x.k) }, {
        bacaSaja: true,
        shown: () => true, seen: () => false, onOpen: () => {}, onClose: () => {},
        nilai: (id) => xs.find((x) => x.k.id === id).nilai,
      });
    });
    if ($("#masukHaf", el)) $("#masukHaf", el).addEventListener("click", () => {
      const t = now();
      masukan.forEach((id) => (S.srs[id] = KL.jatuhTempo(S.srs[id], t)));
      save(); render(); toast(`${masukan.length} kartu masuk Hafalan.`);
    });
    if ($("#latihKomp", el)) $("#latihKomp", el).addEventListener("click", () => { hafalCustom = masukan; hafBalik = "#/hasil/" + e.id; go("#/hafalan/sesi"); });
    if (lemahCards.size) $("#hafalTerlewat", el).addEventListener("click", () => { hafalCustom = [...lemahCards]; hafBalik = "#/hasil/" + e.id; go("#/hafalan/sesi"); });
    if (SLIDES) $("#slideBtn", el).addEventListener("click", () => openSlides(kasus));
  }

  // ----- Pasien: AI-made interactive patient (data/pasien/kXX.json), rows that reveal in place -----
  const PAS_KEY = "kompre_pasien", PAS_RIW = "kompre_pasien_riwayat";
  const PASIEN = new Map();
  const pasienIds = () => (Array.isArray(window.PASIEN_FILES) ? window.PASIEN_FILES : []).filter((id) => BYID.has(id));
  async function ambilPasien(id) {
    if (PASIEN.has(id)) return PASIEN.get(id);
    try {
      const r = await fetch(`data/pasien/${encodeURIComponent(id)}.json?v=${APP_VERSION}`, { cache: "no-cache" });
      if (!r.ok) return null;
      const p = await r.json();
      PASIEN.set(id, p);
      return p;
    } catch (e) { return null; }
  }
  const pasRiwayat = () => { try { const x = JSON.parse(lsGet(PAS_RIW) || "[]"); return Array.isArray(x) ? x : []; } catch (e) { return []; } };
  function loadPas() {
    try { const x = JSON.parse(lsGet(PAS_KEY) || "null"); return x && x.caseId && pasienIds().includes(x.caseId) ? x : null; } catch (e) { return null; }
  }
  let pas = null, pasData = null, pasTab = "anamnesis", pasDetak = 0, pasPilihDosis = "";
  const savePas = () => lsSet(PAS_KEY, pas ? JSON.stringify(pas) : null);
  const SETTING_LABEL = { puskesmas: "Puskesmas", poli: "Poli", igd: "IGD", bangsal: "Bangsal" };
  const settingLabel = (p) => SETTING_LABEL[String(p.setting).toLowerCase()] || p.setting;
  const EKG_GARIS = '<svg class="ekg-line" viewBox="0 0 240 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22h46l6-10 6 22 8-34 7 28 5-6h40l6-8 6 18 8-30 7 26 5-4h80" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>';

  async function vPasienDaftar(el) {
    const ids = pasienIds(), pending = loadPas(), riw = pasRiwayat().slice(0, 20);
    el.insertAdjacentHTML("beforeend", `
      <div class="phero"><div class="grow"><div class="phero-k">Ruang periksa</div><h1>Pasien</h1><p>Pasien datang dengan keluhan. Tanyakan, periksa, pesan penunjang, beri tindakan, lalu tegakkan diagnosis dan putuskan disposisi. Waktu berjalan; kasus akut bisa memburuk.</p></div>${EKG_GARIS}</div>
      <div class="warn" style="margin-bottom:12px">${ICON.warn}<div><b>Kasus simulasi AI.</b> Jawaban pasien, temuan di luar slide, pengecoh, dan perjalanan penyakit dibuat AI dan belum diverifikasi. Kunci diagnosis, tata laksana, dan dosis mengikuti slide.</div></div>
      ${pending ? `<div class="info row" style="margin-bottom:12px"><span class="grow">Ada pasien yang belum selesai.</span><a class="btn btn-primary btn-sm" href="#/pasien-sesi">Lanjutkan</a><button type="button" class="btn btn-soft btn-sm" id="pBuang">Buang</button></div>` : ""}
      <div class="card"><div class="label" style="margin-bottom:8px">Pilih pasien</div><div class="list" id="pList" style="margin:0">${ids.length ? '<p class="small muted" role="status">Memuat…</p>' : '<p class="small muted">Belum ada kasus pasien.</p>'}</div></div>
      <div class="card"><div class="label" style="margin-bottom:8px">Riwayat pasien</div>
        ${riw.length ? `<div class="list" style="margin:0">${riw.map((e) => { const c = BYID.get(e.caseId), p = e.skor.total.persen; return `<a class="item row" style="display:flex;flex-wrap:nowrap" href="#/pasien-hasil/${esc(e.id)}"><span class="num" style="font-weight:700;width:46px;color:${scoreColor(p)}">${p}%</span><span class="grow"><span class="t" style="display:block">${esc(c ? c.judul : e.caseId)}</span><span class="m">${esc(fmtTgl(e.t))} · waktu ${KL.fmtJam(e.jam)}</span></span></a>`; }).join("")}</div>` : '<p class="small muted">Belum ada.</p>'}</div>`);
    if (pending) $("#pBuang", el).addEventListener("click", async () => { if (await confirmBox("Buang pasien yang belum selesai?", "Semua yang sudah dikerjakan di sesi itu hilang.", "Buang", true)) { pas = null; savePas(); render(); } });
    const list = $("#pList", el);
    const data = await Promise.all(ids.map(ambilPasien));
    if (!list.isConnected) return;
    const ada = ids.map((id, i) => [BYID.get(id), data[i]]).filter(([, p]) => p);
    if (ids.length && !ada.length) { list.innerHTML = '<p class="small muted" role="alert">Data pasien tidak dapat dimuat. Periksa koneksi lalu muat ulang halaman.</p>'; return; }
    list.innerHTML = ada.map(([c, p]) => `<button type="button" class="item row pmulai" data-id="${esc(c.id)}" style="display:flex;flex-wrap:nowrap;text-align:left;width:100%">
      <span class="grow"><span class="row" style="gap:6px;margin-bottom:3px"><span class="chip">${esc(c.stase)}</span><span class="chip chip-blue">${esc(settingLabel(p))}</span>${p.akut ? '<span class="chip chip-red">Akut</span>' : ""}</span><span class="t" style="display:block">${esc(identitasTeks(p))}: ${esc(p.keluhan)}</span></span>
      <span style="width:16px;color:rgb(var(--n-400))">${ICON.right}</span></button>`).join("");
    $$(".pmulai", list).forEach((b) => b.addEventListener("click", async () => {
      if (loadPas() && !(await confirmBox("Mulai pasien baru?", "Pasien yang belum selesai akan dibuang.", "Mulai baru", true))) return;
      const p = PASIEN.get(b.dataset.id);
      const sid = "p" + now().toString(36) + Math.random().toString(36).slice(2, 6);
      if (isV2(p)) { pas = { ...KL.mulaiPasien2(p, now()), id: sid, dimulai: false }; pasTab = "pasien"; pasCari = {}; pasBuka = new Map(); pasPilih = null; pasLog = false; }
      else { pas = { ...KL.mulaiPasien(p, now()), id: sid }; pasTab = "anamnesis"; }
      pasPilihDosis = "";
      savePas();
      go("#/pasien-sesi");
    }));
  }

  // Stable shuffle so options keep their place for one case
  function acakTetap(arr, kunci) {
    let h = 2166136261;
    for (const ch of String(kunci)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ i, 16777619) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const grupkan = (items, urut) => {
    const m = new Map();
    for (const x of items) m.set(x.grup || "Lain", [...(m.get(x.grup || "Lain") || []), x]);
    const g = [...m];
    return urut ? g.sort((a, b) => (urut.indexOf(a[0]) + 1 || 99) - (urut.indexOf(b[0]) + 1 || 99)) : g;
  };
  const TABS = [["anamnesis", "Anamnesis"], ["pf", "PF"], ["pp", "Penunjang"], ["tindakan", "Tindakan"], ["diagnosis", "Diagnosis"], ["edukasi", "Edukasi & Disposisi"]];
  const URUT_PP = ["Lab", "EKG", "Pencitraan", "Mata", "Alergi", "Lain"];

  async function vPasien(el) {
    pas = pas || loadPas();
    if (!pas) { go("#/pasien"); return; }
    pasData = await ambilPasien(pas.caseId);
    if (!pasData) { el.insertAdjacentHTML("beforeend", '<div class="err" role="alert">Data pasien tidak dapat dimuat. Periksa koneksi lalu muat ulang halaman. <a href="#/pasien">Kembali ke Pasien</a></div>'); return; }
    if (!el.isConnected) return;
    if (isV2(pasData)) { if (!TABS2.some(([t]) => t === pasTab)) pasTab = "pasien"; await vPasien2(el); return; }
    if (pas.format === 2 || !Array.isArray(pas.tanya)) { pas = null; savePas(); toast("Sesi lama tidak cocok dengan data pasien, jadi dibuang."); go("#/pasien"); return; }
    if (!TABS.some(([t]) => t === pasTab)) pasTab = "anamnesis";
    pasDetak = now();
    drawPasien(el);
    const tick = setInterval(() => {
      if (!pas || document.hidden) { pasDetak = now(); return; }
      const t = now(), lewat = Math.min(t - pasDetak, 1500);
      pasDetak = t;
      const st = pas.status;
      KL.majuJam(pas, pasData, lewat / 1000);
      savePas();
      segarkan(el, st !== pas.status);
    }, 1000);
    const ro = window.ResizeObserver ? new ResizeObserver(() => { const h = $(".phdr", el); if (h) el.style.setProperty("--phdr-h", h.offsetHeight + "px"); }) : null;
    if (ro && $(".phdr", el)) ro.observe($(".phdr", el));
    onLeave(() => { clearInterval(tick); if (ro) ro.disconnect(); });
  }
  // Clock, monitor and waiting tests follow the simulated time
  function segarkan(el, statusBerubah) {
    const j = $("#pJam", el);
    if (j) j.textContent = KL.fmtJam(Math.floor(pas.jam));
    if (statusBerubah) drawVital(el, true);
    const nx = $("#pNext", el), sisa = KL.sisaHasilBerikutnya(pas, pasData);
    if (nx) { nx.hidden = !sisa; if (sisa) nx.textContent = `Ke hasil berikutnya · ${KL.fmtJam(Math.ceil(sisa))}`; }
    if (pasTab !== "pp") return;
    $$("[data-sisa]", el).forEach((x) => {
      const h = KL.hasilPP(pas, pasData, x.dataset.sisa);
      if (h.status === "ada") drawPanel(el); else x.textContent = KL.fmtJam(Math.ceil(h.sisaDetik));
    });
  }
  function drawVital(el, kilat) {
    const v = KL.vitalPasien(pas, pasData), st = KL.statusPasien(pas, pasData), box = $("#pMon", el), ds = $("#pStatus", el);
    const n = (x) => (x === undefined ? "–" : typeof x === "number" ? x.toLocaleString("id-ID") : x);
    const sel = (cls, l, x, u) => `<div class="mon-c ${cls}"><span class="mon-l">${l}</span><b class="num">${esc(n(x))}</b><span class="mon-u">${u}</span></div>`;
    if (box) box.innerHTML = `${sel("hr", "Nadi", v.nadi, "x/mnt")}${sel("td", "TD", v.td, "mmHg")}${sel("spo2", "SpO₂", v.spo2, "%")}${sel("rr", "Napas", v.napas, "x/mnt")}${sel("suhu", "Suhu", v.suhu, "°C")}`;
    if (box && kilat) { box.classList.remove("kilat"); void box.offsetWidth; box.classList.add("kilat"); }
    if (ds) ds.textContent = st ? st.deskripsi : "";
  }
  function drawPasien(el) {
    const p = pasData, c = BYID.get(pas.caseId);
    el.innerHTML = `
      <div class="phdr"><div class="phdr-in">
        <div class="phdr-top">
          <button type="button" class="btn btn-soft btn-sm" id="pKeluar">Keluar</button>
          <div class="phdr-id"><b>${esc(p.identitas)}</b><span><span class="num" id="pJam">${KL.fmtJam(Math.floor(pas.jam))}</span> · ${esc(settingLabel(p))}</span></div>
          <button type="button" class="btn btn-primary btn-sm" id="pSelesai">Selesai</button>
        </div>
        <div class="mon" id="pMon" aria-label="Monitor tanda vital"></div>
        <div class="pwait" role="group" aria-label="Majukan jam simulasi"><span class="pwait-l">Tunggu</span><button type="button" class="btn btn-wait btn-sm" data-tunggu="300">5 mnt</button><button type="button" class="btn btn-wait btn-sm" data-tunggu="900">15 mnt</button><button type="button" class="btn btn-wait btn-sm" data-tunggu="1800">30 mnt</button><button type="button" class="btn btn-primary btn-sm" id="pNext" hidden></button></div>
      </div></div>
      <div class="pinfo">
        <div class="row" style="gap:6px"><span class="chip">${esc(c.stase)}</span><span class="chip chip-blue">${esc(settingLabel(p))}</span>${p.akut ? '<span class="chip chip-red">Akut</span>' : ""}<span class="grow"></span><span class="tiny muted ai-label">Kasus simulasi AI</span></div>
        <p class="small" style="margin-top:8px"><span class="muted">Keluhan utama:</span> ${esc(p.keluhan)}</p>
        ${p.keterangan ? `<p class="tiny muted" style="margin-top:2px">${esc(p.keterangan)}</p>` : ""}
        <p class="small" id="pStatus" style="margin-top:8px"></p>
        <blockquote class="pquote">“${esc(p.pembuka)}”</blockquote>
      </div>
      <div class="ptabs"><div class="ptabs-in" role="tablist">${TABS.map(([id, l]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${pasTab === id}">${l}</button>`).join("")}</div></div>
      <div id="pPanel"></div>`;
    drawVital(el);
    drawPanel(el);
    segarkan(el, false);
    // Tabs scroll sideways on narrow screens: fade the edge that still hides tabs, keep the active tab fully visible
    const tabsIn = $(".ptabs-in", el);
    const tandaiTepi = () => {
      const kiri = tabsIn.scrollLeft > 2, kanan = tabsIn.scrollLeft + tabsIn.clientWidth < tabsIn.scrollWidth - 2;
      tabsIn.classList.toggle("fade-l", kiri); tabsIn.classList.toggle("fade-r", kanan);
    };
    const tampilkanTab = (b, halus) => {
      const pad = 28, kiri = b.offsetLeft - pad, kanan = b.offsetLeft + b.offsetWidth + pad - tabsIn.clientWidth;
      const ke = tabsIn.scrollLeft > kiri ? kiri : tabsIn.scrollLeft < kanan ? kanan : null;
      if (ke !== null) tabsIn.scrollTo({ left: Math.max(0, ke), behavior: halus && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
    };
    tabsIn.addEventListener("scroll", tandaiTepi, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(tandaiTepi).observe(tabsIn);
    const aktif = $('[aria-selected="true"]', tabsIn);
    if (aktif) tampilkanTab(aktif, false);
    tandaiTepi();
    $$("[data-tab]", el).forEach((b) => b.addEventListener("click", () => {
      pasTab = b.dataset.tab; pasPilihDosis = "";
      $$("[data-tab]", el).forEach((x) => x.setAttribute("aria-selected", x === b));
      drawPanel(el);
      tampilkanTab(b, true);
    }));
    $$("[data-tunggu]", el).forEach((b) => b.addEventListener("click", () => tunggu(el, Number(b.dataset.tunggu))));
    $("#pNext", el).addEventListener("click", () => { const d = KL.sisaHasilBerikutnya(pas, pasData); if (d > 0) tunggu(el, d, true); });
    $("#pKeluar", el).addEventListener("click", () => go("#/pasien"));
    $("#pSelesai", el).addEventListener("click", async () => {
      if (!(await confirmBox("Selesaikan pasien?", "Skor dan debrief dihitung dari yang sudah dikerjakan.", "Selesai", false, "Kembali"))) return;
      selesaiPasien();
    });
  }
  // Move the simulated clock forward; the patient status and pending tests follow
  function tunggu(el, detik, keHasil) {
    const st = pas.status;
    KL.majuJam(pas, pasData, Math.ceil(detik));
    savePas();
    segarkan(el, st !== pas.status);
    drawPanel(el);
    toast(keHasil ? "Hasil sudah keluar" : `+${Math.round(detik / 60)} menit`);
  }
  function lakukan(el, jenis, id, extra) {
    const st = pas.status;
    KL.aksiPasien(pas, pasData, jenis, id, extra);
    pasPilihDosis = "";
    savePas();
    segarkan(el, st !== pas.status);
    drawPanel(el, `${jenis}:${id}`);
  }
  const biaya = (d) => `<span class="pcost">⏱ ${KL.fmtBiaya(d)}</span>`;
  const thumbs = (gs, kunci) => (gs || []).length ? `<div class="pthumbs">${gs.map((g, i) => `<button type="button" data-thumb="${esc(kunci)}" data-i="${i}" aria-label="Perbesar gambar"><img src="${esc(g.src)}" alt="Gambar" loading="lazy"></button>`).join("")}</div>` : "";
  // One row: short label on the left, the action (or what it revealed) on the right
  const baris = (id, label, isi, terbuka, baru) => `<div class="prow${terbuka ? " open" : ""}" data-row="${esc(id)}"><div class="pl">${esc(label)}</div><div class="pr${baru ? " masuk" : ""}">${isi}</div></div>`;
  function drawPanel(el, baru) {
    const host = $("#pPanel", el), p = pasData;
    if (!host) return;
    const grupHtml = (judul, rows) => `<div class="pgrup"><div class="label">${esc(judul)}</div><div class="prows">${rows}</div></div>`;
    if (pasTab === "anamnesis" || pasTab === "pf") {
      const jenis = pasTab, daftar = jenis === "anamnesis" ? pas.tanya : pas.pf;
      host.innerHTML = `<div class="card">${grupkan(p[jenis]).map(([g, xs]) => grupHtml(g, xs.map((x) => {
        const buka = daftar.includes(x.id);
        return baris(x.id, x.label, buka ? `<div class="pans">${jenis === "pf" ? renderIsi(x.temuan) : esc(x.jawab)}${jenis === "pf" ? thumbs(x.gambar, "pf:" + x.id) : ""}</div>`
          : `<button type="button" class="pact" data-act="${esc(x.id)}">${esc(x.aksi)}</button>${biaya(KL.BIAYA_PASIEN[jenis])}`, buka, baru === `${jenis}:${x.id}`);
      }).join(""))).join("")}</div>`;
      $$("[data-act]", host).forEach((b) => b.addEventListener("click", () => lakukan(el, jenis, b.dataset.act)));
    } else if (pasTab === "pp") {
      host.innerHTML = `<div class="card"><p class="tiny muted" style="margin-bottom:6px">Hasil muncul setelah waktu pemeriksaannya berlalu di jam simulasi. Pakai tombol Tunggu di atas, atau "Tunggu hasil ini" di baris yang sedang menunggu.</p>${grupkan(p.pp, URUT_PP).map(([g, xs]) => grupHtml(g, xs.map((x) => {
        const h = KL.hasilPP(pas, p, x.id), tidak = x.tersedia === false;
        const isi = h.status === "belum" ? `<button type="button" class="pact" data-pp="${esc(x.id)}">${esc(x.aksi)}</button>${tidak ? '<span class="pcost">tidak tersedia di sini, rujuk</span>' : `${biaya(KL.BIAYA_PASIEN.pp)}<span class="pcost">hasil ± ${x.waktuMenit} mnt</span>`}`
          : h.status === "menunggu" ? `<div class="pans muted">Menunggu… <span class="num" data-sisa="${esc(x.id)}">${KL.fmtJam(Math.ceil(h.sisaDetik))}</span> <button type="button" class="btn btn-wait btn-sm" data-tunggu-hasil="${esc(x.id)}">Tunggu hasil ini</button></div>`
          : h.status === "tidak-tersedia" ? '<div class="pans muted">Dirujuk; hasil tidak tersedia di sini.</div>'
          : `<div class="pans">${renderIsi(x.hasil)}${thumbs(x.gambar, "pp:" + x.id)}</div>`;
        return baris(x.id, x.label, isi, h.status !== "belum", baru === `pp:${x.id}`);
      }).join(""))).join("")}</div>`;
      $$("[data-pp]", host).forEach((b) => b.addEventListener("click", () => lakukan(el, "pp", b.dataset.pp)));
      $$("[data-tunggu-hasil]", host).forEach((b) => b.addEventListener("click", () => { const h = KL.hasilPP(pas, p, b.dataset.tungguHasil); if (h.sisaDetik > 0) tunggu(el, h.sisaDetik, true); }));
    } else if (pasTab === "tindakan") {
      // options are shuffled per play (session id), grouped in a fixed order
      const urut = acakTetap(p.tindakan, pas.id + p.id + "t");
      host.innerHTML = `<div class="card"><p class="tiny muted" style="margin-bottom:6px">Tiap tindakan menambah 1 menit. Urutan ikut dinilai. Benar atau salahnya baru dinilai di debrief.</p>${Object.entries(KL.GRUP_TINDAKAN).map(([j, nama]) => [nama, urut.filter((x) => (x.grup || "obat") === j)]).filter(([, xs]) => xs.length).map(([nama, xs]) => grupHtml(nama, xs.map((x) => {
        const g = pas.tindakan.find((y) => y.id === x.id), opsi = x.dosisOpsi || [];
        let isi;
        if (g) {
          const st = g.statusKe && (p.status || []).find((s) => s.id === g.statusKe);
          const dosis = g.dosis >= 0 && opsi[g.dosis] ? (opsi[g.dosis].label || opsi[g.dosis].teks) : "";
          isi = `<div class="pans"><span class="tiny muted">Menit ke-${Math.round(g.t / 60)}${dosis ? " · " + esc(dosis) : ""}</span><br>${esc(st ? st.deskripsi : x.respons || "Tidak tampak perubahan.")}</div>`;
        } else if (pasPilihDosis === x.id) {
          isi = `<div class="pdosis">${acakTetap(opsi.map((o, i) => [o, i]), pas.id + x.id).map(([o, i]) => `<button type="button" class="pchip" data-dosis="${i}">${esc(o.label || o.teks)}</button>`).join("")}<button type="button" class="pchip ghost" data-batal>Batal</button></div>`;
        } else isi = `<button type="button" class="pact" data-beri="${esc(x.id)}">${esc(x.aksi)}</button>${biaya(KL.BIAYA_PASIEN.tindakan)}`;
        return baris(x.id, x.label, isi, !!g, baru === `tindakan:${x.id}`);
      }).join(""))).join("")}</div>`;
      $$("[data-beri]", host).forEach((b) => b.addEventListener("click", () => {
        const x = p.tindakan.find((y) => y.id === b.dataset.beri);
        if ((x.dosisOpsi || []).length) { pasPilihDosis = x.id; drawPanel(el); } else lakukan(el, "tindakan", x.id);
      }));
      $$("[data-dosis]", host).forEach((d) => d.addEventListener("click", () => lakukan(el, "tindakan", pasPilihDosis, { dosis: Number(d.dataset.dosis) })));
      if ($("[data-batal]", host)) $("[data-batal]", host).addEventListener("click", () => { pasPilihDosis = ""; drawPanel(el); });
    } else if (pasTab === "diagnosis") {
      const d = p.diagnosis, opsi = acakTetap(KL.opsiDiagnosis(p), pas.id + p.id + "d"), kerja = pas.diagnosis.kerja, klas = d.klasifikasi;
      const klasOpsi = klas ? acakTetap(klas.opsi, pas.id + p.id + "k") : [];
      host.innerHTML = `<div class="card">
        <div class="label" style="margin-bottom:8px">Diagnosis kerja <span class="tiny muted">(pilih satu)</span></div>
        <div class="pchips">${opsi.map((o) => `<button type="button" class="pchip" data-kerja="${esc(o)}" aria-pressed="${kerja === o}">${esc(o)}</button>`).join("")}</div>
        ${klas ? `<div class="label" style="margin:16px 0 8px">${esc(klas.tanya)} <span class="tiny muted">(pilih satu)</span></div>
        <div class="pchips">${klasOpsi.map((o) => `<button type="button" class="pchip" data-derajat="${esc(o.teks)}" aria-pressed="${pas.diagnosis.derajat === o.teks}">${esc(o.teks)}</button>`).join("")}</div>` : ""}
        <div class="label" style="margin:16px 0 8px">Diagnosis banding <span class="tiny muted">(boleh lebih dari satu)</span></div>
        <div class="pchips">${opsi.filter((o) => o !== kerja).map((o) => `<button type="button" class="pchip" data-dd="${esc(o)}" aria-pressed="${pas.diagnosis.dd.includes(o)}">${esc(o)}</button>`).join("")}</div></div>`;
      $$("[data-kerja]", host).forEach((b) => b.addEventListener("click", () => { pas.diagnosis.kerja = b.dataset.kerja; pas.diagnosis.dd = pas.diagnosis.dd.filter((x) => x !== b.dataset.kerja); savePas(); drawPanel(el); }));
      $$("[data-derajat]", host).forEach((b) => b.addEventListener("click", () => { pas.diagnosis.derajat = b.dataset.derajat; savePas(); drawPanel(el); }));
      $$("[data-dd]", host).forEach((b) => b.addEventListener("click", () => {
        const v = b.dataset.dd, on = pas.diagnosis.dd.includes(v);
        pas.diagnosis.dd = on ? pas.diagnosis.dd.filter((x) => x !== v) : [...pas.diagnosis.dd, v];
        b.setAttribute("aria-pressed", !on); savePas();
      }));
    } else {
      const ed = acakTetap(p.edukasi, pas.id + p.id + "e"), disp = p.disposisi, alasan = acakTetap(disp.alasanOpsi, pas.id + p.id + "a");
      host.innerHTML = `<div class="card">
        <div class="label" style="margin-bottom:8px">Edukasi <span class="tiny muted">(boleh lebih dari satu)</span></div>
        <div class="pchips">${ed.map((x) => `<button type="button" class="pchip" data-ed="${esc(x.id)}" aria-pressed="${pas.edukasi.includes(x.id)}">${esc(x.teks)}</button>`).join("")}</div>
        <div class="label" style="margin:16px 0 8px">Disposisi</div>
        <div class="pchips">${["pulang", "kontrol", "rawat", "rujuk"].map((x) => `<button type="button" class="pchip" data-disp="${x}" aria-pressed="${pas.disposisi.pilih === x}">${x[0].toUpperCase() + x.slice(1)}</button>`).join("")}</div>
        <div class="label" style="margin:16px 0 8px">Alasan</div>
        <div class="pchips">${alasan.map((x) => `<button type="button" class="pchip" data-alasan="${esc(x.teks)}" aria-pressed="${pas.disposisi.alasan === x.teks}">${esc(x.teks)}</button>`).join("")}</div></div>`;
      $$("[data-ed]", host).forEach((b) => b.addEventListener("click", () => {
        const v = b.dataset.ed, on = pas.edukasi.includes(v);
        pas.edukasi = on ? pas.edukasi.filter((x) => x !== v) : [...pas.edukasi, v];
        b.setAttribute("aria-pressed", !on); savePas();
      }));
      $$("[data-disp]", host).forEach((b) => b.addEventListener("click", () => { pas.disposisi.pilih = b.dataset.disp; savePas(); drawPanel(el); }));
      $$("[data-alasan]", host).forEach((b) => b.addEventListener("click", () => { pas.disposisi.alasan = b.dataset.alasan; savePas(); drawPanel(el); }));
    }
    $$("[data-thumb]", host).forEach((b) => b.addEventListener("click", () => {
      const [jenis, id] = b.dataset.thumb.split(":"), x = p[jenis].find((y) => y.id === id);
      openViewer(x.gambar.map((g) => ({ src: g.src, label: x.label })), Number(b.dataset.i));
    }));
  }
  function selesaiPasien() {
    const skor = KL.skorPasien(pas, pasData);
    const e = { id: pas.id, t: now(), caseId: pas.caseId, jam: Math.floor(pas.jam), skor, ses: { tanya: pas.tanya, pf: pas.pf, pp: pas.pp, tindakan: pas.tindakan, riwayatStatus: pas.riwayatStatus, diagnosis: pas.diagnosis, edukasi: pas.edukasi, disposisi: pas.disposisi } };
    lsSet(PAS_RIW, JSON.stringify([e, ...pasRiwayat().filter((x) => x.id !== e.id)].slice(0, 50)));
    pas = null; savePas();
    go("#/pasien-hasil/" + e.id);
  }

  const NAMA_AREA = { anamnesis: "Anamnesis", pf: "Pemeriksaan fisik", pp: "Penunjang", tindakan: "Tindakan", diagnosis: "Diagnosis", edukasi: "Edukasi", disposisi: "Disposisi" };
  async function vPasienHasil(el, id) {
    const e = pasRiwayat().find((x) => x.id === id), kasus = e && BYID.get(e.caseId);
    if (!e || !kasus) { el.insertAdjacentHTML("beforeend", '<div class="err" role="alert">Hasil tidak ditemukan. <a href="#/pasien">Kembali ke Pasien</a></div>'); return; }
    if (e.format === 2) { await vPasienHasil2(el, e, kasus); return; }
    const p = await ambilPasien(e.caseId);
    if (!p || !el.isConnected) { if (!p) el.insertAdjacentHTML("beforeend", '<div class="err" role="alert">Data pasien tidak dapat dimuat. Periksa koneksi lalu muat ulang halaman. <a href="#/pasien">Kembali ke Pasien</a></div>'); return; }
    if (isV2(p)) { el.insertAdjacentHTML("beforeend", `<div class="card"><div class="label" style="margin-bottom:6px">Hasil versi lama</div><p class="small">Skor ${e.skor.total.persen}%. Pasien ini sudah memakai katalog baru, jadi rincian debrief versi lama tidak bisa ditampilkan.</p><div class="row" style="margin-top:12px"><a class="btn btn-soft btn-sm" href="#/pasien">Kembali ke Pasien</a></div></div>`); return; }
    const sk = e.skor, fmt = (x) => Number(x).toLocaleString("id-ID");
    const segLabel = (s) => { const [bid, kid] = String(s).split("/"), b = kasus.bagian.find((x) => x.id === bid), k = b && (b.komponen || []).find((x) => x.id === kid); return k ? `${JENIS[b.jenis] || b.jenis}: ${k.label}` : ""; };
    const cari = (jenis, id) => (jenis === "edukasi" ? p.edukasi : p[jenis]).find((x) => x.id === id);
    const judul = (jenis, x) => (jenis === "anamnesis" ? x.tanya : jenis === "pf" ? x.nama : jenis === "pp" ? x.tes : jenis === "tindakan" ? x.nama : x.teks);
    const terlewat = sk.terlewat.map((t) => ({ ...t, x: cari(t.jenis, t.id) })).filter((t) => t.x);
    const segs = [...new Set(terlewat.flatMap((t) => t.x.segmen || []))];
    const kartu = segs.map((s) => { const [bid, kid] = s.split("/"); return KL.kompCardId(kasus.id, bid, kid); }).filter((cid) => CARDS.some((c) => c.id === cid));
    const sudah = kartu.length > 0 && kartu.every((cid) => S.srs[cid] && S.srs[cid].due <= now());
    const stNama = (sid) => (p.status || []).find((x) => x.id === sid);
    // every distractor the student picked, and every slide differential they missed, with what tells it apart
    const klasKunci = p.diagnosis.klasifikasi && p.diagnosis.klasifikasi.opsi.find((o) => o.benar);
    const penjelasDiag = [
      ...(sk.kerjaSalah && !(sk.pengecoh || []).some((x) => x.sebagai === "kerja") ? [{ tag: "Diagnosis kerja", chip: "chip-red", teks: sk.kerjaSalah.teks, alasan: sk.kerjaSalah.alasan }] : []),
      ...(sk.pengecoh || []).map((x) => ({ tag: x.sebagai === "kerja" ? "Dipilih sebagai kerja" : "Banding kurang tepat", chip: x.sebagai === "kerja" ? "chip-red" : "chip-amber", teks: x.teks, alasan: x.alasan })),
      ...(sk.ddTerlewat || []).map((x) => ({ tag: "Banding terlewat", chip: "", teks: x.teks, alasan: x.alasan })),
    ];
    const edSalah = (sk.edukasiSalah || []).map((id) => p.edukasi.find((x) => x.id === id)).filter(Boolean);
    const dsp = sk.disposisiSalah || {};
    const tdBuruk = (t) => {
      const x = p.tindakan.find((y) => y.id === t.id); if (!x) return "";
      const benar = (x.dosisOpsi || []).find((o) => o.benar), dipilih = (x.dosisOpsi || [])[t.dosis];
      const tag = { dosis: "Dosis", waktu: "Waktu", berbahaya: "Berbahaya", salah: "Salah" }[t.masalah];
      const ket = t.masalah === "dosis" && benar ? `Kamu memilih ${dipilih ? dipilih.label || dipilih.teks : "dosis lain"}${dipilih && dipilih.alasan ? ` (${dipilih.alasan})` : ""}. Dosis sesuai kunci: ${benar.label || benar.teks}.`
        : t.masalah === "waktu" ? (x.waktu || {}).alasan || "" : `${x.tipe && KL.TIPE_PENGECOH[x.tipe] ? KL.TIPE_PENGECOH[x.tipe] + ". " : ""}${x.alasan}`;
      return `<li><span class="chip ${t.masalah === "berbahaya" ? "chip-red" : "chip-amber"}">${tag}</span><span><b>${esc(x.nama)}</b><span class="q">${esc(ket)}</span></span></li>`;
    };
    const tdNetral = (e.ses.tindakan || []).map((g) => p.tindakan.find((y) => y.id === g.id)).filter((x) => x && x.nilai === "netral");
    el.insertAdjacentHTML("beforeend", `
      <div class="row" style="margin-bottom:10px"><a class="btn btn-ghost btn-sm" href="#/pasien">${ICON.left}<span>Pasien</span></a></div>
      <div class="card"><div class="row" style="gap:18px;align-items:center">
        <div class="ring" style="--p:${sk.total.persen};--c:${scoreColor(sk.total.persen)}" role="img" aria-label="Skor ${sk.total.persen} persen"><div><b class="num">${sk.total.persen}%</b><span class="tiny muted">${fmt(sk.total.kena)}/${sk.total.total}</span></div></div>
        <div class="grow"><div class="row" style="gap:6px;margin-bottom:6px"><span class="chip">${esc(kasus.stase)}</span><span class="chip chip-blue">${esc(settingLabel(p))}</span><span class="tiny muted ai-label">Kasus simulasi AI</span></div>
          <h2>${esc(kasus.judul)}</h2><p class="small muted" style="margin-top:4px">${esc(fmtTgl(e.t))} · waktu simulasi ${KL.fmtJam(e.jam)}</p></div></div>
        <div class="row" style="margin-top:14px"><a class="btn btn-soft btn-sm" href="#/belajar/${kasus.id}">Buka di Belajar</a><a class="btn btn-soft btn-sm" href="#/pasien">Pasien lain</a></div></div>
      <div class="card"><div class="label" style="margin-bottom:10px">Skor per area</div><div class="stack">${Object.entries(sk.area).map(([k, a]) => `<div><div class="row small"><span class="grow">${NAMA_AREA[k]}</span><span class="num muted">${fmt(a.kena)}/${a.total}</span></div><div class="bar" style="margin-top:4px"><i style="width:${a.persen}%;background:${scoreColor(a.persen)}"></i></div></div>`).join("")}</div></div>
      <div class="card"><div class="label" style="margin-bottom:8px">Diagnosis</div>
        <p class="small">${sk.kerjaOk ? '<span class="chip chip-green">Benar</span>' : '<span class="chip chip-red">Belum tepat</span>'} Jawabanmu: <b>${esc(e.ses.diagnosis.kerja || "(kosong)")}</b></p>
        <p class="small" style="margin-top:6px">Kunci: <b>${esc(p.diagnosis.kerja)}</b>${p.diagnosis.dd.length ? `; banding: ${esc(p.diagnosis.dd.map(KL.teksOpsi).join(", "))}` : ""}</p>
        ${klasKunci ? `<p class="small" style="margin-top:6px">${esc(p.diagnosis.klasifikasi.tanya)} ${sk.derajatSalah || !e.ses.diagnosis.derajat ? '<span class="chip chip-red">Belum tepat</span>' : '<span class="chip chip-green">Benar</span>'} Jawabanmu: <b>${esc(e.ses.diagnosis.derajat || "(kosong)")}</b>; kunci: <b>${esc(klasKunci.teks)}</b>${sk.derajatSalah && sk.derajatSalah.alasan ? `<span class="q">${esc(sk.derajatSalah.alasan)}</span>` : ""}</p>` : ""}
        ${penjelasDiag.length ? `<ul class="poin" style="margin-top:10px">${penjelasDiag.map((x) => `<li><span class="chip ${x.chip}">${esc(x.tag)}</span><span><b>${esc(x.teks)}</b>${x.alasan ? `<span class="q">${esc(x.alasan)}</span>` : ""}</span></li>`).join("")}</ul>` : ""}</div>
      ${terlewat.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Yang terlewat</div><ul class="poin">${terlewat.map((t) => `<li><span class="chip">${NAMA_AREA[t.jenis]}</span><span><b>${esc(judul(t.jenis, t.x))}</b>${t.x.alasan || (t.x.segmen || []).length ? `<span class="q">${esc(t.x.alasan || (t.x.segmen || []).map(segLabel).filter(Boolean).join("; "))}</span>` : ""}${(t.x.segmen || []).length ? ` <a class="tiny" href="#/belajar/${kasus.id}">Lihat di Belajar</a>` : ""}</span></li>`).join("")}</ul>
        ${kartu.length ? `<div class="row" style="margin-top:10px">${sudah ? '<span class="chip chip-green">Sudah masuk Hafalan</span>' : `<button type="button" class="btn btn-primary btn-sm" id="pHaf">${ICON.cards}<span>Masukkan ${kartu.length} kartu ke Hafalan</span></button>`}</div>` : ""}</div>` : ""}
      ${sk.tidakPerlu.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Pemeriksaan yang tidak perlu</div><ul class="poin">${sk.tidakPerlu.map((id) => { const x = p.pp.find((y) => y.id === id); return x ? `<li><span class="bullet"></span><span><b>${esc(x.tes)}</b>${x.alasan ? `<span class="q">${esc(x.alasan)}</span>` : ""}</span></li>` : ""; }).join("")}</ul></div>` : ""}
      ${sk.tindakanBuruk.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Tindakan yang salah, berbahaya, atau tidak tepat dosis/waktu</div><ul class="poin">${sk.tindakanBuruk.map(tdBuruk).join("")}</ul></div>` : ""}
      ${tdNetral.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Tindakan yang tidak perlu</div><ul class="poin">${tdNetral.map((x) => `<li><span class="chip">${esc(KL.TIPE_PENGECOH[x.tipe] || "Netral")}</span><span><b>${esc(x.nama)}</b><span class="q">${esc(x.alasan)}</span></span></li>`).join("")}</ul></div>` : ""}
      ${edSalah.length || dsp.pilih || dsp.alasan ? `<div class="card"><div class="label" style="margin-bottom:8px">Edukasi dan disposisi yang keliru</div><ul class="poin">
        ${edSalah.map((x) => `<li><span class="chip chip-amber">Edukasi</span><span><b>${esc(x.teks)}</b><span class="q">${esc(x.alasan || "")}</span></span></li>`).join("")}
        ${dsp.pilih ? `<li><span class="chip chip-amber">Disposisi</span><span><b>${esc(dsp.pilih.teks[0].toUpperCase() + dsp.pilih.teks.slice(1))}</b> (kunci: ${esc(p.disposisi.benar)})<span class="q">${esc(dsp.pilih.alasan)}</span></span></li>` : ""}
        ${dsp.alasan ? `<li><span class="chip chip-amber">Alasan</span><span><b>${esc(dsp.alasan.teks)}</b><span class="q">${esc(dsp.alasan.alasan || "")}</span></span></li>` : ""}</ul></div>` : ""}
      ${sk.target.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Target waktu</div><ul class="poin">${sk.target.map((t) => `<li><span class="chip ${t.ok ? "chip-green" : "chip-red"}">${t.ok ? "Tercapai" : "Terlewat"}</span><span>${esc(t.label)} <span class="muted">(${t.menit === null ? "tidak dilakukan" : "menit ke-" + t.menit})</span></span></li>`).join("")}</ul></div>` : ""}
      ${(e.ses.riwayatStatus || []).length > 1 ? `<div class="card"><div class="label" style="margin-bottom:8px">Perjalanan pasien</div><ul class="poin">${e.ses.riwayatStatus.map((r) => { const st = stNama(r.id); return st ? `<li><span class="chip num">${KL.fmtJam(Math.floor(r.t))}</span><span>${esc(st.deskripsi)}</span></li>` : ""; }).join("")}</ul></div>` : ""}
      ${(p.catatan || []).length ? `<div class="card"><div class="label" style="margin-bottom:8px">Catatan slide</div>${p.catatan.map((t) => renderCatatan({ catatan: t })).join("")}</div>` : ""}`);
    if ($("#pHaf", el)) $("#pHaf", el).addEventListener("click", () => { const t = now(); kartu.forEach((cid) => (S.srs[cid] = KL.jatuhTempo(S.srs[cid], t))); save(); render(); toast(`${kartu.length} kartu masuk Hafalan.`); });
  }

  // ----- Pasien format 2: one universal catalog for every case (data/katalog/*.json), Full Code style -----
  const KATALOG_MODUL = ["anamnesis", "pf", "penunjang", "tindakan", "konsul", "diagnosis", "disposisi", "edukasi"];
  let KAT = null, katJanji = null;
  function ambilKatalog() {
    if (KAT) return Promise.resolve(KAT);
    if (!katJanji) katJanji = Promise.all(KATALOG_MODUL.map((m) => fetch(`data/katalog/${m}.json?v=${APP_VERSION}`, { cache: "no-cache" })
      .then((r) => { if (!r.ok) throw new Error(m); return r.json(); })))
      .then((xs) => (KAT = Object.fromEntries(KATALOG_MODUL.map((m, i) => [m, xs[i]]))))
      .catch(() => { katJanji = null; return null; });
    return katJanji;
  }
  const isV2 = (p) => !!p && p.format === 2;
  const identitasTeks = (p) => (isV2(p) ? `${p.identitas.nama}, ${p.identitas.umur} tahun` : p.identitas);
  const SKOR_KEY = "kompre_pasien_skor";
  const skorTampil = () => lsGet(SKOR_KEY) === "1";
  const TABS2 = [["pasien", "Pasien"], ["pf", "PF"], ["stabilisasi", "Stabilisasi"], ["penunjang", "Penunjang"], ["obat", "Tindakan & Obat"], ["edukasi", "Edukasi"], ["konsul", "Konsul"], ["dd", "Differential"], ["disposisi", "Disposisi"]];
  const BUKA_AWAL = new Set(["pasien|Keluhan utama", "pf|KU dan kesadaran", "pf|Tanda vital"]);
  const NAMA_JENIS = { anamnesis: "Anamnesis", pf: "PF", penunjang: "Penunjang", tindakan: "Tindakan", konsul: "Konsul", edukasi: "Edukasi", dd: "Differential", final: "Diagnosis final", klas: "Klasifikasi", disposisi: "Disposisi", tunggu: "Tunggu" };
  let pasCari = {}, pasBuka = new Map(), pasPilih = null, pasLog = false, pasSiap = new Set();
  const ovr2 = (area, id) => (pasData && pasData[area] && pasData[area][id]) || null;
  const normCari = (s) => String(s || "").toLocaleLowerCase("id").normalize("NFKD").replace(/[̀-ͯ]/g, "");
  // Display name of any catalog id, for rows, the log and the debrief
  function namaKat(jenis, id) {
    const ix = KL.indeksKatalog(KAT), peta = { anamnesis: "anamnesis", pf: "pf", penunjang: "penunjang", tindakan: "tindakan", konsul: "konsul", edukasi: "edukasi", dd: "diagnosis", final: "diagnosis", disposisi: "disposisi" }[jenis];
    const x = peta && ix[peta].get(id);
    if (!x) return id;
    return jenis === "anamnesis" || jenis === "pf" ? x.aksi || x.label : jenis === "edukasi" ? x.teks : x.label || x.nama;
  }
  // Vital signs at a given simulated second (for PF findings revealed earlier)
  function vitalPada(t) {
    const g = pasData.status || [];
    let sid = g[0] ? g[0].id : "";
    for (const r of pas.riwayatStatus || []) if (r.t <= t) sid = r.id;
    const st = g.find((x) => x.id === sid);
    return (st && st.vital) || pasData.vitalAwal || {};
  }
  const siapSekarang = () => new Set(Object.keys(pas.pp).filter((id) => KL.hasilPenunjang2(pas, pasData, KAT, id).status === "ada"));

  async function vPasien2(el) {
    if (!KL.sesiCocok(pas, pasData)) { pas = null; savePas(); toast("Sesi lama tidak cocok dengan format pasien baru, jadi dibuang."); go("#/pasien"); return; }
    const kat = await ambilKatalog();
    if (!el.isConnected) return;
    if (!kat) { el.insertAdjacentHTML("beforeend", '<div class="err" role="alert">Katalog pasien tidak dapat dimuat. Periksa koneksi lalu muat ulang halaman. <a href="#/pasien">Kembali ke Pasien</a></div>'); return; }
    if (!pas.dimulai) { drawMulai(el); return; }
    pasDetak = now();
    pasSiap = siapSekarang();
    drawPasien2(el);
    const tick = setInterval(() => {
      if (!pas || document.hidden) { pasDetak = now(); return; }
      const t = now(), lewat = Math.min(t - pasDetak, 1500);
      pasDetak = t;
      const st = pas.status;
      KL.majuJam2(pas, pasData, lewat / 1000);
      savePas();
      segarkan2(el, st !== pas.status);
    }, 1000);
    const ro = window.ResizeObserver ? new ResizeObserver(() => { const h = $(".phdr", el); if (h) el.style.setProperty("--phdr-h", h.offsetHeight + "px"); }) : null;
    if (ro && $(".phdr", el)) ro.observe($(".phdr", el));
    onLeave(() => { clearInterval(tick); if (ro) ro.disconnect(); });
  }

  // Start card: the referral/triage report only; the clock starts with Mulai
  function drawMulai(el) {
    const p = pasData, c = BYID.get(pas.caseId), lap = p.laporanAwal || {};
    el.innerHTML = `
      <div class="row" style="margin-bottom:10px"><a class="btn btn-ghost btn-sm" href="#/pasien">${ICON.left}<span>Pasien</span></a></div>
      <div class="card">
        <div class="row" style="gap:6px"><span class="chip">${esc(c.stase)}</span><span class="chip chip-blue">${esc(settingLabel(p))}</span>${p.akut ? '<span class="chip chip-red">Akut</span>' : ""}<span class="grow"></span><span class="tiny muted ai-label">Kasus simulasi AI</span></div>
        <div class="label" style="margin-top:16px">Laporan awal · ${esc(lap.sumber || settingLabel(p))}</div>
        <p class="vignette" style="margin-top:6px">${esc(lap.teks || "")}</p>
        ${p.keterangan ? `<p class="tiny muted" style="margin-top:6px">${esc(p.keterangan)}</p>` : ""}
        <div class="soft small" style="margin-top:14px">Semua pasien memakai katalog yang sama: anamnesis per sistem, PF, sekitar 100 pemeriksaan penunjang, obat dan tindakan, edukasi, konsul, dan sekitar 350 diagnosis. Jam simulasi mulai berjalan setelah Mulai.</div>
        <div class="row" style="margin-top:16px"><button type="button" class="btn btn-primary" id="pMulai">Mulai</button></div>
      </div>`;
    $("#pMulai", el).addEventListener("click", () => { pas.dimulai = true; savePas(); render(); });
  }

  function drawPasien2(el) {
    const p = pasData, c = BYID.get(pas.caseId), on = skorTampil();
    el.innerHTML = `
      <div class="phdr"><div class="phdr-in">
        <div class="phdr-top">
          <button type="button" class="btn btn-soft btn-sm" id="pKeluar">Keluar</button>
          <div class="phdr-id"><b>${esc(identitasTeks(p))}</b><span><span class="num" id="pJam">${KL.fmtJam(Math.floor(pas.jam))}</span> · ${esc(settingLabel(p))}<span id="pSkor"></span></span></div>
          <button type="button" class="btn btn-primary btn-sm" id="pSelesai">Selesai</button>
        </div>
        <div class="mon" id="pMon" aria-label="Monitor tanda vital"></div>
        <div class="pwait" role="group" aria-label="Majukan jam simulasi"><span class="pwait-l">Tunggu</span><button type="button" class="btn btn-wait btn-sm" data-tunggu="300">5 mnt</button><button type="button" class="btn btn-wait btn-sm" data-tunggu="900">15 mnt</button><button type="button" class="btn btn-wait btn-sm" data-tunggu="1800">30 mnt</button><button type="button" class="btn btn-primary btn-sm" id="pNext" hidden></button></div>
      </div></div>
      <div class="pinfo">
        <div class="row" style="gap:6px"><span class="chip">${esc(c.stase)}</span><span class="chip chip-blue">${esc(settingLabel(p))}</span>${p.akut ? '<span class="chip chip-red">Akut</span>' : ""}<span class="tiny muted ai-label">Kasus simulasi AI</span></div>
        <div class="row" style="gap:12px;margin-top:8px"><button type="button" class="btn btn-soft btn-sm" id="pLogT" aria-expanded="${pasLog}">Log kasus</button>
          <label class="switch tiny"><input type="checkbox" id="pSkorT"${on ? " checked" : ""}> Tampilkan skor</label></div>
        <p class="small" id="pStatus" style="margin-top:8px"></p>
      </div>
      <div id="pLogBox"></div>
      <div class="ptabs"><div class="ptabs-in" role="tablist">${TABS2.map(([id, l]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${pasTab === id}">${l}</button>`).join("")}</div></div>
      <div class="p2grid tab-${pasTab}" id="pGrid"><div id="pPanel"></div><aside class="p2side" id="pHasil" aria-label="Hasil penunjang"></aside></div>`;
    drawVital(el);
    drawPanel2(el);
    drawHasil(el);
    drawLog(el);
    segarkan2(el, false, true);
    pasangTabs(el, (tab) => { pasTab = tab; pasPilih = null; $("#pGrid", el).className = `p2grid tab-${tab}`; drawPanel2(el); });
    $$("[data-tunggu]", el).forEach((b) => b.addEventListener("click", () => tunggu2(el, Number(b.dataset.tunggu))));
    $("#pNext", el).addEventListener("click", () => { const d = KL.sisaHasil2(pas, pasData, KAT); if (d > 0) tunggu2(el, d, true); });
    $("#pKeluar", el).addEventListener("click", () => go("#/pasien"));
    $("#pSelesai", el).addEventListener("click", konfirmSelesai2);
    $("#pLogT", el).addEventListener("click", (ev) => { pasLog = !pasLog; ev.currentTarget.setAttribute("aria-expanded", pasLog); drawLog(el); });
    $("#pSkorT", el).addEventListener("change", (ev) => { lsSet(SKOR_KEY, ev.target.checked ? "1" : "0"); segarkan2(el, false, true); });
  }
  async function konfirmSelesai2() {
    if (!(await confirmBox("Selesaikan pasien?", "Skor dan debrief dihitung dari yang sudah dikerjakan.", "Selesai", false, "Kembali"))) return;
    selesaiPasien2();
  }
  // Sideways-scrolling tabs: fade the edge that still hides tabs, keep the active one fully visible
  function pasangTabs(el, pilih) {
    const tabsIn = $(".ptabs-in", el);
    const tandaiTepi = () => {
      tabsIn.classList.toggle("fade-l", tabsIn.scrollLeft > 2);
      tabsIn.classList.toggle("fade-r", tabsIn.scrollLeft + tabsIn.clientWidth < tabsIn.scrollWidth - 2);
    };
    const tampilkanTab = (b, halus) => {
      const pad = 28, kiri = b.offsetLeft - pad, kanan = b.offsetLeft + b.offsetWidth + pad - tabsIn.clientWidth;
      const ke = tabsIn.scrollLeft > kiri ? kiri : tabsIn.scrollLeft < kanan ? kanan : null;
      if (ke !== null) tabsIn.scrollTo({ left: Math.max(0, ke), behavior: halus && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
    };
    tabsIn.addEventListener("scroll", tandaiTepi, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(tandaiTepi).observe(tabsIn);
    const aktif = $('[aria-selected="true"]', tabsIn);
    if (aktif) tampilkanTab(aktif, false);
    tandaiTepi();
    $$("[data-tab]", el).forEach((b) => b.addEventListener("click", () => {
      $$("[data-tab]", el).forEach((x) => x.setAttribute("aria-selected", x === b));
      pilih(b.dataset.tab);
      tampilkanTab(b, true);
    }));
  }
  // Clock, monitor, countdowns, new results (toast) and the optional live score
  function segarkan2(el, statusBerubah, skorUlang) {
    const j = $("#pJam", el);
    if (j) j.textContent = KL.fmtJam(Math.floor(pas.jam));
    if (statusBerubah) { drawVital(el, true); if (["stabilisasi", "obat"].includes(pasTab)) drawList2(el); }
    const nx = $("#pNext", el), sisa = KL.sisaHasil2(pas, pasData, KAT);
    if (nx) { nx.hidden = !sisa; if (sisa) nx.textContent = `Ke hasil berikutnya · ${KL.fmtJam(Math.ceil(sisa))}`; }
    const siap = siapSekarang(), baru = [...siap].filter((id) => !pasSiap.has(id));
    pasSiap = siap;
    if (baru.length) {
      toast(baru.length === 1 ? `Hasil ${namaKat("penunjang", baru[0])} keluar` : `${baru.length} hasil penunjang keluar`);
      drawHasil(el);
      if (pasTab === "penunjang") drawList2(el);
    }
    $$("[data-sisa]", el).forEach((x) => { const h = KL.hasilPenunjang2(pas, pasData, KAT, x.dataset.sisa); if (h.status === "menunggu") x.textContent = KL.fmtJam(Math.ceil(h.sisaDetik)); });
    if (skorUlang || statusBerubah || baru.length) {
      const sk = $("#pSkor", el);
      if (sk) sk.textContent = skorTampil() ? ` · Skor ${KL.skorKatalog(pas, pasData, KAT).total.persen}%` : "";
    }
  }
  function tunggu2(el, detik, keHasil) {
    const st = pas.status;
    KL.majuJam2(pas, pasData, Math.ceil(detik), true);
    savePas();
    segarkan2(el, st !== pas.status, true);
    drawList2(el);
    drawLog(el);
    if (!keHasil) toast(`+${Math.round(detik / 60)} menit`);
  }
  function lakukan2(el, jenis, id, extra) {
    const st = pas.status;
    KL.aksiKatalog(pas, pasData, KAT, jenis, id, extra);
    pasPilih = null;
    savePas();
    segarkan2(el, st !== pas.status, true);
    if (["dd", "final", "klas", "disposisi"].includes(jenis)) drawPanel2(el); else drawList2(el, `${jenis}:${id}`);
    if (jenis === "penunjang") drawHasil(el);
    drawLog(el);
  }

  // Panel: search box + list for catalog tabs; the disposition tab is a form
  function drawPanel2(el) {
    const host = $("#pPanel", el), p = pasData;
    if (!host) return;
    if (pasTab === "disposisi") { drawDisposisi(el, host); return; }
    const idn = p.identitas || {};
    const kartu = pasTab !== "pasien" ? "" : `<div class="card pkartu">
      <div class="pkartu-g"><div><span class="label">Nama</span><b>${esc(idn.nama)}</b></div><div><span class="label">Umur</span><b>${esc(idn.umur)} tahun</b></div><div><span class="label">Jenis kelamin</span><b>${idn.jk === "P" ? "Perempuan" : "Laki-laki"}</b></div>${idn.pekerjaan ? `<div><span class="label">Pekerjaan</span><b>${esc(idn.pekerjaan)}</b></div>` : ""}</div>
      <p class="small" style="margin-top:12px"><span class="muted">Keluhan utama:</span> ${esc(p.keluhan)}</p>
      ${p.rps ? `<p class="small" style="margin-top:4px"><span class="muted">RPS singkat:</span> ${esc(p.rps)}</p>` : ""}
      <blockquote class="pquote">“${esc(p.pembuka)}”</blockquote></div>`;
    const PETUNJUK = {
      pasien: "Anamnesis per sistem. Tiap pertanyaan 15 detik.", pf: "Tiap pemeriksaan 30 detik.",
      stabilisasi: "Tiap tindakan 1 menit. Benar atau salahnya baru dinilai di debrief.",
      penunjang: "Memesan 30 detik; hasil keluar setelah waktu pemeriksaannya lewat. Pemeriksaan yang tidak tersedia di sini ditandai.",
      obat: "Pilih rute dan dosis, lalu Berikan. Tiap obat atau tindakan 1 menit.",
      edukasi: "Sampaikan butir yang tepat untuk pasien ini. Tiap butir 30 detik; butir yang keliru atau berlebihan mengurangi skor.", konsul: "Pilih cito atau elektif. Tiap konsul 1 menit.",
      dd: "Pilih semua diagnosis yang mungkin. Tidak memakan waktu. Diagnosis final dipilih di tab Disposisi.",
    };
    host.innerHTML = `${kartu}<div class="card"${kartu ? ' style="margin-top:12px"' : ""}>
      ${pasTab === "dd" ? '<div id="pDdKu"></div>' : ""}
      <input type="search" class="pcari" id="pCari" placeholder="Cari di katalog…" aria-label="Cari di katalog" value="${esc(pasCari[pasTab] || "")}" autocomplete="off">
      <p class="tiny muted" style="margin:-2px 0 8px">${PETUNJUK[pasTab]}</p>
      <div id="pList"></div></div>`;
    $("#pCari", host).addEventListener("input", (ev) => { pasCari[pasTab] = ev.target.value; drawList2(el); });
    drawList2(el);
  }

  // Catalog items of the current tab, grouped: [[group, items], …]
  function itemTab(tab) {
    const t = KAT.tindakan;
    const grup = (xs, kunci) => grupkan(xs.map((x) => ({ ...x, grup: kunci(x) })));
    if (tab === "pasien") return grup(KAT.anamnesis, (x) => x.grup);
    if (tab === "pf") return grup(KAT.pf, (x) => x.grup);
    if (tab === "stabilisasi") return grup(t.stabilisasi.map((x) => ({ ...x, tab: "stabilisasi" })), (x) => x.grup);
    if (tab === "penunjang") return grup(KAT.penunjang, (x) => (x.sub && x.sub !== x.grup ? `${x.grup}: ${x.sub}` : x.grup));
    if (tab === "obat") return [...grup(t.obat.map((x) => ({ ...x, tab: "obat" })), (x) => x.golongan), ...grup(t.prosedur.map((x) => ({ ...x, tab: "prosedur" })), (x) => x.grup)];
    if (tab === "konsul") return grup(KAT.konsul, (x) => x.grup);
    if (tab === "edukasi") return grup(KAT.edukasi, (x) => x.grup);
    if (tab === "dd") return grup(KAT.diagnosis, (x) => x.grup);
    return [];
  }
  const teksCari = (x) => normCari([x.label, x.aksi, x.teks, x.nama, x.grup, x.sub, x.golongan, ...(x.sinonim || [])].filter(Boolean).join(" "));
  const sudahTab = (tab, x) => tab === "pasien" ? pas.tanya.includes(x.id) : tab === "pf" ? pas.pf.includes(x.id) : tab === "penunjang" ? pas.pp[x.id] !== undefined
    : tab === "konsul" ? pas.konsul.some((y) => y.id === x.id) : tab === "edukasi" ? (pas.edukasi || []).includes(x.id) : tab === "dd" ? pas.dd.includes(x.id) : pas.tindakan.some((y) => y.id === x.id);

  function drawList2(el, baru) {
    const list = $("#pList", el);
    if (!list) return;
    const tab = pasTab, q = normCari(pasCari[tab]).trim();
    const groups = itemTab(tab).map(([g, xs]) => [g, q ? xs.filter((x) => teksCari(x).includes(q)) : xs]).filter(([, xs]) => xs.length);
    if (tab === "dd") drawDdKu(el);
    if (!groups.length) { list.innerHTML = `<p class="pempty">Tidak ada yang cocok dengan “${esc(pasCari[tab])}”.</p>`; return; }
    list.innerHTML = groups.map(([g, xs]) => {
      const k = `${tab}|${g}`, buka = q ? true : pasBuka.has(k) ? pasBuka.get(k) : BUKA_AWAL.has(k);
      const n = xs.filter((x) => sudahTab(tab, x)).length;
      const isi = tab === "dd"
        ? `<div class="pchips">${xs.map((x) => `<button type="button" class="pchip" data-dd="${esc(x.id)}" aria-pressed="${pas.dd.includes(x.id)}">${esc(x.nama)}</button>`).join("")}</div>`
        : `<div class="prows">${xs.map((x) => barisKat(tab, x, baru)).join("")}</div>`;
      return `<details class="pkat" data-g="${esc(k)}"${buka ? " open" : ""}><summary><span>${esc(g)}</span><span class="pkat-n">${n ? `${n}/` : ""}${xs.length}</span></summary>${isi}</details>`;
    }).join("");
    $$("details.pkat", list).forEach((d) => d.addEventListener("toggle", () => { if (!q) pasBuka.set(d.dataset.g, d.open); }));
    $$("[data-act]", list).forEach((b) => b.addEventListener("click", () => lakukan2(el, b.dataset.act, b.dataset.id)));
    $$("[data-beri]", list).forEach((b) => b.addEventListener("click", () => {
      const x = KL.indeksKatalog(KAT).tindakan.get(b.dataset.beri), rute = x.rute || [];
      if (!rute.length && !dosisChips(x).length) { lakukan2(el, "tindakan", x.id); return; }
      pasPilih = { id: x.id, rute: rute.length === 1 ? rute[0] : "", dosis: "" };
      drawList2(el);
    }));
    $$("[data-rute]", list).forEach((b) => b.addEventListener("click", () => { pasPilih.rute = b.dataset.rute; drawList2(el); }));
    $$("[data-dosis]", list).forEach((b) => b.addEventListener("click", () => { pasPilih.dosis = b.dataset.dosis; drawList2(el); }));
    $$("[data-konfirm]", list).forEach((b) => b.addEventListener("click", () => lakukan2(el, "tindakan", pasPilih.id, { rute: pasPilih.rute, dosis: pasPilih.dosis })));
    $$("[data-batal]", list).forEach((b) => b.addEventListener("click", () => { pasPilih = null; drawList2(el); }));
    $$("[data-konsul]", list).forEach((b) => b.addEventListener("click", () => lakukan2(el, "konsul", b.dataset.konsul, { cito: b.dataset.cito === "1" })));
    $$("[data-tunggu-hasil]", list).forEach((b) => b.addEventListener("click", () => { const h = KL.hasilPenunjang2(pas, pasData, KAT, b.dataset.tungguHasil); if (h.sisaDetik > 0) tunggu2(el, h.sisaDetik, true); }));
    $$("[data-dd]", list).forEach((b) => b.addEventListener("click", () => lakukan2(el, "dd", b.dataset.dd)));
    pasangThumb(list);
  }
  // Dose chips: adults see adult doses; children see child doses first, then adult ones (the classic trap)
  function dosisChips(x) {
    const d = x.dosis || {}, anak = KL.kelompokUsia(pasData.identitas.umur) !== "dewasa";
    return [...new Set(anak ? [...(d.anak || []), ...(d.dewasa || [])] : d.dewasa || [])];
  }
  function barisKat(tab, x, baru) {
    const p = pasData, BI = KL.BIAYA_KATALOG;
    if (tab === "pasien" || tab === "pf") {
      const jenis = tab === "pasien" ? "anamnesis" : "pf", buka = sudahTab(tab, x);
      let isi;
      if (!buka) isi = `<button type="button" class="pact" data-act="${jenis}" data-id="${esc(x.id)}">${esc(x.aksi)}</button>${biaya(BI[jenis])}`;
      else if (jenis === "anamnesis") isi = `<div class="pans">${esc(KL.jawabAnamnesis(p, KAT, x.id))}</div>`;
      else {
        const l = pas.log.find((y) => y.jenis === "pf" && y.id === x.id), o = ovr2("pf", x.id);
        isi = `<div class="pans">${renderIsi(KL.temuanPF(p, KAT, x.id, vitalPada(l ? l.t : pas.jam)))}${thumbs(o && o.gambar, "pf:" + x.id)}</div>`;
      }
      return baris(x.id, x.label, isi, buka, baru === `${jenis}:${x.id}`);
    }
    if (tab === "penunjang") {
      const h = KL.hasilPenunjang2(pas, p, KAT, x.id), ada = KL.tersediaPenunjang(p, KAT, x.id);
      const isi = h.status === "belum"
        ? `<button type="button" class="pact" data-act="penunjang" data-id="${esc(x.id)}">Pesan</button>${ada ? `${biaya(BI.penunjang)}<span class="pcost">hasil ± ${x.waktuMenit} mnt</span>` : `<span class="pcost ptidak">Tidak tersedia di ${esc(settingLabel(p))}</span>`}`
        : h.status === "menunggu" ? `<div class="pans muted">Menunggu hasil · <span class="num" data-sisa="${esc(x.id)}">${KL.fmtJam(Math.ceil(h.sisaDetik))}</span> <button type="button" class="btn btn-wait btn-sm" data-tunggu-hasil="${esc(x.id)}">Tunggu hasil ini</button></div>`
        : h.status === "tidak-tersedia" ? `<div class="pans muted">Tidak tersedia di ${esc(settingLabel(p))}; tidak ada hasil.</div>`
        : `<div class="pans"><span class="pselesai-lg">Selesai ✓ <span class="tiny muted" style="font-weight:400">· lihat panel Hasil</span></span><div class="phasil-hp">${renderIsi(KL.teksHasil(p, KAT, x.id))}${thumbs((ovr2("penunjang", x.id) || {}).gambar, "penunjang:" + x.id)}</div></div>`;
      return baris(x.id, x.label, isi, h.status !== "belum", baru === `penunjang:${x.id}`);
    }
    if (tab === "edukasi") {
      const l = (pas.edukasi || []).includes(x.id) && pas.log.find((y) => y.jenis === "edukasi" && y.id === x.id);
      const isi = l ? `<div class="pans"><span class="tiny muted">Menit ke-${Math.round(l.t / 60)}</span><br>${esc(x.teks)}</div>`
        : `<button type="button" class="pact" data-act="edukasi" data-id="${esc(x.id)}">${esc(x.teks)}</button>${biaya(BI.edukasi)}`;
      return baris(x.id, x.label, isi, !!l, baru === `edukasi:${x.id}`);
    }
    if (tab === "konsul") {
      const g = pas.konsul.find((y) => y.id === x.id);
      const isi = g ? `<div class="pans"><span class="tiny muted">Menit ke-${Math.round(g.t / 60)} · ${g.cito ? "Cito" : "Elektif"}</span><br>Konsul terkirim; dokter spesialis akan menindaklanjuti.</div>`
        : `<div class="pchips"><button type="button" class="pchip" data-konsul="${esc(x.id)}" data-cito="1">Cito</button><button type="button" class="pchip" data-konsul="${esc(x.id)}" data-cito="0">Elektif</button></div>${biaya(BI.konsul)}`;
      return baris(x.id, x.nama, isi, !!g, baru === `konsul:${x.id}`);
    }
    // stabilisation, drugs and procedures
    const g = pas.tindakan.find((y) => y.id === x.id);
    let isi;
    if (g) {
      const st = g.statusKe && (p.status || []).find((s) => s.id === g.statusKe), o = ovr2("tindakan", x.id);
      isi = `<div class="pans"><span class="tiny muted">Menit ke-${Math.round(g.t / 60)}${g.rute ? " · " + esc(g.rute) : ""}${g.dosis ? " · " + esc(g.dosis) : ""}</span><br>${esc(st ? st.deskripsi : (o && o.respons) || "Tidak tampak perubahan.")}</div>`;
    } else if (pasPilih && pasPilih.id === x.id) {
      const rute = x.rute || [], ds = acakTetap(dosisChips(x), pas.id + x.id), siap = (!rute.length || pasPilih.rute) && (!ds.length || pasPilih.dosis);
      isi = `<div class="ppilih">
        ${rute.length > 1 ? `<div class="ppilih-l">Rute</div><div class="pchips">${rute.map((r) => `<button type="button" class="pchip" data-rute="${esc(r)}" aria-pressed="${pasPilih.rute === r}">${esc(r)}</button>`).join("")}</div>` : rute.length ? `<div class="tiny muted">Rute: ${esc(rute[0])}</div>` : ""}
        ${ds.length ? `<div class="ppilih-l">Dosis</div><div class="pchips">${ds.map((d) => `<button type="button" class="pchip" data-dosis="${esc(d)}" aria-pressed="${pasPilih.dosis === d}">${esc(d)}</button>`).join("")}</div>` : ""}
        <div class="row" style="gap:6px"><button type="button" class="btn btn-primary btn-sm" data-konfirm${siap ? "" : " disabled"}>${x.tab === "obat" ? "Berikan" : "Lakukan"}</button><button type="button" class="btn btn-ghost btn-sm" data-batal>Batal</button>${biaya(BI.tindakan)}</div></div>`;
    } else isi = `<button type="button" class="pact" data-beri="${esc(x.id)}">${x.tab === "obat" ? "Berikan" : "Lakukan"}</button>${biaya(BI.tindakan)}`;
    return baris(x.id, x.nama, isi, !!g, baru === `tindakan:${x.id}`);
  }
  // Chosen differentials on top of the Differential tab
  function drawDdKu(el) {
    const box = $("#pDdKu", el);
    if (!box) return;
    box.innerHTML = `<div class="label" style="margin-bottom:8px">Differential kamu (${pas.dd.length})</div>${pas.dd.length
      ? `<div class="pchips" style="margin-bottom:12px">${pas.dd.map((id) => `<button type="button" class="pchip" data-ddku="${esc(id)}" aria-pressed="true" aria-label="Hapus ${esc(namaKat("dd", id))}">${esc(namaKat("dd", id))} ×</button>`).join("")}</div>`
      : '<p class="small muted" style="margin-bottom:12px">Belum ada. Pilih semua diagnosis yang mungkin dari daftar di bawah.</p>'}`;
    $$("[data-ddku]", box).forEach((b) => b.addEventListener("click", () => lakukan2(el, "dd", b.dataset.ddku)));
  }
  function drawDisposisi(el, host) {
    const d = pasData.diagnosis || {};
    const klas = (d.klasifikasi || []).map((q, i) => `<div class="label" style="margin:18px 0 8px">${esc(q.tanya)} <span class="tiny muted">(pilih satu)</span></div>
      <div class="pchips">${acakTetap(q.opsi, pas.id + pasData.id + "k" + i).map((o) => `<button type="button" class="pchip" data-klas="${i}" data-teks="${esc(o.teks)}" aria-pressed="${pas.klas[i] === o.teks}">${esc(o.teks)}</button>`).join("")}</div>`).join("");
    host.innerHTML = `<div class="card">
      <div class="label" style="margin-bottom:8px">Diagnosis final <span class="tiny muted">(pilih dari differential)</span></div>
      ${pas.dd.length ? `<div class="pchips">${pas.dd.map((id) => `<button type="button" class="pchip" data-final="${esc(id)}" aria-pressed="${pas.final === id}">${esc(namaKat("dd", id))}</button>`).join("")}</div>`
        : '<div class="soft small">Differential masih kosong. Pilih dulu semua diagnosis yang mungkin di tab Differential. <button type="button" class="btn btn-soft btn-sm" id="pKeDd" style="margin-left:6px">Buka Differential</button></div>'}
      ${klas}
      <div class="label" style="margin:18px 0 8px">Disposisi</div>
      <div class="pchips">${KAT.disposisi.map((x) => `<button type="button" class="pchip" data-disp="${esc(x.id)}" aria-pressed="${pas.disposisi === x.id}">${esc(x.nama)}</button>`).join("")}</div>
      <div class="row" style="margin-top:18px;gap:10px"><button type="button" class="btn btn-primary btn-sm" id="pSelesai2">Selesai dan lihat debrief</button><span class="tiny muted">Konsul dipilih di tab Konsul.</span></div></div>`;
    $$("[data-final]", host).forEach((b) => b.addEventListener("click", () => lakukan2(el, "final", b.dataset.final)));
    $$("[data-klas]", host).forEach((b) => b.addEventListener("click", () => lakukan2(el, "klas", "", { i: Number(b.dataset.klas), teks: b.dataset.teks })));
    $$("[data-disp]", host).forEach((b) => b.addEventListener("click", () => lakukan2(el, "disposisi", b.dataset.disp)));
    $("#pSelesai2", host).addEventListener("click", konfirmSelesai2);
    const ke = $("#pKeDd", host);
    if (ke) ke.addEventListener("click", () => { const b = $('[data-tab="dd"]', el); if (b) b.click(); });
  }
  // Results panel: every ordered test, newest first (beside the list on laptops, on top of Penunjang on phones)
  function drawHasil(el) {
    const box = $("#pHasil", el);
    if (!box) return;
    const ids = Object.keys(pas.pp).sort((a, b) => pas.pp[b] - pas.pp[a]);
    box.innerHTML = `<div class="card"><div class="label" style="margin-bottom:4px">Hasil (${ids.length})</div>${ids.length ? ids.map((id) => {
      const h = KL.hasilPenunjang2(pas, pasData, KAT, id);
      const st = h.status === "ada" ? "" : h.status === "menunggu" ? `<span class="tiny muted">menunggu · <span class="num" data-sisa="${esc(id)}">${KL.fmtJam(Math.ceil(h.sisaDetik))}</span></span>` : '<span class="tiny ptidak">tidak tersedia</span>';
      return `<div class="phasil-i"><div class="row" style="gap:8px"><b class="small grow">${esc(namaKat("penunjang", id))}</b>${st}</div>${h.status === "ada" ? `<div class="small" style="margin-top:4px">${renderIsi(KL.teksHasil(pasData, KAT, id))}</div>${thumbs((ovr2("penunjang", id) || {}).gambar, "penunjang:" + id)}` : ""}</div>`;
    }).join("") : '<p class="small muted" style="margin-top:6px">Belum ada pemeriksaan yang dipesan.</p>'}</div>`;
    pasangThumb(box);
  }
  function pasangThumb(host) {
    $$("[data-thumb]", host).forEach((b) => b.addEventListener("click", () => {
      const [area, id] = b.dataset.thumb.split(":"), o = ovr2(area, id);
      if (o && o.gambar) openViewer(o.gambar.map((g) => ({ src: g.src, label: namaKat(area, id) })), Number(b.dataset.i));
    }));
  }
  // Time-stamped case log: every action, wait and change in the patient's condition
  function logBaris(ses, p) {
    const st = (sid) => (p.status || []).find((x) => x.id === sid);
    const xs = (ses.log || []).map((l) => {
      const nama = l.jenis === "tunggu" ? `${Math.round(Number(l.info) / 60)} menit` : l.jenis === "klas" ? l.info : namaKat(l.jenis, l.id);
      const info = l.jenis === "tunggu" || l.jenis === "klas" ? "" : l.info || "";
      return { t: l.t, teks: `${NAMA_JENIS[l.jenis] || l.jenis}: ${nama}${info ? ` (${info})` : ""}` };
    });
    for (const r of (ses.riwayatStatus || []).slice(1)) { const s = st(r.id); if (s) xs.push({ t: r.t, teks: `Kondisi: ${s.deskripsi}`, status: true }); }
    return xs.sort((a, b) => a.t - b.t);
  }
  const logHtml = (xs) => (xs.length ? `<ol class="plog">${xs.map((x) => `<li${x.status ? ' class="pst"' : ""}><span class="num">${KL.fmtJam(Math.floor(x.t))}</span><span>${esc(x.teks)}</span></li>`).join("")}</ol>` : '<p class="small muted">Belum ada aksi.</p>');
  function drawLog(el) {
    const box = $("#pLogBox", el);
    if (!box) return;
    box.innerHTML = pasLog ? `<div class="card" style="margin-bottom:12px"><div class="label" style="margin-bottom:6px">Log kasus</div>${logHtml(logBaris(pas, pasData))}</div>` : "";
  }
  function selesaiPasien2() {
    const skor = KL.skorKatalog(pas, pasData, KAT);
    const { id, caseId, jam, tanya, pf, pp, tindakan, konsul, dd, final, klas, disposisi, riwayatStatus, log } = pas, edukasi = pas.edukasi || [];
    const e = { id, t: now(), caseId, format: 2, jam: Math.floor(jam), skor, ses: { tanya, pf, pp, tindakan, konsul, edukasi, dd, final, klas, disposisi, riwayatStatus, log } };
    lsSet(PAS_RIW, JSON.stringify([e, ...pasRiwayat().filter((x) => x.id !== e.id)].slice(0, 50)));
    pas = null; savePas();
    go("#/pasien-hasil/" + e.id);
  }

  async function vPasienHasil2(el, e, kasus) {
    const [p, kat] = await Promise.all([ambilPasien(e.caseId), ambilKatalog()]);
    if (!el.isConnected) return;
    if (!p || !kat) { el.insertAdjacentHTML("beforeend", '<div class="err" role="alert">Data pasien tidak dapat dimuat. Periksa koneksi lalu muat ulang halaman. <a href="#/pasien">Kembali ke Pasien</a></div>'); return; }
    const sk = e.skor, fmt = (x) => Number(x).toLocaleString("id-ID"), simpanPd = pasData;
    pasData = p;
    const segLabel = (s) => { const [bid, kid] = String(s).split("/"), b = kasus.bagian.find((x) => x.id === bid), k = b && (b.komponen || []).find((x) => x.id === kid); return k ? `${JENIS[b.jenis] || b.jenis}: ${k.label}` : ""; };
    const segs = [...new Set(sk.terlewat.flatMap((t) => t.segmen || []))];
    const kartu = segs.map((s) => { const [bid, kid] = s.split("/"); return KL.kompCardId(kasus.id, bid, kid); }).filter((cid) => CARDS.some((c) => c.id === cid));
    const sudah = kartu.length > 0 && kartu.every((cid) => S.srs[cid] && S.srs[cid].due <= now());
    const li = (chip, cls, judul, ket) => `<li><span class="chip ${cls}">${esc(chip)}</span><span><b>${esc(judul)}</b>${ket ? `<span class="q">${esc(ket)}</span>` : ""}</span></li>`;
    const nmT = (id) => namaKat("tindakan", id), nmD = (id) => namaKat("dd", id);
    const diag = [
      ...sk.pengecoh.map((x) => li(x.sebagai === "final" ? "Final kurang tepat" : "Differential kurang tepat", x.sebagai === "final" ? "chip-red" : "chip-amber", x.nama, x.alasan)),
      ...sk.ddTerlewat.map((x) => li(x.id === sk.finalBenar ? "Kunci tidak ada di differential" : "DD wajib terlewat", x.id === sk.finalBenar ? "chip-red" : "", x.nama, x.alasan)),
      ...sk.penyertaTerlewat.map((x) => li("Penyerta terlewat", "", x.nama, x.alasan)),
    ];
    const buruk = [
      ...sk.berbahaya.map((x) => li(x.jenis === "edukasi" ? "Edukasi berbahaya" : "Berbahaya", "chip-red", x.nama, x.alasan)),
      ...sk.salah.map((x) => li(x.jenis === "edukasi" ? "Edukasi keliru" : "Salah", "chip-amber", x.nama, x.alasan)),
      ...sk.dosisSalah.map((x) => li(x.masalah === "rute" ? "Rute" : "Dosis", "chip-amber", nmT(x.id), `Kamu memilih ${x.dipilih || "(kosong)"}. Sesuai kunci: ${x.benar}${(p.tindakan[x.id] || {}).dosisDiterima ? ` (juga diterima: ${p.tindakan[x.id].dosisDiterima.join(", ")})` : ""}.${x.masalah === "dosis" && (p.tindakan[x.id] || {}).catatanDosis ? " " + p.tindakan[x.id].catatanDosis : ""}`)),
      ...sk.waktuSalah.map((x) => li("Waktu", "chip-amber", nmT(x.id), x.alasan)),
    ];
    // dose notes for treatments given with a correct dose where the case explains the dosing rule
    const catDosis = (e.ses.tindakan || []).filter((g) => { const o = p.tindakan[g.id] || {}; return o.catatanDosis && !sk.dosisSalah.some((x) => x.id === g.id && x.masalah === "dosis"); })
      .map((g) => li("Dosis", "chip-green", `${nmT(g.id)} ${g.dosis || ""}`.trim(), p.tindakan[g.id].catatanDosis));
    const netral = [
      ...(e.ses.tindakan || []).filter((g) => (p.tindakan[g.id] || {}).nilai === "netral").map((g) => li("Tidak dinilai", "", nmT(g.id), p.tindakan[g.id].alasan)),
      ...(e.ses.konsul || []).filter((g) => ((p.konsul || {})[g.id] || {}).nilai === "netral").map((g) => li("Tidak dinilai", "", namaKat("konsul", g.id), p.konsul[g.id].alasan)),
    ];
    const NAMA2 = { ...NAMA_AREA, penunjang: "Penunjang", konsul: "Konsul" };
    const judulTerlewat = (t) => {
      if (t.jenis === "tindakan") { const o = p.tindakan[t.id] || {}; return `${nmT(t.id)}${o.dosis ? ` ${o.dosis}` : ""}${o.rute ? ` (${o.rute})` : ""}`; }
      return namaKat(t.jenis, t.id);
    };
    const dsp = sk.disposisiSalah;
    const ses2 = { ...e.ses, log: e.ses.log || [] };
    el.insertAdjacentHTML("beforeend", `
      <div class="row" style="margin-bottom:10px"><a class="btn btn-ghost btn-sm" href="#/pasien">${ICON.left}<span>Pasien</span></a></div>
      <div class="card"><div class="row" style="gap:18px;align-items:center">
        <div class="ring" style="--p:${sk.total.persen};--c:${scoreColor(sk.total.persen)}" role="img" aria-label="Skor ${sk.total.persen} persen"><div><b class="num">${sk.total.persen}%</b><span class="tiny muted">${fmt(sk.total.kena)}/${sk.total.total}</span></div></div>
        <div class="grow"><div class="row" style="gap:6px;margin-bottom:6px"><span class="chip">${esc(kasus.stase)}</span><span class="chip chip-blue">${esc(settingLabel(p))}</span><span class="tiny muted ai-label">Kasus simulasi AI</span></div>
          <h2>${esc(kasus.judul)}</h2><p class="small muted" style="margin-top:4px">${esc(fmtTgl(e.t))} · waktu simulasi ${KL.fmtJam(e.jam)}</p></div></div>
        <div class="row" style="margin-top:14px"><a class="btn btn-soft btn-sm" href="#/belajar/${kasus.id}">Buka di Belajar</a><a class="btn btn-soft btn-sm" href="#/pasien">Pasien lain</a></div></div>
      <div class="card"><div class="label" style="margin-bottom:10px">Skor per area</div><div class="stack">${Object.entries(sk.area).map(([k, a]) => `<div><div class="row small"><span class="grow">${NAMA2[k] || k}</span><span class="num muted">${fmt(a.kena)}/${a.total}</span></div><div class="bar" style="margin-top:4px"><i style="width:${a.persen}%;background:${scoreColor(a.persen)}"></i></div></div>`).join("")}</div>
        ${sk.tidakPerlu.length ? '<p class="tiny muted" style="margin-top:10px">Pemeriksaan, obat, konsul, atau edukasi yang tidak perlu masing-masing mengurangi 0,25 poin dari areanya.</p>' : ""}</div>
      <div class="card"><div class="label" style="margin-bottom:8px">Diagnosis</div>
        <p class="small">${sk.finalOk ? '<span class="chip chip-green">Benar</span>' : '<span class="chip chip-red">Belum tepat</span>'} Diagnosis final kamu: <b>${esc(sk.final ? nmD(sk.final) : "(kosong)")}</b>; kunci: <b>${esc(nmD(sk.finalBenar))}</b></p>
        ${sk.klas.map((k) => `<p class="small" style="margin-top:6px">${esc(k.tanya)} ${k.ok ? '<span class="chip chip-green">Benar</span>' : '<span class="chip chip-red">Belum tepat</span>'} Jawabanmu: <b>${esc(k.pilih || "(kosong)")}</b>; kunci: <b>${esc(k.benar)}</b>${k.alasan ? `<span class="q">${esc(k.alasan)}</span>` : ""}</p>`).join("")}
        ${diag.length ? `<ul class="poin" style="margin-top:10px">${diag.join("")}</ul>` : ""}
        <p class="small muted" style="margin-top:8px">Differential kamu: ${esc((e.ses.dd || []).map(nmD).join(", ") || "(kosong)")}</p></div>
      ${sk.terlewat.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Item kunci yang terlewat</div><ul class="poin">${sk.terlewat.map((t) => `<li><span class="chip">${esc(NAMA2[t.jenis] || t.jenis)}</span><span><b>${esc(judulTerlewat(t))}</b>${t.detail ? `<span class="q">${esc(t.detail)}</span>` : ""}${(t.segmen || []).length ? `<span class="q">${esc(t.segmen.map(segLabel).filter(Boolean).join("; "))}</span> <a class="tiny" href="#/belajar/${kasus.id}">Lihat di Belajar</a>` : ""}</span></li>`).join("")}</ul>
        ${kartu.length ? `<div class="row" style="margin-top:10px">${sudah ? '<span class="chip chip-green">Sudah masuk flashcard</span>' : `<button type="button" class="btn btn-primary btn-sm" id="pHaf">${ICON.cards}<span>Masukkan ${kartu.length} kartu ke flashcard kasus ini</span></button>`}</div>` : ""}</div>` : ""}
      ${buruk.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Tindakan atau edukasi yang berbahaya, salah, atau tidak tepat dosis/waktu</div><ul class="poin">${buruk.join("")}</ul></div>` : ""}
      ${sk.tidakPerlu.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Tidak perlu (penalti kecil)</div><ul class="poin">${sk.tidakPerlu.map((x) => li(NAMA2[x.jenis] || x.jenis, "", x.nama, x.alasan || "")).join("")}</ul></div>` : ""}
      ${netral.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Boleh, tetapi tidak dinilai</div><ul class="poin">${netral.join("")}</ul></div>` : ""}
      ${sk.konsul.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Konsul</div><ul class="poin">${sk.konsul.map((k) => li(k.ok ? "Tepat" : k.diminta ? "Urgensi salah" : "Terlewat", k.ok ? "chip-green" : k.diminta ? "chip-amber" : "chip-red", `${k.nama}${k.urgensi ? ` (${k.urgensi})` : ""}`, k.alasan)).join("")}</ul></div>` : ""}
      ${catDosis.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Catatan dosis</div><ul class="poin">${catDosis.join("")}</ul></div>` : ""}
      <div class="card"><div class="label" style="margin-bottom:8px">Disposisi</div>
        <p class="small">${dsp ? '<span class="chip chip-red">Belum tepat</span>' : e.ses.disposisi ? '<span class="chip chip-green">Benar</span>' : '<span class="chip chip-red">Belum dipilih</span>'} Pilihanmu: <b>${esc(e.ses.disposisi ? namaKat("disposisi", e.ses.disposisi) : "(kosong)")}</b>; kunci: <b>${esc(namaKat("disposisi", sk.disposisiBenar))}</b>${dsp && dsp.alasan ? `<span class="q">${esc(dsp.alasan)}</span>` : ""}</p></div>
      ${sk.target.length ? `<div class="card"><div class="label" style="margin-bottom:8px">Target waktu</div><ul class="poin">${sk.target.map((t) => `<li><span class="chip ${t.ok ? "chip-green" : "chip-red"}">${t.ok ? "Tercapai" : "Terlewat"}</span><span>${esc(t.label)} <span class="muted">(${t.menit === null ? "tidak dilakukan" : "menit ke-" + t.menit})</span></span></li>`).join("")}</ul></div>` : ""}
      <div class="card"><details><summary class="label">Log kasus</summary><div style="margin-top:8px">${logHtml(logBaris(ses2, p))}</div></details></div>
      ${(p.catatan || []).length ? `<div class="card"><div class="label" style="margin-bottom:8px">Catatan slide</div>${p.catatan.map((t) => renderCatatan({ catatan: t })).join("")}</div>` : ""}`);
    pasData = simpanPd;
    if ($("#pHaf", el)) $("#pHaf", el).addEventListener("click", () => { const t = now(); kartu.forEach((cid) => (S.srs[cid] = KL.jatuhTempo(S.srs[cid], t))); save(); render(); toast(`${kartu.length} kartu masuk flashcard.`); });
  }

  // ----- Hafalan -----
  let hafOpt = { caseId: "", stase: "", jenis: "", tipe: "" }, hafalCustom = null, hq = [], hShow = false, hDone = 0, hafBalik = "#/belajar";
  const hafCards = () => CARDS.filter((c) => tambahanOn() || !c.tambahan);
  function hafQueue() {
    return KL.queue(CARDS, S.srs, now(), { ...hafOpt, tambahan: tambahanOn(), baruPerHari: S.set.baruPerHari, baruHariIni: S.baru[KL.dayKey(now())] || 0 });
  }
  function vHafalan(el, arg) {
    if (arg === "sesi") return vHafalSesi(el);
    go("#/belajar"); return; // flashcards now live on each case page
    const q = hafQueue();
    const nDue = q.filter((c) => S.srs[c.id]).length, nBaru = q.length - nDue;
    const filtered = KL.queue(CARDS, {}, now(), { ...hafOpt, tambahan: tambahanOn(), baruPerHari: 1e9 }).length;
    el.insertAdjacentHTML("beforeend", `
      <div style="margin:6px 0 14px"><h1>Hafalan</h1><p class="muted" style="margin-top:4px">Kartu poin, plus kartu per komponen jawaban (label di depan, isi di belakang). Nilai: Lagi, Sulit, Bisa.</p></div>
      <div class="card">
        <div class="stats" style="margin-bottom:14px">
          <div class="stat"><div class="v num">${nDue}</div><div class="small muted">jatuh tempo</div></div>
          <div class="stat"><div class="v num">${nBaru}</div><div class="small muted">kartu baru hari ini</div></div>
          <div class="stat"><div class="v num">${filtered}</div><div class="small muted">kartu sesuai filter</div></div>
        </div>
        <button type="button" class="btn btn-primary btn-lg btn-block" id="mulaiH" ${q.length ? "" : "disabled"}>${q.length ? `Mulai hafalan (${q.length} kartu)` : "Tidak ada kartu jatuh tempo"}</button>
        <details style="margin-top:12px" ${hafOpt.caseId || hafOpt.stase || hafOpt.jenis || hafOpt.tipe ? "open" : ""}>
          <summary class="small" style="cursor:pointer;font-weight:600">Filter</summary>
          <div class="stack" style="margin-top:12px">
            <label class="small">Kasus<select id="hKasus"><option value="">Semua kasus</option>${CASES.map((c) => `<option value="${c.id}" ${c.id === hafOpt.caseId ? "selected" : ""}>${esc(c.judul)}</option>`).join("")}</select></label>
            <div class="filters" style="grid-template-columns:1fr 1fr">
              <label class="small">Stase<select id="hStase"><option value="">Semua stase</option>${staseList().map((s) => `<option ${s === hafOpt.stase ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></label>
              <label class="small">Jenis poin<select id="hJenis"><option value="">Semua</option>${Object.entries(JENIS_POIN).map(([k, v]) => `<option value="${k}" ${k === hafOpt.jenis ? "selected" : ""}>${v}</option>`).join("")}</select></label>
            </div>
            <label class="small">Tipe kartu<select id="hTipe">${[["", "Semua"], ["poin", "Poin"], ["komponen", "Komponen"]].map(([v, l]) => `<option value="${v}" ${v === hafOpt.tipe ? "selected" : ""}>${l}</option>`).join("")}</select></label>
            <p class="tiny muted">Kartu baru per hari: ${S.set.baruPerHari} (ubah di Pengaturan).</p>
          </div>
        </details>
      </div>`);
    const upd = (k) => (e) => { hafOpt[k] = e.target.value; if (k === "caseId" && e.target.value) hafOpt.stase = ""; render(); };
    $("#hKasus", el).addEventListener("change", upd("caseId"));
    $("#hStase", el).addEventListener("change", upd("stase"));
    $("#hJenis", el).addEventListener("change", upd("jenis"));
    $("#hTipe", el).addEventListener("change", upd("tipe"));
    $("#mulaiH", el).addEventListener("click", () => { hafalCustom = null; hq = q.slice(); hShow = false; hDone = 0; go("#/hafalan/sesi"); });
  }
  function vHafalSesi(el) {
    if (hafalCustom) {
      const want = new Set(hafalCustom);
      hq = CARDS.filter((c) => want.has(c.id));
      hafalCustom = null; hShow = false; hDone = 0;
    }
    const card = hq[0];
    if (!card) {
      el.insertAdjacentHTML("beforeend", `<div class="card" style="max-width:640px;margin:20px auto;text-align:center"><h2>${hDone ? "Selesai" : "Tidak ada kartu"}</h2><p class="muted small" style="margin-top:6px">${hDone ? `${hDone} kartu diulang di sesi ini.` : "Tidak ada kartu jatuh tempo untuk kasus ini."}</p><div class="row" style="justify-content:center;margin-top:14px"><a class="btn btn-primary" href="${esc(hafBalik)}">Kembali</a></div></div>`);
      return;
    }
    const kasus = BYID.get(card.caseId), b = kasus && kasus.bagian.find((x) => x.id === card.bagianId);
    const komp = card.tipe === "komponen" && b ? b.komponen.find((x) => x.id === card.kompId) : null;
    const belakang = komp
      ? `<div class="isi">${isiKomp(komp)}</div>${komp.catatan ? `<div style="margin-top:10px">${catatanKomp(komp)}</div>` : ""}`
      : `<ul class="poin">${card.back.map((t) => `<li><span class="bullet"></span><span>${esc(t)}</span></li>`).join("")}</ul>${b && b.catatan ? `<div style="margin-top:10px">${renderCatatan(b)}</div>` : ""}`;
    el.insertAdjacentHTML("beforeend", `
      <div style="max-width:680px;margin:0 auto">
        <div class="row" style="margin-bottom:10px"><a class="btn btn-ghost btn-sm" href="${esc(hafBalik)}">${ICON.left}<span>Kembali</span></a><span class="grow"></span><span class="tiny muted num">${hq.length} tersisa · ${hDone} selesai</span></div>
        <div class="card">
          <div class="row" style="margin-bottom:8px"><span class="chip">${esc(card.stase)}</span>${b ? `<span class="chip">${esc(JENIS[b.jenis] || b.jenis)}</span>` : ""}${card.jenis ? `<span class="chip chip-blue">${JENIS_POIN[card.jenis] || card.jenis}</span>` : ""}${komp ? '<span class="chip chip-blue">Komponen</span>' : ""}${b ? badgeTambahan(b) : ""}</div>
          ${kasus ? `<details><summary class="small muted" style="cursor:pointer">${esc(kasus.judul)}</summary><p class="small" style="margin-top:6px">${esc(kasus.vignette)}</p></details>` : ""}
          ${komp && dupJenis(kasus, b) ? `<p class="small muted" style="margin-top:12px">${esc(b.tanya)}</p>` : ""}
          <p class="fc-front" style="margin-top:12px">${esc(card.front)}</p>
          <div id="back" style="margin-top:14px">${hShow ? `<div class="reveal in">${belakang}</div>` : ""}</div>
        </div>
        <div class="card">
          ${hShow ? `<div class="fc-grade"><button type="button" class="btn btn-red" data-g="lagi">Lagi<small>10 menit</small></button><button type="button" class="btn btn-soft" data-g="sulit">Sulit<small>${ivlLabel(card, "sulit")}</small></button><button type="button" class="btn btn-green" data-g="bisa">Bisa<small>${ivlLabel(card, "bisa")}</small></button></div>`
            : `<button type="button" class="btn btn-primary btn-block" style="min-height:52px" id="tampil">Tampilkan jawaban</button>`}
          <p class="tiny muted" style="margin-top:8px;text-align:center">Keyboard: <kbd>Spasi</kbd> buka · <kbd>1</kbd> Lagi · <kbd>2</kbd> Sulit · <kbd>3</kbd> Bisa</p>
        </div>
      </div>`);
    const tampil = () => { hShow = true; render(); };
    const nilai = (g) => {
      const t = now();
      if (!S.srs[card.id]) { const k = KL.dayKey(t); S.baru[k] = (S.baru[k] || 0) + 1; }
      S.srs[card.id] = KL.review(S.srs[card.id], g, t);
      save();
      hq.shift();
      if (g === "lagi") hq.push(card);
      else hDone += 1;
      hShow = false;
      render();
    };
    if (!hShow) $("#tampil", el).addEventListener("click", tampil);
    $$("[data-g]", el).forEach((x) => x.addEventListener("click", () => nilai(x.dataset.g)));
    const key = (e) => {
      if ((e.target.closest && e.target.closest("input,textarea,select,button,summary")) || document.querySelector(".modal,.viewer")) return;
      if (!hShow && (e.key === " " || e.key === "Enter")) { e.preventDefault(); tampil(); }
      else if (hShow && ["1", "2", "3"].includes(e.key)) nilai(["lagi", "sulit", "bisa"][Number(e.key) - 1]);
    };
    document.addEventListener("keydown", key);
    onLeave(() => document.removeEventListener("keydown", key));
  }
  function ivlLabel(card, g) {
    const d = KL.review(S.srs[card.id], g, 0).ivl;
    return d + " hari";
  }

  // ===== Modals =====
  function openModal(html, { onClose } = {}) {
    const m = document.createElement("div");
    m.className = "modal";
    m.innerHTML = `<div class="card panel" role="dialog" aria-modal="true">${html}</div>`;
    const prev = document.activeElement;
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      document.removeEventListener("keydown", esc_);
      m.classList.add("closing");
      setTimeout(() => m.remove(), reduceMotion() ? 0 : 160);
      if (prev && prev.focus) prev.focus();
      onClose && onClose();
    };
    const esc_ = (e) => { if (e.key === "Escape") close(); };
    m.addEventListener("click", (e) => { if (e.target === m) close(); });
    document.addEventListener("keydown", esc_);
    document.body.appendChild(m);
    $$("[data-close]", m).forEach((b) => b.addEventListener("click", close));
    const f = $("input,button:not([data-close]),select,textarea", m.firstElementChild);
    if (f && window.matchMedia("(pointer: fine)").matches) f.focus();
    return { el: m.firstElementChild, close };
  }
  const modalHead = (title, sub) => `<div class="modal-h"><div><h2>${esc(title)}</h2>${sub ? `<p class="small muted" style="margin-top:2px">${esc(sub)}</p>` : ""}</div><button type="button" class="btn btn-ghost btn-icon btn-sm" data-close aria-label="Tutup">${ICON.x}</button></div>`;
  function infoBox(title, html, ok) {
    return new Promise((res) => {
      const m = openModal(`${modalHead(title)}${html}<div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="btn btn-primary" id="okBtn">${esc(ok)}</button></div>`, { onClose: () => res(true) });
      $("#okBtn", m.el).addEventListener("click", () => m.close());
    });
  }
  function confirmBox(title, body, ok, danger, batal = "Batal") {
    return new Promise((res) => {
      let v = false;
      const m = openModal(`${modalHead(title)}<p class="small">${esc(body)}</p><div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="btn btn-soft" data-close>${esc(batal)}</button><button type="button" class="btn ${danger ? "btn-red" : "btn-primary"}" id="okBtn">${esc(ok)}</button></div>`, { onClose: () => res(v) });
      $("#okBtn", m.el).addEventListener("click", () => { v = true; m.close(); });
    });
  }

  // ----- Settings -----
  function openSettings() {
    const m = openModal(`${modalHead("Pengaturan")}
      <div class="stack">
        <div class="row"><span class="grow small"><b>Tema</b></span><button type="button" class="btn btn-soft btn-sm" id="setTheme">${document.documentElement.classList.contains("dark") ? "Gelap" : "Terang"}</button></div>
        <label class="switch"><input type="checkbox" id="setTamb" ${tambahanOn() ? "checked" : ""}/> <span>Tampilkan bagian tambahan AI <span class="tiny muted">(belum diverifikasi; di Belajar, Simulasi, dan Hafalan)</span></span></label>
        <label class="row small"><span class="grow"><b>Kartu baru per hari</b></span><input type="number" id="setBaru" min="0" max="500" value="${S.set.baruPerHari}" style="width:96px" /></label>
        <div class="soft small"><b>Penyimpanan:</b> ${store.ok ? "browser ini" : "diblokir, progres tidak tersimpan"}${psyncCfg ? `<br><b>Sync pribadi:</b> ${esc(psyncStatus.text)}` : ""}<br><span class="tiny muted mono">Versi ${APP_VERSION}</span></div>
        <div id="resetBox"><button type="button" class="btn btn-ghost btn-sm" id="reset1" style="color:rgb(var(--r-600))">Reset progres…</button></div>
      </div>`);
    const el = m.el;
    $("#setTheme", el).addEventListener("click", (e) => { toggleTheme(); e.target.textContent = document.documentElement.classList.contains("dark") ? "Gelap" : "Terang"; });
    $("#setTamb", el).addEventListener("change", (e) => { S.set.tambahan = e.target.checked; S.setT = now(); save(); render(); });
    $("#setBaru", el).addEventListener("change", (e) => { const v = Math.max(0, Math.min(500, Math.round(Number(e.target.value) || 0))); e.target.value = v; S.set.baruPerHari = v; S.setT = now(); save(); render(); });
    $("#reset1", el).addEventListener("click", () => {
      $("#resetBox", el).innerHTML = `<div class="err"><p><b>Hapus semua progres?</b> Kasus dipelajari, kartu hafalan, dan riwayat ujian di perangkat ini dihapus. Perangkat lain yang tersinkron juga ikut tereset.</p><div class="row" style="margin-top:10px"><button type="button" class="btn btn-soft btn-sm" id="reset0">Batal</button><button type="button" class="btn btn-red btn-sm" id="reset2">Ya, hapus semua progres</button></div></div>`;
      $("#reset0", el).addEventListener("click", () => { m.close(); });
      $("#reset2", el).addEventListener("click", () => {
        const set = S.set, setT = S.setT;
        S = KL.emptyState(); S.set = set; S.setT = setT; S.resetAt = now();
        lsSet(SESI_KEY, null); ses = null;
        save(); m.close(); render(); toast("Progres direset.");
      });
    });
  }

  // ----- Theme -----
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    lsSet("kompre_theme", dark ? "dark" : "light");
    const meta = $("#themeColorMeta");
    if (meta) meta.setAttribute("content", dark ? "#07080a" : "#f5f5f6");
  }

  // ----- Pindah Device (short code via Worker /s, link #p= + QR as fallback) -----
  const SHORT_API = "https://recall-sync.farelldwipa.workers.dev/s";
  const SHORT_ABC = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  const fmtShort = (c) => c.slice(0, 4) + "-" + c.slice(4);
  function parseShort(raw) {
    const m = String(raw || "").match(/[#&?]s=([A-Za-z0-9-]+)/);
    const c = (m ? m[1] : String(raw || "").trim()).toUpperCase().replace(/[-\s]/g, "");
    return c.length === 8 && [...c].every((ch) => SHORT_ABC.includes(ch)) ? c : null;
  }
  async function fetchT(url, opts = {}, ms = 8000) {
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    const t = ctl ? setTimeout(() => ctl.abort(), ms) : null;
    try { return await fetch(url, { ...opts, cache: "no-store", signal: ctl ? ctl.signal : undefined }); } finally { if (t) clearTimeout(t); }
  }
  async function sha(s) {
    try { const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join(""); }
    catch (e) { return s.length + ":" + s.slice(-64); }
  }
  async function getShort(long) {
    if (!isHttp) return null;
    const fp = await sha(long);
    try { const c = JSON.parse(lsGet("kompre_short") || "null"); if (c && c.fp === fp && c.code && c.expires - Date.now() > 864e5) return c; } catch (e) {}
    try {
      const r = await fetchT(SHORT_API, { method: "POST", headers: { "Content-Type": "text/plain" }, body: long });
      if (!r.ok) return null;
      const j = await r.json();
      if (!j || !parseShort(j.code)) return null;
      const out = { fp, code: j.code, expires: j.expires || Date.now() + 7 * 864e5 };
      lsSet("kompre_short", JSON.stringify(out));
      return out;
    } catch (e) { return null; }
  }
  async function resolveShort(code) {
    let r;
    try { r = await fetchT(SHORT_API + "/" + code); } catch (e) { throw new Error("offline"); }
    if (r.status === 404) throw new Error("expired");
    if (!r.ok) throw new Error("offline");
    const j = await r.json().catch(() => null);
    if (!j || typeof j.data !== "string") throw new Error("expired");
    return j.data;
  }
  const baseUrl = () => location.href.split("#")[0].split("?")[0];
  function qrSvg(text) {
    try { const q = qrcode(0, "L"); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); } catch (e) { return null; }
  }
  function openPindah() {
    const m = openModal(`${modalHead("Pindah Device", "Pindahkan progres ke perangkat lain tanpa login akun")}
      <div class="soft" style="margin-bottom:12px">
        <div class="label" style="margin-bottom:4px">1. Buat kode dari perangkat ini</div>
        <p class="tiny muted" style="margin-bottom:10px">Scan QR dengan kamera HP, atau ketik kodenya di perangkat lain.</p>
        <div class="row" style="align-items:flex-start;gap:14px">
          <div id="qrBox">Membuat kode…</div>
          <div class="grow stack" style="min-width:180px">
            <div><div class="code" id="shortCode">…</div><p class="tiny muted" id="shortInfo"></p></div>
            <button type="button" class="btn btn-primary btn-sm btn-block" id="shareBtn" hidden>Bagikan link</button>
            <button type="button" class="btn btn-soft btn-sm btn-block" id="copyBtn" disabled>Salin link</button>
          </div>
        </div>
      </div>
      <div class="warn" style="margin-bottom:12px">${ICON.warn}<div>Kode berisi progres <b>saat dibuat</b> dan berlaku 7 hari. Di perangkat tujuan, progres <b>digabung</b> (yang terbaru menang), tidak ditimpa.</div></div>
      <div class="soft">
        <label class="label" for="impIn">2. Punya kode atau link?</label>
        <p class="tiny muted" style="margin:4px 0 8px">Ketik kode 8 karakter (misalnya K7P2-QX9M) atau tempel link Pindah Device.</p>
        <div class="row" style="flex-wrap:nowrap"><input type="text" id="impIn" class="mono" placeholder="Kode atau link…" autocomplete="off" autocapitalize="characters" spellcheck="false" /><button type="button" class="btn btn-green" id="impBtn">Gabungkan</button></div>
        <p class="tiny" id="impMsg" style="margin-top:6px"></p>
      </div>`);
    const el = m.el;
    let link = "";
    (async () => {
      const long = await encodeTransfer();
      const longLink = baseUrl() + "#p=" + long;
      const sh = await getShort(long);
      if (!el.isConnected) return;
      link = sh ? baseUrl() + "#s=" + sh.code : longLink;
      $("#shortCode", el).textContent = sh ? fmtShort(sh.code) : "—";
      $("#shortInfo", el).textContent = sh ? "Berlaku sampai " + new Date(sh.expires).toLocaleDateString("id-ID", { day: "numeric", month: "long" }) + "." : isHttp ? "Server kode pendek tidak terjangkau. Pakai link atau QR." : "Kode pendek butuh situs dibuka lewat http(s). Pakai link.";
      const svg = qrSvg(link);
      $("#qrBox", el).innerHTML = svg || "Progres terlalu besar untuk QR. Pakai kode atau link.";
      $("#copyBtn", el).disabled = false;
      if (navigator.share) $("#shareBtn", el).hidden = false;
    })();
    $("#copyBtn", el).addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(link); toast("Link disalin."); } catch (e) { window.prompt("Salin link ini:", link); }
    });
    $("#shareBtn", el).addEventListener("click", () => navigator.share({ title: "Progres Kompre Lisan", url: link }).catch(() => {}));
    const imp = async () => {
      const msg = $("#impMsg", el);
      msg.style.color = ""; msg.textContent = "Memuat…";
      try {
        await importTransfer($("#impIn", el).value);
        m.close();
      } catch (e) { msg.style.color = "rgb(var(--r-600))"; msg.textContent = transferErr(e); }
    };
    $("#impBtn", el).addEventListener("click", imp);
    $("#impIn", el).addEventListener("keydown", (e) => { if (e.key === "Enter") imp(); });
  }
  const transferErr = (e) => e && e.message === "offline" ? "Server kode pendek tidak terjangkau. Pastikan perangkat terhubung ke internet, lalu coba lagi."
    : e && e.message === "expired" ? "Kode sudah kedaluwarsa (berlaku 7 hari) atau salah ketik. Buat kode baru dari perangkat yang progresnya paling baru."
    : e && e.message === "batal" ? "Dibatalkan." : "Kode atau link tidak dikenali.";
  const encodeTransfer = () => KL.encodeTransfer(S);
  async function importTransfer(raw) {
    raw = String(raw || "").trim();
    let long = null;
    const p = raw.match(/[#&]p=(KL[01]\.[A-Za-z0-9_-]+)/);
    if (p) long = p[1];
    else if (/^KL[01]\./.test(raw)) long = raw;
    else { const c = parseShort(raw); if (!c) throw new Error("format"); long = await resolveShort(c); }
    const inc = await KL.decodeTransfer(long);
    const n = (o) => Object.keys(o).length;
    const ok = await confirmBox("Gabungkan progres?", `Progres masuk: ${Object.values(inc.belajar).filter((b) => b.selesai).length} kasus dipelajari, ${n(inc.srs)} kartu, ${inc.riwayat.length} riwayat ujian. Progres di perangkat ini tetap ada; yang terbaru menang.`, "Gabungkan");
    if (!ok) throw new Error("batal");
    S = KL.mergeState(S, inc);
    rapikan(S);
    save(); render();
    toast("Progres digabung.");
  }

  // ----- Private sync (hidden; type "syncdevice" in the search box) -----
  const PSYNC_LS = "kompre_psync", PSYNC_PATH = "/kompre", PSYNC_DEFAULT = "https://recall-sync.farelldwipa.workers.dev";
  let psyncCfg = null, psyncBusy = false, psyncAgain = false, psyncTimer = null, psyncApplying = false, psyncStatus = { kind: "off", text: "Belum diaktifkan" };
  try { const c = JSON.parse(lsGet(PSYNC_LS) || "null"); psyncCfg = c && c.url && c.token ? c : null; } catch (e) {}
  if (psyncCfg) psyncStatus = { kind: "idle", text: "Aktif" };
  const psyncSave = () => lsSet(PSYNC_LS, psyncCfg ? JSON.stringify(psyncCfg) : null);
  // Per-device id for the shared daily write counter (State.sync).
  const psyncDev = lsGet("kompre_dev") || (() => { const d = Math.random().toString(36).slice(2, 10); lsSet("kompre_dev", d); return d; })();
  const noSync = (s) => { const { sync, ...rest } = s; return rest; };
  const canon = (v) => Array.isArray(v) ? "[" + v.map(canon).join(",") + "]" : v && typeof v === "object" ? "{" + Object.keys(v).sort().map((k) => JSON.stringify(k) + ":" + canon(v[k])).join(",") + "}" : JSON.stringify(v === undefined ? null : v);
  function psyncSet(kind, text) { psyncStatus = { kind, text }; const s = $("#psyncStatus"); if (s) s.textContent = text; }
  async function gz(str) {
    const u8 = new TextEncoder().encode(str);
    if (typeof CompressionStream === "undefined") return { body: u8, enc: "none" };
    return { body: new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer()), enc: "gzip" };
  }
  async function gunz(buf, enc) {
    let u8 = new Uint8Array(buf);
    if (enc === "gzip") u8 = new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
    return new TextDecoder().decode(u8);
  }
  async function psyncFetch(method, body, enc, keepalive) {
    const ctl = new AbortController();
    const to = setTimeout(() => ctl.abort(), 20000);
    try {
      const headers = { Authorization: "Bearer " + psyncCfg.token };
      if (method === "PUT") { headers["Content-Type"] = "application/octet-stream"; headers["X-Enc"] = enc; }
      return await fetch(psyncCfg.url + PSYNC_PATH, { method, headers, body, signal: ctl.signal, cache: "no-store", keepalive: !!keepalive && body && body.byteLength < 60000 });
    } finally { clearTimeout(to); }
  }
  async function psyncRun(reason) {
    if (!psyncCfg) return;
    if (psyncBusy) { psyncAgain = true; return; }
    if (route.view === "ujian") { psyncSet("wait", "Ditunda sampai ujian selesai"); return; }
    psyncBusy = true;
    psyncSet("busy", "Menyinkronkan…");
    try {
      const r = await psyncFetch("GET");
      if (r.status === 401) throw Object.assign(new Error("Token salah."), { fatal: true });
      if (r.status === 404) throw Object.assign(new Error("Worker belum diperbarui (path /kompre tidak dikenal)."), { fatal: true });
      if (r.status !== 200 && r.status !== 204) throw new Error("Server membalas " + r.status);
      let remote = null;
      if (r.status === 200) {
        remote = JSON.parse(await gunz(await r.arrayBuffer(), r.headers.get("X-Enc") || "none"));
        if (!remote || remote.v !== 1) throw new Error("Format data di server tidak dikenali.");
      }
      const local = KL.normState(S);
      let merged = KL.mergeState(local, remote || local);
      rapikan(merged);
      // Only real progress decides whether a write is needed; the write counters themselves do not.
      const needPut = !remote || canon(noSync(merged)) !== canon(noSync(KL.normState(remote)));
      let blocked = null;
      if (needPut) {
        const t = Date.now(), day = KL.utcDay(t), total = KL.syncTotal(merged, day);
        const plan = KL.syncPlan(total, t - (psyncCfg.lastPut || 0), reason);
        if (plan.ok) merged = KL.bumpSync(merged, psyncDev, day, t);
        else blocked = KL.syncPlan(total, t - (psyncCfg.lastPut || 0), "change");
      }
      if (canon(merged) !== canon(local)) {
        psyncApplying = true; S = merged; store.save(S); psyncApplying = false;
        // Re-render only for progress from another device (not our own write counters), and keep the scroll position
        if (KL.progresBerubah(local, merged) && route.view !== "ujian" && route.view !== "pasien-sesi") { const y = window.scrollY; render(); window.scrollTo(0, y); }
      }
      if (needPut && !blocked) {
        const { body, enc } = await gz(JSON.stringify(merged));
        const p = await psyncFetch("PUT", body, enc, reason === "hide");
        if (!p.ok) throw new Error(p.status === 503 ? "Batas harian KV tercapai, coba lagi besok." : "Gagal menyimpan (" + p.status + ").");
        psyncCfg.lastPut = Date.now();
      }
      psyncCfg.last = Date.now(); psyncSave();
      const jam = (d) => d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
      if (blocked && blocked.wait === Infinity) {
        const besok = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate() + 1));
        psyncSet("wait", `Batas tulis harian tercapai; perubahan dikirim setelah ${jam(besok)}`);
      } else if (blocked) {
        psyncSchedule(Math.max(1000, blocked.wait));
        psyncSet("wait", "Perubahan menunggu jeda tulis");
      } else psyncSet("ok", "Tersinkron " + jam(new Date()));
    } catch (e) {
      psyncSet("err", e && e.name === "AbortError" ? "Server tidak merespons." : e && e.fatal ? e.message : navigator.onLine === false ? "Sedang offline." : (e && e.message) || "Gagal.");
    } finally {
      psyncBusy = false;
      if (psyncAgain) { psyncAgain = false; psyncSchedule(1500); }
    }
  }
  function psyncSchedule(ms) { if (!psyncCfg) return; clearTimeout(psyncTimer); psyncTimer = setTimeout(() => { psyncTimer = null; psyncRun("change"); }, ms); }
  // Throttle, not debounce: the first change opens a window; later changes ride along in the same write.
  function psyncNote() {
    if (!psyncCfg || psyncApplying || psyncTimer) return;
    const t = Date.now();
    const plan = KL.syncPlan(KL.syncTotal(S, KL.utcDay(t)), t - (psyncCfg.lastPut || 0), "change");
    if (plan.wait === Infinity) { psyncSet("wait", "Batas tulis harian tercapai; perubahan dikirim besok"); return; }
    psyncSchedule(Math.max(20e3, plan.wait));
  }
  function openPsync() {
    const m = openModal(`${modalHead("Sync Pribadi")}
      <div class="soft">
        <div class="row" style="margin-bottom:6px"><span class="label grow">Sync pribadi (opsional)</span><span class="tiny" id="psyncStatus" style="font-weight:600">${esc(psyncStatus.text)}</span></div>
        <div id="psOff" ${psyncCfg ? "hidden" : ""}>
          <p class="tiny muted" style="margin-bottom:10px">Khusus pemilik Worker. Setelah aktif, progres tersinkron otomatis antar perangkat (path ${PSYNC_PATH}).</p>
          <div class="stack"><input type="text" id="psUrl" class="mono" value="${esc(PSYNC_DEFAULT)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Alamat Worker" />
          <input type="password" id="psTok" class="mono" placeholder="Token" autocomplete="off" spellcheck="false" aria-label="Token" />
          <button type="button" class="btn btn-green btn-block" id="psOn">Aktifkan</button></div>
        </div>
        <div id="psOnBox" ${psyncCfg ? "" : "hidden"}>
          <p class="tiny muted" style="margin-bottom:10px">Sinkron saat aplikasi dibuka, sekitar 20 detik setelah ada perubahan, dan saat tab disembunyikan. Ditunda selama ujian berjalan. Agar kuota Cloudflare aman, penulisan dibatasi di bawah 100 per hari untuk semua perangkat; makin banyak penulisan hari itu, makin panjang jedanya.</p>
          <div class="row"><button type="button" class="btn btn-soft btn-sm" id="psNow">Sinkronkan sekarang</button><button type="button" class="btn btn-ghost btn-sm" id="psOffBtn" style="color:rgb(var(--r-600))">Matikan di perangkat ini</button></div>
        </div>
      </div>`);
    const el = m.el;
    $("#psOn", el).addEventListener("click", () => {
      let u = $("#psUrl", el).value.trim().replace(/\/+$/, "").replace(/\/kompre$/i, "");
      if (!/^https?:\/\//i.test(u)) u = "https://" + u;
      const tok = $("#psTok", el).value.trim();
      if (!tok) { psyncSet("err", "Token wajib diisi."); return; }
      psyncCfg = { url: u, token: tok }; psyncSave();
      $("#psOff", el).hidden = true; $("#psOnBox", el).hidden = false;
      psyncRun("activate");
    });
    $("#psNow", el).addEventListener("click", () => psyncRun("manual"));
    $("#psOffBtn", el).addEventListener("click", () => { psyncCfg = null; psyncSave(); psyncSet("off", "Belum diaktifkan"); $("#psOff", el).hidden = false; $("#psOnBox", el).hidden = true; });
  }

  // ----- Viewer: slides and images (lazy, swipe with momentum, arrows, pinch zoom, page number) -----
  function openSlides(kasus) {
    const [a, b] = kasus.hal || [];
    if (!a) return;
    const items = [];
    for (let p = a; p <= (b || a); p++) items.push({ src: `slides/p${pad3(p)}.jpg`, label: `hlm. ${p}` });
    openViewer(items, 0, "Slide asli");
  }
  function openViewer(items, start, title) {
    const v = document.createElement("div");
    v.className = "viewer";
    v.setAttribute("role", "dialog");
    v.setAttribute("aria-modal", "true");
    v.innerHTML = `<div class="vbar"><button type="button" class="btn btn-soft btn-sm" data-x>${ICON.x}<span>Tutup</span></button><div class="vpage"><b>${esc(title || "Gambar")}</b> <span class="num" data-pg></span></div><button type="button" class="btn btn-soft btn-icon btn-sm" data-prev aria-label="Sebelumnya">${ICON.left}</button><button type="button" class="btn btn-soft btn-icon btn-sm" data-next aria-label="Berikutnya">${ICON.right}</button></div>
      <div class="stage"><button type="button" class="side-arrow prev" data-prev aria-label="Sebelumnya">${ICON.left}</button><button type="button" class="side-arrow next" data-next aria-label="Berikutnya">${ICON.right}</button>
      <div class="track">${items.map((it) => `<div class="slide"><img alt="${esc(it.label)}" draggable="false" /></div>`).join("")}</div></div>`;
    document.body.appendChild(v);
    document.documentElement.style.overflow = "hidden";
    const stage = $(".stage", v), track = $(".track", v), imgs = $$(".slide img", v);
    let idx = Math.max(0, Math.min(items.length - 1, start || 0)), W = stage.clientWidth, x = -idx * W, stopAnim = null;
    let zs = 1, zx = 0, zy = 0;
    const setX = (val) => { x = val; track.style.transform = `translate3d(${val}px,0,0)`; };
    const zoomApply = () => { const im = imgs[idx]; if (im) im.style.transform = zs === 1 ? "" : `translate(${zx}px,${zy}px) scale(${zs})`; };
    const zoomReset = () => { zs = 1; zx = 0; zy = 0; imgs.forEach((im) => (im.style.transform = "")); };
    imgs.forEach((im) => { im.style.transformOrigin = "50% 50%"; im.addEventListener("error", () => im.replaceWith(Object.assign(document.createElement("div"), { className: "ph", textContent: "Slide tidak tersedia" }))); });
    const load = (i) => { for (let j = i - 1; j <= i + 1; j++) if (imgs[j] && !imgs[j].getAttribute("src")) imgs[j].src = items[j].src; };
    const label = () => { $("[data-pg]", v).textContent = `${items[idx].label} · ${idx + 1}/${items.length}`; $$("[data-prev]", v).forEach((b) => (b.disabled = idx === 0)); $$("[data-next]", v).forEach((b) => (b.disabled = idx === items.length - 1)); };
    // Critically damped spring from the current on-screen value, carrying release velocity.
    function springTo(target, v0) {
      if (stopAnim) stopAnim();
      if (reduceMotion()) { setX(target); return; }
      const w = (2 * Math.PI) / 0.38;
      let pos = x - target, vel = v0 || 0, last = performance.now(), raf = 0;
      const step = (t) => {
        const dt = Math.min(0.032, (t - last) / 1000); last = t;
        vel += (-w * w * pos - 2 * w * vel) * dt; pos += vel * dt;
        if (Math.abs(pos) < 0.4 && Math.abs(vel) < 4) { setX(target); stopAnim = null; return; }
        setX(target + pos); raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      stopAnim = () => { cancelAnimationFrame(raf); stopAnim = null; };
    }
    function goTo(i, v0) {
      i = Math.max(0, Math.min(items.length - 1, i));
      if (i !== idx) zoomReset();
      idx = i; load(i); label(); springTo(-i * W, v0);
    }
    load(idx); label(); setX(x);
    // gestures
    const pts = new Map();
    let drag = null, pinch = null, hist = [];
    const rubber = (o, d) => (o * d * 0.55) / (d + 0.55 * Math.abs(o));
    stage.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      stage.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (stopAnim) stopAnim();
      if (pts.size === 2) {
        const [p1, p2] = [...pts.values()];
        pinch = { d0: Math.hypot(p1.x - p2.x, p1.y - p2.y) || 1, s0: zs };
        drag = null;
      } else if (pts.size === 1) {
        drag = { sx: e.clientX, sy: e.clientY, x0: x, zx0: zx, zy0: zy, dir: null };
        hist = [{ x: e.clientX, t: e.timeStamp }];
      }
    });
    stage.addEventListener("pointermove", (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pts.size >= 2) {
        const [p1, p2] = [...pts.values()];
        zs = Math.max(1, Math.min(4, pinch.s0 * (Math.hypot(p1.x - p2.x, p1.y - p2.y) / pinch.d0)));
        if (zs === 1) { zx = 0; zy = 0; }
        zoomApply();
        return;
      }
      if (!drag) return;
      const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (zs > 1) { zx = drag.zx0 + dx; zy = drag.zy0 + dy; zoomApply(); return; }
      if (!drag.dir && Math.hypot(dx, dy) > 8) drag.dir = Math.abs(dx) > Math.abs(dy) ? "h" : "v";
      if (drag.dir !== "h") return;
      let nx = drag.x0 + dx;
      const min = -(items.length - 1) * W;
      if (nx > 0) nx = rubber(nx, W);
      else if (nx < min) nx = min - rubber(min - nx, W);
      setX(nx);
      hist.push({ x: e.clientX, t: e.timeStamp });
      if (hist.length > 6) hist.shift();
    });
    const up = (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      if (pinch) { if (pts.size < 2) pinch = null; if (pts.size === 1) { const p = [...pts.values()][0]; drag = { sx: p.x, sy: p.y, x0: x, zx0: zx, zy0: zy, dir: "z" }; } return; }
      if (!drag) return;
      const d = drag; drag = null;
      if (d.dir !== "h") return;
      const a = hist[0], b = hist[hist.length - 1];
      const vel = b && a && b.t > a.t ? ((b.x - a.x) / (b.t - a.t)) * 1000 : 0;
      const projected = x + ((vel / 1000) * 0.998) / (1 - 0.998);
      const target = Math.max(idx - 1, Math.min(idx + 1, Math.round(-projected / W)));
      goTo(target, vel);
    };
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("dblclick", () => { if (zs > 1) zoomReset(); else { zs = 2; zoomApply(); } });
    stage.addEventListener("wheel", (e) => { if (!e.ctrlKey) return; e.preventDefault(); zs = Math.max(1, Math.min(4, zs * (e.deltaY < 0 ? 1.1 : 0.9))); if (zs === 1) { zx = 0; zy = 0; } zoomApply(); }, { passive: false });
    $$("[data-prev]", v).forEach((b) => b.addEventListener("click", () => goTo(idx - 1, 0)));
    $$("[data-next]", v).forEach((b) => b.addEventListener("click", () => goTo(idx + 1, 0)));
    const onKey = (e) => { if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") goTo(idx - 1, 0); else if (e.key === "ArrowRight") goTo(idx + 1, 0); };
    const onResize = () => { W = stage.clientWidth; if (stopAnim) stopAnim(); setX(-idx * W); };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    const prevFocus = document.activeElement;
    function close() {
      if (stopAnim) stopAnim();
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.documentElement.style.overflow = "";
      v.remove();
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    }
    $("[data-x]", v).addEventListener("click", close);
    $("[data-x]", v).focus();
  }

  // ----- Version banner (same flow as pt-study) -----
  let lastVer = 0, verDismissed = false;
  async function checkForUpdate(force) {
    if (!isHttp) return;
    const t = Date.now();
    if (!force && t - lastVer < 60000) return;
    lastVer = t;
    try {
      const r = await fetch("version.json?t=" + t, { cache: "no-store" });
      if (!r.ok) return;
      const d = await r.json();
      if (d && d.version && d.version !== APP_VERSION && !verDismissed) $("#updateBanner").classList.add("show");
    } catch (e) {}
  }

  // ===== Init =====
  async function init() {
    $("#verLabel").textContent = "v" + APP_VERSION;
    $("#themeBtn").addEventListener("click", toggleTheme);
    $("#setBtn").addEventListener("click", openSettings);
    $("#pindahBtn").addEventListener("click", openPindah);
    $("#updateReload").addEventListener("click", () => { const u = new URL(location.href); u.searchParams.set("r", Date.now()); location.replace(u.toString()); });
    $("#updateClose").addEventListener("click", () => { verDismissed = true; $("#updateBanner").classList.remove("show"); });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { if (psyncCfg && psyncTimer) { clearTimeout(psyncTimer); psyncTimer = null; psyncRun("hide"); } }
      else checkForUpdate();
    });
    await loadCases();
    if (!CASES.length) { app.innerHTML = '<div class="err" role="alert">Data kasus tidak dapat dimuat. Periksa koneksi lalu muat ulang halaman.</div>'; return; }
    if (rapikan(S)) save();
    window.addEventListener("hashchange", () => { if (/^#[sp]=/.test(location.hash)) handleImportHash(); else render(); });
    if (/^#[sp]=/.test(location.hash)) handleImportHash();
    else render();
    checkForUpdate(true);
    if (psyncCfg) psyncRun("open");
  }
  function handleImportHash() {
    const raw = location.hash;
    history.replaceState(null, "", location.pathname + location.search + "#/");
    render();
    importTransfer(raw).catch((e) => { if (e.message !== "batal") toast(transferErr(e)); });
  }
  init();
})();
