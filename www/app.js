const API_URL = "https://script.google.com/macros/s/AKfycbzqC2X5R5ETZe54Vt8RjuLdWLzP0OJaOxdVFyICF592LgO5dP8usqqJms9CeBZLhGU-/exec";
    const CACHE_KEY = "kp_rows_cache_v1";
    const THEME_KEY = "kp_theme";
    const TOKEN_KEY = "kp_api_token";
    const PRIVACY_KEY = "kp_privacy";
    const SOUND_KEY = "kp_sound";
    const OWNER_KEY = "kp_owner";
    const EUR_RATE_KEY = "kp_eur_rate";
    const CUSTOM_CATS_KEY = "kp_custom_cats";
    const FONT_KEY = "kp_font_size";
    const BIG_LIMIT_KEY = "kp_big_limit";
    const STARS_KEY = "kp_stars";
    const TPL_KEY = "kp_templates";

    const HONAP_NEVEK = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];
    const HONAP_ROVID = ["jan", "feb", "már", "ápr", "máj", "jún", "júl", "aug", "sze", "okt", "nov", "dec"];
    const KIZART_KATEGORIAK = [
      "Tartozás", "Tartozás: Rendezve", "Hitel: Keret", "Hitel: Törlesztés",
      "Albérlet: Beállítás", "Albérlet: Óraállás", "Albérlet: Csak napló", "Egyenleg: Korrekció",
      "Költségkeret", "Cél: Keret", "Cél: Befizetés", "Fix: Tétel", "Lista: Elem", "Garancia", "Havi zárás", "Dátum: Esemény"
    ];
    const CHART_COLORS = ["#10b981", "#38bdf8", "#fbbf24", "#fb7185", "#a78bfa", "#f97316", "#2dd4bf", "#94a3b8"];

    const KIADAS_OPCIOK = [
      ["Élelmiszer & Háztartás", "🛒 Élelmiszer"],
      ["Étterem & Randi", "🍽️ Randi"],
      ["Üzemanyag & Autó", "⛽ Autó"],
      ["Lakhatás & Rezsi", "🏠 Lakhatás"],
      ["Gyógyszertár", "💊 Patika"],
      ["Dohánybolt", "🚬 Trafik"],
      ["Előfizetés", "📱 Előfizetés"],
      ["Ajándékozás", "🎁 Ajándék"],
      ["Tech & Vásárlás", "💻 Vásárlás"],
      ["Tartozás", "💸 Tartozás"],
      ["Egyéb", "📦 Egyéb"]
    ];
    const BEVETEL_OPCIOK = [
      ["Közös kasszába befizetés", "💰 Kassza"],
      ["Ajándék / Támogatás", "🎁 Ajándék"],
      ["Eladás / Visszatérítés", "🔄 Visszatérítés"],
      ["Egyéb bevétel", "✨ Egyéb"]
    ];
    const KAT_IKON = {
      "Élelmiszer & Háztartás": "🛒", "Étterem & Randi": "🍽️", "Üzemanyag & Autó": "⛽",
      "Lakhatás & Rezsi": "🏠", "Gyógyszertár": "💊", "Dohánybolt": "🚬",
      "Előfizetés": "📱", "Ajándékozás": "🎁", "Tech & Vásárlás": "💻",
      "Tartozás": "💸", "Tartozás: Rendezve": "✅", "Egyéb": "📦",
      "Egyenleg: Korrekció": "⚖️", "Hitel: Keret": "🏦", "Hitel: Törlesztés": "💳",
      "Albérlet: Beállítás": "⚙️", "Albérlet: Óraállás": "⚡", "Albérlet: Csak napló": "📝", "Garancia": "🛡️", "Havi zárás": "🔒", "Dátum: Esemény": "🎉"
    };

    const ICONS = {
      home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6h5v6"/></svg>`,
      chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16v-5"/><path d="M12 16V8"/><path d="M17 16v-3"/></svg>`,
      plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,
      wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M16 12h.01"/><path d="M3 9h18"/></svg>`,
      list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>`,
      eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
      eyeOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="M2 2l20 20"/></svg>`,
      settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
      search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
      refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
      close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`
    };

    let state = {
      rows: [],
      page: "home",
      titkosMod: false,
      activeSheet: null,
      editTx: null,
      confirmDeleteRow: null,
      highlightCat: null,
      ujTipus: "kiadas",
      ujKiKat: "Élelmiszer & Háztartás",
      ujBevKat: "Közös kasszába befizetés",
      ujKi: localStorage.getItem(OWNER_KEY) || "Zsolt",
      ujBevKi: localStorage.getItem(OWNER_KEY) || "Zsolt",
      ujKiTart: "",
      ujKinekTart: "",
      ujMegnev: "",
      ujOsszeg: "",
      ujDatum: "",
      ujCurrency: "HUF",
      ujSplit: "50",
      ujFeel: "",
      ujFuelL: "",
      ujFuelKm: "",
      keepOpen: false,
      fontSize: localStorage.getItem(FONT_KEY) || "md",
      bigExpenseLimit: Number(localStorage.getItem(BIG_LIMIT_KEY)) || 30000,
      stars: (() => { try { const a = JSON.parse(localStorage.getItem(STARS_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } })(),
      templates: (() => { try { const a = JSON.parse(localStorage.getItem(TPL_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } })(),
      confirmWarrantyDel: null,
      confirmEventDel: null,
      isListening: false,
      eurRate: Number(localStorage.getItem(EUR_RATE_KEY)) || 405,
      customCats: (() => { try { const a = JSON.parse(localStorage.getItem(CUSTOM_CATS_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } })(),
      statIdoszak: null,
      statSub: "kiadas",
      otthonTab: "alb",
      albKi: localStorage.getItem(OWNER_KEY) || "Zsolt",
      albMegj: "",
      albOsszeg: null,
      albDatum: "",
      albKasszabol: true,
      albNaploLimit: 20,
      naploSzuro: "Összes",
      naploRange: "Minden",
      naploKereso: "",
      naploLimit: 35,
      confirmFixDeleteRow: null,
      confirmGoalDeleteRow: null,
      owner: localStorage.getItem(OWNER_KEY) || "Zsolt",
      theme: localStorage.getItem(THEME_KEY) || "aurora",
      apiToken: localStorage.getItem(TOKEN_KEY) || "",
      privacyMode: localStorage.getItem(PRIVACY_KEY) === "1",
      soundOn: localStorage.getItem(SOUND_KEY) !== "0",
      lastSync: null,
      isOffline: false,
      isSyncing: false
    };

    let isSaving = false;
    let lastShownBalance = 0;
    let lastDeletedRow = null;

    // --- SOUND & HAPTIC FOLEY ENGINE ---
    let audioCtx = null;
    function getAudioCtx() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    }
    function vibe(pattern) {
      try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) {}
    }
    function playSound(kind = "tap", extra = 0) {
      if (kind === "tap") vibe(6);
      else if (kind === "success") vibe([12, 30, 18]);
      else if (kind === "error") vibe([28, 36, 28]);
      else if (kind === "delete") vibe([22]);

      if (!state.soundOn) return;
      try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const now = ctx.currentTime;
        const tone = (freq, start, dur, type = "sine", vol = 0.12, endFreq = null) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = type;
          o.frequency.setValueAtTime(freq, start);
          if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, start + dur);
          g.gain.setValueAtTime(0.0001, start);
          g.gain.linearRampToValueAtTime(vol, start + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0008, start + dur);
          o.connect(g); g.connect(ctx.destination);
          o.start(start); o.stop(start + dur + 0.02);
        };

        if (kind === "tap") {
          const jitter = 0.96 + Math.random() * 0.08;
          tone(820 * jitter, now, 0.048, "triangle", 0.06, 520 * jitter);
        } else if (kind === "tab") {
          tone(460, now, 0.075, "sine", 0.065, 690);
          tone(690, now + 0.03, 0.09, "sine", 0.035, 920);
        } else if (kind === "sheetOpen") {
          tone(340, now, 0.14, "sine", 0.055, 680);
          tone(510, now + 0.04, 0.16, "triangle", 0.025, 860);
        } else if (kind === "sheetClose") {
          tone(600, now, 0.11, "sine", 0.045, 300);
        } else if (kind === "preset") {
          const base = 520 + extra * 110;
          tone(base, now, 0.09, "sine", 0.07, base * 1.15);
          tone(base * 2, now, 0.06, "triangle", 0.02);
        } else if (kind === "toggle") {
          tone(640, now, 0.04, "sine", 0.06, 960);
        } else if (kind === "refresh") {
          [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, now + i * 0.045, 0.18, "sine", 0.055));
        } else if (kind === "success") {
          // Meleg Maj9 akkord + csillogás
          [349.23, 440.00, 523.25, 659.25, 783.99].forEach((f, i) => {
            tone(f, now + i * 0.055, 0.42, i < 3 ? "sine" : "triangle", i < 3 ? 0.09 : 0.05);
          });
        } else if (kind === "delete") {
          tone(392, now, 0.18, "sine", 0.09, 261.63);
          tone(261.63, now + 0.09, 0.24, "triangle", 0.06, 174.61);
        } else if (kind === "error") {
          tone(196, now, 0.13, "triangle", 0.10, 165);
          tone(165, now + 0.14, 0.18, "triangle", 0.10, 130);
        }
      } catch (e) {}
    }

    // Konfetti / szikra effekt mentéskor
    function burstParticles(originEl = null) {
      const layer = document.getElementById("fxLayer");
      if (!layer) return;
      const rect = originEl ? originEl.getBoundingClientRect() : null;
      const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const cy = rect ? rect.top + rect.height / 2 : window.innerHeight * 0.38;
      const palette = ["#34d399", "#38bdf8", "#fbbf24", "#fb7185", "#a78bfa", "#ffffff"];
      for (let i = 0; i < 24; i++) {
        const p = document.createElement("span");
        p.className = "fx-particle";
        const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.35;
        const dist = 55 + Math.random() * 115;
        p.style.left = `${cx}px`; p.style.top = `${cy}px`;
        p.style.background = palette[i % palette.length];
        p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        p.style.setProperty("--dy", `${Math.sin(angle) * dist - 40}px`);
        p.style.setProperty("--rot", `${Math.random() * 540 - 270}deg`);
        layer.appendChild(p);
        setTimeout(() => p.remove(), 900);
      }
    }

    // Globális touch ripple listener
    document.addEventListener("pointerdown", (e) => {
      const host = e.target.closest(".rpl");
      if (!host) return;
      const rect = host.getBoundingClientRect();
      const ink = document.createElement("span");
      ink.className = "ripple-ink";
      const size = Math.max(rect.width, rect.height);
      ink.style.width = ink.style.height = `${size}px`;
      ink.style.left = `${e.clientX - rect.left}px`;
      ink.style.top = `${e.clientY - rect.top}px`;
      host.appendChild(ink);
      setTimeout(() => ink.remove(), 550);
    }, { passive: true });

    // Romantikus zene
    let musicPlaying = false, musicTimer = null;
    const MELODY = [
      [349.23, 0.0, 1.4], [440.00, 0.45, 1.3], [523.25, 0.90, 1.4], [659.25, 1.35, 1.8],
      [587.33, 2.2, 0.9], [523.25, 2.7, 1.5], [329.63, 3.6, 1.4], [392.00, 4.05, 1.3],
      [523.25, 4.50, 1.4], [587.33, 4.95, 1.8], [523.25, 5.8, 0.9], [440.00, 6.3, 1.5],
      [293.66, 7.2, 1.4], [349.23, 7.65, 1.3], [440.00, 8.10, 1.4], [523.25, 8.55, 1.8],
      [493.88, 9.4, 0.9], [440.00, 9.9, 1.5], [233.08, 10.8, 1.4], [349.23, 11.25, 1.3],
      [440.00, 11.70, 1.4], [523.25, 12.15, 2.0], [440.00, 13.1, 1.6]
    ];
    function stopMusic() {
      musicPlaying = false; clearTimeout(musicTimer);
      const b = document.getElementById("loveMusicBtn");
      if (b) b.textContent = "🎵 Romantikus zene indítása";
    }
    function toggleMusic() {
      if (musicPlaying) { stopMusic(); return; }
      const ctx = getAudioCtx(); if (!ctx) return;
      musicPlaying = true;
      const b = document.getElementById("loveMusicBtn");
      if (b) b.textContent = "⏸️ Zene szüneteltetése (szól 💕)";
      const loop = () => {
        if (!musicPlaying) return;
        MELODY.forEach(([freq, off, dur]) => {
          const now = ctx.currentTime + off;
          const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), sg = ctx.createGain();
          o1.type = "sine"; o2.type = "triangle";
          o1.frequency.setValueAtTime(freq, now); o2.frequency.setValueAtTime(freq * 2, now);
          sg.gain.setValueAtTime(0.032, now);
          g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.13, now + 0.06);
          g.gain.exponentialRampToValueAtTime(0.0008, now + dur + 0.6);
          o1.connect(g); o2.connect(sg); sg.connect(g); g.connect(ctx.destination);
          o1.start(now); o2.start(now); o1.stop(now + dur + 0.7); o2.stop(now + dur + 0.7);
        });
        musicTimer = setTimeout(loop, 14600);
      };
      loop();
    }
    document.addEventListener("visibilitychange", () => { if (document.hidden && musicPlaying) stopMusic(); });

    // --- HELPERS ---
    function escAttr(str) {
      return String(str ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    const escHtml = escAttr;
    function fmtNum(val) { return Math.round(Number(val) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function fmtFt(val, signed = false) {
      if (state.privacyMode) return "••• ••• Ft";
      const n = Math.round(Number(val) || 0);
      const pre = signed ? (n > 0 ? "+" : n < 0 ? "−" : "") : (n < 0 ? "−" : "");
      return `${pre}${fmtNum(Math.abs(n))} Ft`;
    }
    function fmtCompact(val) {
      if (state.privacyMode) return "•••";
      const n = Math.round(Number(val) || 0);
      if (Math.abs(n) >= 1000000) return `${(n / 1000000).toFixed(1).replace(".", ",")}M`;
      if (Math.abs(n) >= 1000) return `${Math.round(n / 1000)}k`;
      return `${n}`;
    }
    function parsePositiveAmount(val) {
      const raw = String(val ?? "").trim().replace(/\s+/g, "");
      if (raw === "") return null;
      const num = Number(raw);
      return Number.isFinite(num) && num > 0 ? num : null;
    }
    function todayStr() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
    function normDate(d) { return String(d || "").trim().replace(/[.\/\s]+/g, "-").replace(/-+$/, "").slice(0, 10); }
    function honapCimke(ym) {
      if (!ym || ym.length < 7) return ym || "";
      const [ev, ho] = ym.split("-");
      const idx = parseInt(ho, 10) - 1;
      return (ev && HONAP_NEVEK[idx]) ? `${ev}. ${HONAP_NEVEK[idx]}` : ym;
    }
    function friendlyDate(iso) {
      const t = todayStr(); if (iso === t) return "Ma";
      const yd = new Date(); yd.setDate(yd.getDate() - 1);
      const yStr = `${yd.getFullYear()}-${String(yd.getMonth() + 1).padStart(2, "0")}-${String(yd.getDate()).padStart(2, "0")}`;
      if (iso === yStr) return "Tegnap";
      const p = String(iso || "").split("-");
      if (p.length === 3 && HONAP_NEVEK[parseInt(p[1], 10) - 1]) return `${p[0]}. ${HONAP_NEVEK[parseInt(p[1], 10) - 1]} ${parseInt(p[2], 10)}.`;
      return iso || "Ismeretlen";
    }
    function getKiadasOpciok() {
      const custom = (state.customCats || []).map(c => [c.name, `${c.emoji || "🏷️"} ${c.name}`]);
      return [...KIADAS_OPCIOK, ...custom];
    }
    function katIcon(kat) {
      if (!kat) return "📦";
      if (kat.startsWith("Bevétel:")) return "💰";
      const found = (state.customCats || []).find(c => c.name === kat);
      if (found && found.emoji) return found.emoji;
      return KAT_IKON[kat] || "📦";
    }
    function formatSyncTime(iso) {
      if (!iso) return ""; const d = new Date(iso); if (isNaN(d.getTime())) return "";
      return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    }
    function showToast(msg, undoLabel = null, onUndo = null) {
      const t = document.getElementById("toast");
      t.innerHTML = "";
      if (undoLabel && onUndo) {
        t.className = "toast with-action";
        const span = document.createElement("span");
        span.textContent = msg;
        const btn = document.createElement("button");
        btn.className = "toast-btn";
        btn.textContent = undoLabel;
        btn.onclick = () => {
          t.style.display = "none";
          t.className = "toast";
          onUndo();
        };
        t.appendChild(span);
        t.appendChild(btn);
      } else {
        t.className = "toast";
        t.textContent = msg;
      }
      t.style.display = "none"; void t.offsetWidth; t.style.display = undoLabel && onUndo ? "flex" : "block";
      clearTimeout(t._timer);
      t._timer = setTimeout(() => { t.style.display = "none"; t.className = "toast"; }, undoLabel ? 5500 : 2600);
    }

    function animateHeroCount(target) {
      const el = document.getElementById("heroBal");
      if (!el || state.privacyMode) return;
      const start = lastShownBalance;
      lastShownBalance = target;
      if (start === target) return;
      const dur = 620, t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const cur = Math.round(start + (target - start) * eased);
        el.textContent = fmtFt(cur);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    function applyTheme() {
      document.body.classList.toggle("theme-festive", state.theme === "festive");
      document.body.classList.toggle("theme-sunset", state.theme === "sunset");
      document.body.classList.toggle("theme-light", state.theme === "light");
      document.documentElement.classList.toggle("font-sm", state.fontSize === "sm");
      document.documentElement.classList.toggle("font-lg", state.fontSize === "lg");
      document.title = state.theme === "festive" ? "Közös Pénzügyek 🎄" : "Közös Pénzügyek";
    }
    function setFontSize(sz) {
      playSound("toggle");
      state.fontSize = sz;
      try { localStorage.setItem(FONT_KEY, sz); } catch (e) {}
      applyTheme();
      renderSheet(false);
    }
    function saveBigLimit() {
      const inp = document.getElementById("inpBigLimit");
      const val = parsePositiveAmount(inp ? inp.value : "");
      if (val === null) { playSound("error"); showToast("Érvényes határösszeget adj meg!"); return; }
      state.bigExpenseLimit = val;
      try { localStorage.setItem(BIG_LIMIT_KEY, String(val)); } catch (e) {}
      playSound("success");
      showToast(`Nagy kiadás jelzés: ${fmtNum(val)} Ft felett`);
      render();
    }
    function txStarKey(r) { return `${r.datum}|${r.megnev}|${r.osszeg}`; }
    function isStarred(r) { return state.stars.includes(txStarKey(r)); }
    function toggleStarCurrent() {
      if (!state.editTx) return;
      playSound("toggle");
      const key = txStarKey(state.editTx);
      if (state.stars.includes(key)) state.stars = state.stars.filter(x => x !== key);
      else state.stars = [...state.stars, key];
      try { localStorage.setItem(STARS_KEY, JSON.stringify(state.stars)); } catch (e) {}
      render();
      renderSheet(false);
    }
    function addTemplate() {
      const n = (document.getElementById("inpTplName")?.value || "").trim();
      const o = parsePositiveAmount(document.getElementById("inpTplAmt")?.value);
      const k = document.getElementById("inpTplKat")?.value || "Élelmiszer & Háztartás";
      if (!n || o === null) { playSound("error"); showToast("Adj meg sablon nevet és összeget!"); return; }
      state.templates = [...state.templates, { name: n, osszeg: o, kat: k }];
      try { localStorage.setItem(TPL_KEY, JSON.stringify(state.templates)); } catch (e) {}
      playSound("success");
      showToast(`Sablon mentve: ${n}`);
      renderSheet(false);
    }
    function removeTemplate(idx) {
      playSound("tap");
      state.templates = state.templates.filter((_, i) => i !== idx);
      try { localStorage.setItem(TPL_KEY, JSON.stringify(state.templates)); } catch (e) {}
      renderSheet(false);
    }
    function applyTemplate(idx) {
      const t = state.templates[idx];
      if (!t) return;
      playSound("preset", idx % 4);
      state.ujTipus = "kiadas";
      state.ujKiKat = t.kat;
      state.ujMegnev = t.name;
      state.ujOsszeg = String(t.osszeg);
      state.ujCurrency = "HUF";
      renderSheet(false);
    }
    function startVoiceInput() {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { playSound("error"); showToast("Ez a böngésző nem támogatja a hangfelismerést."); return; }
      if (state.isListening) return;
      try {
        const rec = new SR();
        rec.lang = "hu-HU";
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        state.isListening = true;
        renderSheet(false);
        rec.onresult = (ev) => {
          const text = (ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "").trim();
          const numMatch = text.replace(/\./g, "").match(/(\d[\d\s]*)/);
          if (numMatch) {
            const cleanedNum = numMatch[1].replace(/\s+/g, "");
            state.ujOsszeg = cleanedNum;
            const nameOnly = text.replace(numMatch[0], "").replace(/\b(ft|forint|forintot|eur|euró)\b/gi, "").trim();
            if (nameOnly) state.ujMegnev = nameOnly.charAt(0).toUpperCase() + nameOnly.slice(1);
          } else if (text) {
            state.ujMegnev = text.charAt(0).toUpperCase() + text.slice(1);
          }
          playSound("success");
          showToast(`🎤 „${text}”`);
        };
        rec.onerror = () => { playSound("error"); showToast("Nem sikerült felismerni a beszédet."); };
        rec.onend = () => { state.isListening = false; renderSheet(false); };
        rec.start();
      } catch (e) {
        state.isListening = false;
        playSound("error");
        showToast("Hangfelismerés indítási hiba.");
      }
    }
    function exportJsonBackup() {
      playSound("tap");
      const backup = {
        exportedAt: new Date().toISOString(),
        version: 2,
        rows: state.rows,
        settings: {
          theme: state.theme,
          fontSize: state.fontSize,
          owner: state.owner,
          eurRate: state.eurRate,
          bigExpenseLimit: state.bigExpenseLimit,
          customCats: state.customCats,
          templates: state.templates,
          stars: state.stars,
          soundOn: state.soundOn
        }
      };
      const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }));
      const a = document.createElement("a");
      a.href = url; a.download = `kozos-penzugyek-backup-${todayStr()}.json`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
      showToast("JSON mentés letöltve 📦");
    }
    function parseMetaField(megnev, key) {
      const parts = String(megnev || "").split("|").map(s => s.trim());
      for (const p of parts.slice(1)) {
        if (p.startsWith(key + ":")) return p.slice(key.length + 1).trim();
      }
      return "";
    }
    function getWarranties() {
      const today = todayStr();
      return state.rows.filter(r => r.kat === "Garancia").map(r => {
        const name = r.megnev.split("|")[0].trim();
        const exp = parseMetaField(r.megnev, "lejar");
        const note = parseMetaField(r.megnev, "megj");
        let daysLeft = null;
        if (/^\d{4}-\d{2}-\d{2}$/.test(exp)) {
          daysLeft = Math.ceil((new Date(exp + "T00:00:00") - new Date(today + "T00:00:00")) / 86400000);
        }
        return { sheetRow: r.sheetRow, name, exp, note, price: r.osszeg, daysLeft };
      }).sort((a, b) => (a.daysLeft ?? 9999) - (b.daysLeft ?? 9999));
    }
    function getEvents() {
      const today = todayStr();
      return state.rows.filter(r => r.kat === "Dátum: Esemény").map(r => {
        const daysLeft = /^\d{4}-\d{2}-\d{2}$/.test(r.datum)
          ? Math.ceil((new Date(r.datum + "T00:00:00") - new Date(today + "T00:00:00")) / 86400000)
          : null;
        return { sheetRow: r.sheetRow, name: r.megnev, date: r.datum, daysLeft };
      }).sort((a, b) => (a.daysLeft ?? 9999) - (b.daysLeft ?? 9999));
    }
    function getFuelStats() {
      const list = state.rows
        .filter(r => r.kat === "Üzemanyag & Autó")
        .map(r => ({
          datum: r.datum,
          osszeg: r.osszeg,
          l: Number(parseMetaField(r.megnev, "l")) || 0,
          km: Number(parseMetaField(r.megnev, "km")) || 0
        }))
        .filter(x => x.km > 0 && x.l > 0)
        .sort((a, b) => a.km - b.km);
      if (list.length < 2) return null;
      const dist = list[list.length - 1].km - list[0].km;
      if (dist <= 0) return null;
      const totalL = list.slice(1).reduce((s, x) => s + x.l, 0);
      const totalFt = list.slice(1).reduce((s, x) => s + x.osszeg, 0);
      return {
        dist,
        lPer100: ((totalL / dist) * 100).toFixed(1),
        ftPerKm: Math.round(totalFt / dist),
        count: list.length
      };
    }
    function filterByTag(tag) {
      playSound("tab");
      state.page = "lista";
      state.naploSzuro = "Összes";
      state.naploRange = "Minden";
      state.naploKereso = tag;
      state.naploLimit = 35;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function setTheme(t) {
      playSound("toggle");
      state.theme = t;
      try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
      applyTheme(); render();
    }
    function togglePrivacy() {
      playSound("toggle");
      state.privacyMode = !state.privacyMode;
      try { localStorage.setItem(PRIVACY_KEY, state.privacyMode ? "1" : "0"); } catch (e) {}
      render();
    }
    function toggleSound() {
      state.soundOn = !state.soundOn;
      try { localStorage.setItem(SOUND_KEY, state.soundOn ? "1" : "0"); } catch (e) {}
      if (state.soundOn) playSound("toggle");
      renderSheet();
    }
    function toggleCurrency() {
      playSound("toggle");
      syncAddForm();
      state.ujCurrency = state.ujCurrency === "EUR" ? "HUF" : "EUR";
      renderSheet(false);
    }
    function updateCurrPreview() {
      const el = document.getElementById("currPreview");
      if (!el) return;
      if (state.ujCurrency !== "EUR") { el.textContent = ""; return; }
      const amt = parsePositiveAmount(state.ujOsszeg);
      const huf = amt !== null ? Math.round(amt * state.eurRate) : 0;
      el.textContent = amt !== null ? `≈ ${fmtNum(huf)} Ft (1 € = ${fmtNum(state.eurRate)} Ft)` : `1 € = ${fmtNum(state.eurRate)} Ft`;
    }
    function saveEurRate() {
      const inp = document.getElementById("inpEurRate");
      const val = parsePositiveAmount(inp ? inp.value : "");
      if (val === null) { playSound("error"); showToast("Érvényes árfolyamot adj meg!"); return; }
      state.eurRate = val;
      try { localStorage.setItem(EUR_RATE_KEY, String(val)); } catch (e) {}
      playSound("success");
      showToast(`EUR árfolyam: ${fmtNum(val)} Ft`);
    }
    function addCustomCat() {
      const eInp = document.getElementById("inpCatEmoji");
      const nInp = document.getElementById("inpCatName");
      const name = nInp ? nInp.value.trim() : "";
      const emoji = (eInp && eInp.value.trim()) ? eInp.value.trim().slice(0, 4) : "🏷️";
      if (!name) { playSound("error"); showToast("Adj meg egy kategória nevet!"); return; }
      if (getKiadasOpciok().some(([v]) => v.toLowerCase() === name.toLowerCase())) {
        playSound("error"); showToast("Ez a kategória már létezik!"); return;
      }
      state.customCats = [...state.customCats, { name, emoji }];
      try { localStorage.setItem(CUSTOM_CATS_KEY, JSON.stringify(state.customCats)); } catch (e) {}
      playSound("success");
      showToast(`Kategória felvéve: ${name}`);
      renderSheet(false);
    }
    function removeCustomCat(name) {
      playSound("tap");
      state.customCats = state.customCats.filter(c => c.name !== name);
      try { localStorage.setItem(CUSTOM_CATS_KEY, JSON.stringify(state.customCats)); } catch (e) {}
      renderSheet(false);
    }
    function duplicateTxToToday() {
      if (!state.editTx) return;
      const tx = state.editTx;
      playSound("sheetOpen");
      const isBev = tx.kat.startsWith("Bevétel:");
      state.ujTipus = isBev ? "bevetel" : "kiadas";
      if (isBev) {
        state.ujBevKat = tx.kat.replace("Bevétel: ", "");
        state.ujBevKi = tx.ki || state.owner;
      } else {
        state.ujKiKat = KIZART_KATEGORIAK.includes(tx.kat) ? "Egyéb" : tx.kat;
        state.ujKi = (tx.ki === "Zsolt" || tx.ki === "Vivien") ? tx.ki : state.owner;
      }
      state.ujMegnev = tx.megnev;
      state.ujOsszeg = String(Math.abs(tx.osszeg));
      state.ujCurrency = "HUF";
      state.ujDatum = todayStr();
      state.editTx = null;
      state.activeSheet = "add";
      renderSheet(true);
    }
    function getFunStats(ym, ms) {
      const dayMap = {};
      ms.kiadasok.forEach(r => { if (r.datum) dayMap[r.datum] = (dayMap[r.datum] || 0) + r.osszeg; });
      const dayEntries = Object.entries(dayMap).sort((a, b) => b[1] - a[1]);
      const maxDay = dayEntries[0] || null;
      const avgTx = ms.kiadasok.length ? Math.round(ms.osszKi / ms.kiadasok.length) : 0;
      const topFreq = [...ms.katList].sort((a, b) => b[1].db - a[1].db)[0] || null;
      let zeroDays = null;
      if (ym !== "OSSZES" && /^\d{4}-\d{2}$/.test(ym)) {
        const [y, m] = ym.split("-").map(Number);
        const now = new Date();
        const curYm = todayStr().slice(0, 7);
        const daysElapsed = ym === curYm ? now.getDate() : new Date(y, m, 0).getDate();
        zeroDays = Math.max(0, daysElapsed - Object.keys(dayMap).length);
      }
      return { maxDay, avgTx, topFreq, zeroDays };
    }
    function setOwner(name) {
      playSound("toggle");
      state.owner = name;
      state.ujKi = name;
      state.ujBevKi = name;
      state.albKi = name;
      try { localStorage.setItem(OWNER_KEY, name); } catch (e) {}
      showToast(`Alapértelmezett: ${name} telefonja`);
      renderSheet(false);
    }

    function initSnow() {
      const layer = document.getElementById("snowLayer");
      if (!layer) return;
      const glyphs = ["❄", "❅", "•", "·"];
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 16; i++) {
        const s = document.createElement("span");
        s.className = "snowflake"; s.textContent = glyphs[i % glyphs.length];
        s.style.left = `${(Math.random() * 100).toFixed(1)}%`;
        s.style.fontSize = `${(8 + Math.random() * 8).toFixed(1)}px`;
        s.style.opacity = (0.25 + Math.random() * 0.45).toFixed(2);
        s.style.animationDuration = `${(11 + Math.random() * 14).toFixed(1)}s`;
        s.style.animationDelay = `${(-Math.random() * 20).toFixed(1)}s`;
        s.style.setProperty("--drift", `${(Math.random() * 42 - 21).toFixed(0)}px`);
        frag.appendChild(s);
      }
      layer.appendChild(frag);
    }

    let brandTaps = 0, brandTimer = null;
    function tapBrand() {
      playSound("tap");
      brandTaps++; clearTimeout(brandTimer);
      brandTimer = setTimeout(() => { brandTaps = 0; }, 2200);
      if (brandTaps >= 5) {
        brandTaps = 0; state.titkosMod = true;
        playSound("success"); burstParticles(); render();
      }
    }

    // --- CACHE & API ---
    function loadCache() {
      try {
        const parsed = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
        if (parsed && Array.isArray(parsed.rows)) {
          state.rows = parsed.rows; state.lastSync = parsed.updatedAt || null; return true;
        }
      } catch (e) {}
      return false;
    }
    function saveCache(rows) {
      try {
        const updatedAt = new Date().toISOString();
        localStorage.setItem(CACHE_KEY, JSON.stringify({ updatedAt, rows }));
        state.lastSync = updatedAt;
      } catch (e) {}
    }
    function clearCache() {
      try { localStorage.removeItem(CACHE_KEY); } catch (e) {}
      state.lastSync = null; playSound("refresh"); showToast("Cache törölve, újratöltés..."); loadData();
    }
    function getApiUrl(isGet = false) {
      return isGet && state.apiToken ? `${API_URL}${API_URL.includes("?") ? "&" : "?"}token=${encodeURIComponent(state.apiToken)}` : API_URL;
    }
    function buildPostBody(payload) { return JSON.stringify(state.apiToken ? { ...payload, token: state.apiToken } : payload); }
    async function checkApiResponse(res) {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text(); if (!text) return;
      let data = null; try { data = JSON.parse(text); } catch (e) { return; }
      if (data && typeof data === "object" && data.status && data.status !== "ok") throw new Error(data.message || data.error || "Szerverhiba");
    }

    async function loadData(silent = false) {
      state.isSyncing = true; updateSyncDot();
      try {
        const res = await fetch(getApiUrl(true));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data.status !== "ok" || !data.rows) throw new Error(data.message || data.error || "Hibás válasz");
        state.rows = data.rows.slice(1).map((r, i) => ({
          sheetRow: i + 2, datum: normDate(r[0]), ki: String(r[1] || "").trim(),
          kat: String(r[2] || "").trim(), megnev: String(r[3] || "").trim(), osszeg: Number(r[4]) || 0
        }));
        state.isOffline = false; saveCache(state.rows);
      } catch (err) {
        state.isOffline = true;
        const isTokenErr = /token/i.test(String(err.message || ""));
        if (state.rows.length === 0) {
          state.isSyncing = false;
          document.getElementById("appRoot").innerHTML = `
            <div class="card stagger" style="margin-top:24px; text-align:center;">
              <div style="font-size:2.2rem; margin-bottom:8px;">${isTokenErr ? "🔐" : "⚠️"}</div>
              <div style="font-weight:800; margin-bottom:6px;">${isTokenErr ? "API Token szükséges" : "Nem sikerült csatlakozni"}</div>
              <div style="font-size:0.8rem; color:var(--muted); margin-bottom:14px;">${isTokenErr ? "Add meg a közös titkos kulcsot (tokent) az adatok betöltéséhez." : escHtml(err.message)}</div>
              <button class="btn-primary rpl" onclick="${isTokenErr ? "openSheet('tokenPrompt')" : "playSound('refresh'); loadData()"}">${isTokenErr ? "🔐 Token megadása" : "Újrapróbálás"}</button>
              <button class="btn-secondary rpl" onclick="openSheet('settings')">⚙️ Beállítások / API Token</button>
            </div>`;
          if (isTokenErr && !state.activeSheet) {
            state.activeSheet = "tokenPrompt";
          }
          renderDock(); renderSheet(); return;
        }
        if (isTokenErr) {
          state.activeSheet = "tokenPrompt";
          playSound("error");
          showToast("Hibás vagy hiányzó token 🔐");
        } else {
          showToast("Offline mód: helyi adatok ⚠️");
        }
        return false;
      } finally {
        state.isSyncing = false; if (!silent) render();
      }
      return true;
    }
    function updateSyncDot() {
      const dot = document.getElementById("syncDot"); if (!dot) return;
      dot.className = "sync-dot" + (state.isSyncing ? " syncing" : state.isOffline ? " offline" : "");
    }

    async function appendRow(rowArr, toastMsg, onSuccess = null, btnEl = null) {
      if (isSaving) return false;
      isSaving = true;
      const orig = btnEl ? btnEl.textContent : "";
      if (btnEl) { btnEl.disabled = true; btnEl.textContent = "Mentés..."; }
      try {
        const res = await fetch(getApiUrl(false), { method: "POST", body: buildPostBody({ action: "append", row: rowArr }) });
        await checkApiResponse(res);
        burstParticles(btnEl);
        if (onSuccess) onSuccess();
        playSound("success"); showToast(toastMsg);
        await loadData(); return true;
      } catch (e) {
        playSound("error"); showToast(`Mentési hiba (${e.message || "ismeretlen"})`); return false;
      } finally {
        isSaving = false;
        if (btnEl && document.body.contains(btnEl)) { btnEl.disabled = false; btnEl.textContent = orig; }
      }
    }

    async function deleteRow(sheetRow, btnEl = null) {
      if (isSaving) return false;
      isSaving = true;
      const oldTx = state.rows.find(r => r.sheetRow === sheetRow);
      if (oldTx) lastDeletedRow = [oldTx.datum, oldTx.ki, oldTx.kat, oldTx.megnev, oldTx.osszeg];
      if (btnEl) { btnEl.disabled = true; btnEl.textContent = "Törlés..."; }
      try {
        const res = await fetch(getApiUrl(false), { method: "POST", body: buildPostBody({ action: "delete", rowIndex: sheetRow }) });
        await checkApiResponse(res);
        state.confirmDeleteRow = null; state.activeSheet = null; state.editTx = null;
        playSound("delete");
        if (lastDeletedRow) {
          const snapshot = [...lastDeletedRow];
          showToast("Törölve 🗑️", "Visszavonás", () => {
            appendRow(snapshot, "Visszaállítva ↩️");
          });
        } else {
          showToast("Törölve 🗑️");
        }
        await loadData(); return true;
      } catch (e) {
        playSound("error"); showToast(`Törlési hiba (${e.message || "ismeretlen"})`); return false;
      } finally {
        isSaving = false;
        if (btnEl && document.body.contains(btnEl)) { btnEl.disabled = false; btnEl.textContent = "🗑️ Törlés"; }
      }
    }

    async function replaceRow(oldSheetRow, newRowArr, toastMsg, btnEl = null) {
      if (isSaving) return false;
      isSaving = true;
      const orig = btnEl ? btnEl.textContent : "";
      if (btnEl) { btnEl.disabled = true; btnEl.textContent = "Mentés..."; }
      let appended = false;
      try {
        const r1 = await fetch(getApiUrl(false), { method: "POST", body: buildPostBody({ action: "append", row: newRowArr }) });
        await checkApiResponse(r1); appended = true;
        const r2 = await fetch(getApiUrl(false), { method: "POST", body: buildPostBody({ action: "delete", rowIndex: oldSheetRow }) });
        await checkApiResponse(r2);
        burstParticles(btnEl);
        state.editTx = null; state.activeSheet = null; state.confirmDeleteRow = null;
        playSound("success"); showToast(toastMsg);
        await loadData(); return true;
      } catch (e) {
        playSound("error");
        showToast(appended ? "Új sor mentve, de a régi törlése hibázott ⚠️" : `Módosítási hiba (${e.message || "ismeretlen"})`);
        if (appended) await loadData(); return false;
      } finally {
        isSaving = false;
        if (btnEl && document.body.contains(btnEl)) { btnEl.disabled = false; btnEl.textContent = orig; }
      }
    }

    // --- STATS ---
    function calcBalance() {
      let bev = 0, ki = 0, korr = 0;
      state.rows.forEach(r => {
        if (r.kat.startsWith("Bevétel:")) bev += r.osszeg;
        else if (r.kat === "Egyenleg: Korrekció") korr += r.osszeg;
        else if (!KIZART_KATEGORIAK.includes(r.kat)) ki += r.osszeg;
      });
      return Math.round(bev - ki + korr);
    }
    function getMonthStats(ym) {
      const szurt = ym === "OSSZES" ? state.rows : state.rows.filter(r => r.datum.startsWith(ym));
      const bevetelek = szurt.filter(r => r.kat.startsWith("Bevétel:"));
      const kiadasok = szurt.filter(r => !r.kat.startsWith("Bevétel:") && !KIZART_KATEGORIAK.includes(r.kat));
      const tartozasok = szurt.filter(r => r.kat === "Tartozás");
      const rendezett = szurt.filter(r => r.kat === "Tartozás: Rendezve");
      const osszBev = bevetelek.reduce((s, r) => s + r.osszeg, 0);
      const osszKi = kiadasok.reduce((s, r) => s + r.osszeg, 0);
      const sharedKi = kiadasok.filter(r => {
        const sp = parseMetaField(r.megnev, "split");
        return sp !== "Z" && sp !== "V";
      });
      const zsoltKi = sharedKi.filter(r => r.ki === "Zsolt").reduce((s, r) => s + r.osszeg, 0);
      const vivienKi = sharedKi.filter(r => r.ki === "Vivien").reduce((s, r) => s + r.osszeg, 0);
      const impulseSum = kiadasok.filter(r => parseMetaField(r.megnev, "feel") === "impulse").reduce((s, r) => s + r.osszeg, 0);
      const weekdayItems = kiadasok.filter(r => { const dt = new Date(r.datum + "T12:00:00"); const dw = dt.getDay(); return !isNaN(dw) && dw >= 1 && dw <= 5; });
      const weekendItems = kiadasok.filter(r => { const dt = new Date(r.datum + "T12:00:00"); const dw = dt.getDay(); return !isNaN(dw) && (dw === 0 || dw === 6); });
      const weekdaySum = weekdayItems.reduce((s, r) => s + r.osszeg, 0);
      const weekendSum = weekendItems.reduce((s, r) => s + r.osszeg, 0);
      const katMap = {};
      kiadasok.forEach(r => { if (!katMap[r.kat]) katMap[r.kat] = { sum: 0, db: 0 }; katMap[r.kat].sum += r.osszeg; katMap[r.kat].db++; });
      const katList = Object.entries(katMap).sort((a, b) => b[1].sum - a[1].sum);
      return { szurt, bevetelek, kiadasok, tartozasok, rendezett, osszBev, osszKi, netto: osszBev - osszKi, zsoltKi, vivienKi, katList, impulseSum, weekdaySum, weekendSum };
    }
    function getLast6Months() {
      const res = []; const d = new Date(); d.setDate(1);
      for (let i = 5; i >= 0; i--) {
        const dt = new Date(d.getFullYear(), d.getMonth() - i, 1);
        res.push(`${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}`);
      }
      return res;
    }
    function getPrevMonth(ym) {
      if (!ym || !/^\d{4}-\d{2}$/.test(ym)) return null;
      const [y, m] = ym.split("-").map(Number);
      const d = new Date(y, m - 2, 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    }
    function getBudgetsList() {
      const map = {};
      state.rows.filter(r => r.kat === "Költségkeret").forEach(r => {
        if (r.megnev && r.osszeg > 0) map[r.megnev] = { limit: r.osszeg, sheetRow: r.sheetRow };
      });
      return map;
    }
    function getBudgetsMap() {
      const out = {};
      Object.entries(getBudgetsList()).forEach(([k, v]) => { out[k] = v.limit; });
      return out;
    }
    function getUpcomingDueItems() {
      const ma = new Date();
      const todayDay = ma.getDate();
      const maYm = todayStr().slice(0, 7);
      const due = [];

      // Albérlet esedékesség
      const meta = getAlbMeta();
      if (meta.berletiDij > 0) {
        const albPaid = state.rows.some(r =>
          (r.kat === "Lakhatás & Rezsi" || r.kat === "Albérlet: Csak napló" || r.megnev.startsWith("Albérlet:")) &&
          r.datum.startsWith(maYm) &&
          /bérleti díj|lakbér|albérlet|lakhatás/i.test(r.megnev)
        );
        const daysLeft = meta.fizNap - todayDay;
        if (!albPaid && daysLeft <= 5) {
          due.push({ type: "alb", name: "Albérlet / Lakbér", amount: meta.berletiDij, daysLeft, day: meta.fizNap });
        }
      }

      // Fix előfizetések esedékessége
      getRecurring().forEach(f => {
        const daysLeft = f.nap - todayDay;
        if (!f.paidThisMonth && daysLeft <= 5) {
          due.push({ type: "fix", sheetRow: f.sheetRow, name: f.name, amount: f.osszeg, daysLeft, day: f.nap });
        }
      });

      return due.sort((a, b) => a.daysLeft - b.daysLeft);
    }
    function getGoals() {
      const keretek = state.rows.filter(r => r.kat === "Cél: Keret");
      const bef = state.rows.filter(r => r.kat === "Cél: Befizetés");
      return keretek.map(k => {
        const parts = k.megnev.split("|").map(s => s.trim());
        const name = parts[0];
        let deadline = "";
        parts.slice(1).forEach(p => { if (p.startsWith("vege:")) deadline = p.replace("vege:", "").trim(); });
        const saved = bef.filter(b => b.megnev.split("|")[0].trim() === name).reduce((s, b) => s + b.osszeg, 0);
        const pct = k.osszeg > 0 ? Math.min(100, saved / k.osszeg * 100) : 0;
        return { sheetRow: k.sheetRow, name, target: k.osszeg, saved, pct, deadline };
      });
    }
    function getRecurring() {
      const maYm = todayStr().slice(0, 7);
      return state.rows.filter(r => r.kat === "Fix: Tétel").map(r => {
        const parts = r.megnev.split("|").map(s => s.trim());
        const name = parts[0];
        let kat = "Előfizetés", nap = 1, ki = "Zsolt";
        parts.slice(1).forEach(p => {
          if (p.startsWith("kat:")) kat = p.replace("kat:", "").trim();
          if (p.startsWith("nap:")) nap = Number(p.replace("nap:", "")) || 1;
          if (p.startsWith("ki:")) ki = p.replace("ki:", "").trim();
        });
        const paidThisMonth = state.rows.some(x =>
          x.datum.startsWith(maYm) &&
          !KIZART_KATEGORIAK.includes(x.kat) &&
          x.megnev.toLowerCase().includes(name.toLowerCase())
        );
        return { sheetRow: r.sheetRow, name, kat, nap, ki, osszeg: r.osszeg, paidThisMonth };
      });
    }
    function getShoppingList() {
      return state.rows.filter(r => r.kat === "Lista: Elem").reverse();
    }
    function jumpToNaploCat(catName) {
      playSound("tab");
      state.page = "lista";
      state.naploSzuro = "Kiadások";
      state.naploKereso = catName;
      state.naploLimit = 35;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    async function shareMonthlySummary(ym) {
      playSound("tap");
      const ms = getMonthStats(ym);
      const title = ym === "OSSZES" ? "Összesített pénzügyi mérleg" : `${honapCimke(ym)} — mérleg`;
      const top = ms.katList.slice(0, 3).map(([k, v]) => `  • ${k}: ${fmtNum(v.sum)} Ft`).join("\n");
      const diff = ms.zsoltKi - ms.vivienKi;
      const half = Math.round(Math.abs(diff) / 2);
      const splitLine = half >= 100
        ? `Kiegyenlítés: ${diff > 0 ? "Vivien → Zsolt" : "Zsolt → Vivien"}: ${fmtNum(half)} Ft`
        : "Kiegyenlítés: egyensúlyban ✨";
      const text = `📊 ${title}\n↑ Bevétel: ${fmtNum(ms.osszBev)} Ft\n↓ Kiadás: ${fmtNum(ms.osszKi)} Ft\n= Nettó: ${ms.netto >= 0 ? "+" : ""}${fmtNum(ms.netto)} Ft\n\n🟡 Zsolt: ${fmtNum(ms.zsoltKi)} Ft\n🟢 Vivien: ${fmtNum(ms.vivienKi)} Ft\n${splitLine}${top ? "\n\nTop kiadások:\n" + top : ""}`;
      if (navigator.share) {
        try { await navigator.share({ title: "Közös Pénzügyek", text }); return; } catch (e) {}
      }
      try {
        await navigator.clipboard.writeText(text);
        showToast("Összefoglaló másolva 📋");
      } catch (e) {
        const ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); document.body.removeChild(ta);
        showToast("Összefoglaló másolva 📋");
      }
    }

    // --- SVG VISUALS ---
    function renderDonutSvg(katList, total) {
      const size = 136, stroke = 17, r = (size - stroke) / 2, c = 2 * Math.PI * r;
      if (!katList.length || total <= 0) {
        return `<div class="donut-wrap">
          <div class="donut-svg-box">
            <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
              <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="${stroke}"/>
            </svg>
            <div class="donut-center"><div class="donut-center-lbl">Kiadás</div><div class="donut-center-val tabular">0 Ft</div></div>
          </div>
          <div style="font-size:0.80rem; color:var(--muted);">Ebben az időszakban még nincs rögzített kiadás.</div>
        </div>`;
      }
      const top = katList.slice(0, 5);
      const otherSum = katList.slice(5).reduce((s, [, v]) => s + v.sum, 0);
      const slices = otherSum > 0 ? [...top, ["Egyéb", { sum: otherSum }]] : top;
      let offset = 0;
      const circles = slices.map(([name, v], i) => {
        const pct = v.sum / total;
        const len = Math.max(0, pct * c - 3);
        const col = CHART_COLORS[i % CHART_COLORS.length];
        const hi = state.highlightCat === name;
        const dim = state.highlightCat && !hi;
        const seg = `<circle class="donut-seg" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${hi ? stroke + 4 : stroke}" stroke-dasharray="${len.toFixed(2)} ${c.toFixed(2)}" style="--circ:${c.toFixed(2)}; --offset:${(-offset).toFixed(2)}; opacity:${dim ? 0.28 : 1};" stroke-linecap="round" transform="rotate(-90 ${size/2} ${size/2})" onclick="toggleCatHi('${escAttr(name)}')"/>`;
        offset += pct * c;
        return seg;
      }).join("");

      const hiItem = slices.find(([n]) => n === state.highlightCat);
      const cLbl = hiItem ? hiItem[0] : "Összes";
      const cVal = hiItem ? fmtCompact(hiItem[1].sum) : fmtCompact(total);

      const legend = slices.map(([name, v], i) => {
        const col = CHART_COLORS[i % CHART_COLORS.length];
        const pct = (v.sum / total * 100).toFixed(0);
        return `<div class="legend-item rpl ${state.highlightCat === name ? "hi" : ""}" onclick="toggleCatHi('${escAttr(name)}')">
          <div class="legend-left"><span class="legend-dot" style="background:${col};"></span><span class="legend-name">${escHtml(name)}</span></div>
          <span class="legend-pct tabular">${pct}%</span>
        </div>`;
      }).join("");

      return `<div class="donut-wrap">
        <div class="donut-svg-box">
          <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
            <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="${stroke}"/>
            ${circles}
          </svg>
          <div class="donut-center">
            <div class="donut-center-lbl">${escHtml(cLbl)}</div>
            <div class="donut-center-val tabular">${cVal}</div>
          </div>
        </div>
        <div class="donut-legend">${legend}</div>
      </div>`;
    }
    function toggleCatHi(name) {
      playSound("tap");
      state.highlightCat = state.highlightCat === name ? null : name;
      render();
    }
    function renderRingSvg(pctVal, color = "#38bdf8") {
      const size = 78, stroke = 8, r = (size - stroke) / 2, c = 2 * Math.PI * r;
      const pct = Math.max(0, Math.min(100, Number(pctVal) || 0));
      const dashOff = c - (pct / 100) * c;
      return `<div class="ring-box">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
          <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="${stroke}"/>
          <circle class="donut-seg" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-dasharray="${c.toFixed(1)}" style="--circ:${c.toFixed(1)}; --offset:${dashOff.toFixed(1)};" stroke-linecap="round" transform="rotate(-90 ${size/2} ${size/2})"/>
        </svg>
        <div class="ring-center tabular">${Math.round(pct)}%</div>
      </div>`;
    }
    function renderTrendChart(activeYm) {
      const stats = getLast6Months().map(ym => ({ ym, ...getMonthStats(ym) }));
      const maxVal = Math.max(1, ...stats.map(s => Math.max(s.osszBev, s.osszKi)));
      return `<div class="trend-chart">
        ${stats.map((s, idx) => {
          const ho = parseInt(s.ym.split("-")[1], 10) - 1;
          const incH = Math.round((s.osszBev / maxVal) * 100);
          const expH = Math.round((s.osszKi / maxVal) * 100);
          return `<div class="trend-col ${s.ym === activeYm ? "active" : ""}" onclick="playSound('tab'); state.page='stat'; state.statIdoszak='${s.ym}'; state.highlightCat=null; render();">
            <div class="trend-bars">
              <div class="trend-bar inc" style="--i:${idx}; height:${s.osszBev > 0 ? Math.max(6, incH) : 4}%;"></div>
              <div class="trend-bar exp" style="--i:${idx + 1}; height:${s.osszKi > 0 ? Math.max(6, expH) : 4}%;"></div>
            </div>
            <div class="trend-lbl">${HONAP_ROVID[ho]}</div>
          </div>`;
        }).join("")}
      </div>`;
    }

    // --- NAVIGATION & SHEETS ---
    function go(page) {
      if (state.page === page) return;
      playSound("tab");
      state.page = page; state.highlightCat = null;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    let sheetMountedFor = null;

    function openSheet(name, payload = null) {
      playSound("sheetOpen");
      state.confirmDeleteRow = null;
      if (name === "add" && payload) {
        if (payload.tipus) state.ujTipus = payload.tipus;
        if (payload.kat) {
          if (payload.tipus === "bevetel") state.ujBevKat = payload.kat;
          else state.ujKiKat = payload.kat;
        }
      }
      if (name === "edit") {
        const tx = state.rows.find(r => r.sheetRow === payload); if (!tx) return;
        state.editTx = { ...tx };
      }
      if (name === "goalAdd") {
        state.activeGoalName = payload || "";
      }
      state.activeSheet = name;
      renderSheet(true);
    }
    function closeSheet() {
      playSound("sheetClose");
      state.activeSheet = null; state.editTx = null; state.confirmDeleteRow = null;
      sheetMountedFor = null;
      renderSheet();
    }
    function syncAddForm() {
      const g = id => document.getElementById(id);
      if (g("inpMegnev")) state.ujMegnev = g("inpMegnev").value;
      if (g("inpOsszeg")) state.ujOsszeg = g("inpOsszeg").value;
      if (g("inpDatum")) state.ujDatum = g("inpDatum").value;
      if (g("inpKi")) state.ujBevKi = g("inpKi").value;
      if (g("inpKiTart")) state.ujKiTart = g("inpKiTart").value;
      if (g("inpKinekTart")) state.ujKinekTart = g("inpKinekTart").value;
    }
    function addPreset(delta, stepIdx = 0) {
      playSound("preset", stepIdx);
      syncAddForm();
      state.ujOsszeg = String((parsePositiveAmount(state.ujOsszeg) || 0) + delta);
      const inp = document.getElementById("inpOsszeg"); if (inp) inp.value = state.ujOsszeg;
    }

    // --- TX ROW ---
    function renderTxRow(r) {
      let icoCls = "exp", amtCls = "exp", pre = "−", katLbl = r.kat;
      if (r.kat.startsWith("Bevétel:")) { icoCls = "inc"; amtCls = "inc"; pre = "+"; katLbl = r.kat.replace("Bevétel: ", ""); }
      else if (r.kat === "Egyenleg: Korrekció") { icoCls = "corr"; amtCls = "corr"; pre = r.osszeg > 0 ? "+" : ""; katLbl = "Korrekció"; }
      else if (r.kat.startsWith("Hitel:")) { icoCls = "loan"; amtCls = "loan"; pre = ""; }
      else if (r.kat.startsWith("Albérlet:")) { icoCls = "rent"; amtCls = "rent"; pre = ""; }
      else if (r.kat === "Tartozás: Rendezve") { icoCls = "inc"; amtCls = "inc"; pre = ""; katLbl = "Rendezve"; }
      else if (r.kat === "Tartozás") { icoCls = "exp"; amtCls = "debt"; pre = ""; }
      const nev = r.megnev.split("|")[0].trim();
      const tags = (nev.match(/#[\p{L}\p{N}_-]+/gu) || []);
      const cleanName = nev.replace(/#[\p{L}\p{N}_-]+/gu, "").trim();
      const tagsHtml = tags.map(t => `<span class="hash-tag" onclick="event.stopPropagation(); filterByTag('${escAttr(t)}')">${escHtml(t)}</span>`).join("");
      const isBig = !r.kat.startsWith("Bevétel:") && !KIZART_KATEGORIAK.includes(r.kat) && r.osszeg >= state.bigExpenseLimit;
      const star = isStarred(r) ? `<span class="star-mark">★</span>` : "";
      const feel = parseMetaField(r.megnev, "feel");
      const feelIco = feel === "impulse" ? " 🤷" : feel === "worth" ? " 😊" : "";
      const amtStr = state.privacyMode ? "••• Ft" : `${pre}${fmtNum(Math.abs(r.osszeg))} Ft`;
      return `<div class="tx-row rpl ${r.kat === "Tartozás: Rendezve" ? "settled" : ""}" onclick="openSheet('edit', ${r.sheetRow})">
        <div class="tx-ico ${icoCls}">${katIcon(r.kat)}</div>
        <div class="tx-mid">
          <div class="tx-title">${star}${escHtml(cleanName || nev)}${feelIco}${isBig ? `<span class="big-badge">NAGY</span>` : ""}${tagsHtml}</div>
          <div class="tx-meta">${escHtml(katLbl)} • ${escHtml(r.ki)} • ${escHtml(r.datum)}</div>
        </div>
        <div class="tx-amt tabular ${amtCls}">${amtStr}</div>
      </div>`;
    }

    // --- MAIN RENDER ---
    function render() {
      const root = document.getElementById("appRoot");
      if (state.titkosMod) {
        root.innerHTML = `
          <div class="love-card">
            <div style="font-size:1.8rem; letter-spacing:8px;">💖 ✨ 🎄 ✨ 💖</div>
            <div class="love-title">Drága Vivienem ❤️</div>
            <div class="love-body">
              Ha ezt most olvasod, megtaláltad a kis titkos rejtekhelyünket ebben az alkalmazásban. ✨<br><br>
              Nemcsak a közös pénzügyeinket és a mindennapjainkat szeretem veled építeni, hanem minden egyes közös pillanatot, nevetést és csendet is melletted. Te vagy a legjobb dolog, ami velem történt, és végtelenül hálás vagyok azért, hogy vagy nekem.<br><br>
              <b>Nagyon-nagyon szeretlek, ma, holnap és mindörökké! 💕</b>
            </div>
            <div class="love-sign">— Örökké a tiéd, Zsolt ❤️</div>
          </div>
          <button id="loveMusicBtn" class="btn-secondary rpl" onclick="toggleMusic()">🎵 Romantikus zene indítása</button>
          <button class="btn-primary rpl" style="margin-top:10px;" onclick="stopMusic(); state.titkosMod=false; playSound('tab'); render();">🔙 Vissza a pénzügyekhez</button>`;
        document.getElementById("dockRoot").innerHTML = "";
        document.getElementById("sheetRoot").innerHTML = "";
        return;
      }

      const isFestive = state.theme === "festive";
      const ma = new Date();
      const maStr = `${HONAP_NEVEK[ma.getMonth()]} ${ma.getDate()}.`;
      const syncTime = formatSyncTime(state.lastSync);
      const statusTxt = state.isOffline ? "Offline" : (syncTime ? `${syncTime}` : "Online");

      let content = "";
      if (state.page === "home") content = renderHome();
      else if (state.page === "stat") content = renderStat();
      else if (state.page === "otthon") content = renderOtthon();
      else if (state.page === "lista") content = renderNaplo();

      root.innerHTML = `
        <header class="topbar stagger" style="--i:0;">
          <div class="brand" onclick="tapBrand()">
            <div class="brand-mark">${isFestive ? "🎄" : "Z&amp;V"}</div>
            <div>
              <div class="brand-name">Közös Pénzügyek</div>
              <div class="brand-sub"><span id="syncDot" class="sync-dot ${state.isSyncing ? "syncing" : state.isOffline ? "offline" : ""}"></span><span>${maStr} • ${statusTxt}</span></div>
            </div>
          </div>
          <div class="topbar-actions">
            <button class="icon-btn rpl ${state.privacyMode ? "active" : ""}" title="Összegek elrejtése" onclick="togglePrivacy()">${state.privacyMode ? ICONS.eyeOff : ICONS.eye}</button>
            <button class="icon-btn rpl" title="Beállítások" onclick="openSheet('settings')">${ICONS.settings}</button>
          </div>
        </header>
        <main>${content}</main>`;

      renderDock();
      renderSheet();
      if (state.page === "home") animateHeroCount(calcBalance());
    }

    function renderDock() {
      const dock = document.getElementById("dockRoot");
      if (state.titkosMod) { dock.innerHTML = ""; return; }
      dock.innerHTML = `
        <nav class="bottom-dock" aria-label="Fő navigáció">
          <div class="dock-item rpl ${state.page === "home" ? "active" : ""}" onclick="go('home')">${ICONS.home}<span>Otthon</span></div>
          <div class="dock-item rpl ${state.page === "stat" ? "active" : ""}" onclick="go('stat')">${ICONS.chart}<span>Stat</span></div>
          <div class="dock-fab rpl" onclick="openSheet('add')" aria-label="Új tétel">${ICONS.plus}</div>
          <div class="dock-item rpl ${state.page === "otthon" ? "active" : ""}" onclick="go('otthon')">${ICONS.wallet}<span>Közös</span></div>
          <div class="dock-item rpl ${state.page === "lista" ? "active" : ""}" onclick="go('lista')">${ICONS.list}<span>Napló</span></div>
        </nav>`;
    }

    // --- 1. HOME (BENTO DASHBOARD) ---
    function renderHome() {
      const bal = calcBalance();
      const ma = new Date();
      const maYm = todayStr().slice(0, 7);
      const ms = getMonthStats(maYm);
      const diff = ms.zsoltKi - ms.vivienKi;
      const halfDiff = Math.round(Math.abs(diff) / 2);
      const whoMore = diff > 0 ? "Zsolt" : "Vivien";
      const whoLess = diff > 0 ? "Vivien" : "Zsolt";
      const daysPassed = Math.max(1, ma.getDate());
      const daysInMonth = new Date(ma.getFullYear(), ma.getMonth() + 1, 0).getDate();
      const daysLeft = Math.max(1, daysInMonth - ma.getDate() + 1);
      const dailyAvg = Math.round(ms.osszKi / daysPassed);
      const saveRate = ms.osszBev > 0 ? Math.round(((ms.osszBev - ms.osszKi) / ms.osszBev) * 100) : 0;
      const totalBudget = Object.values(getBudgetsMap()).reduce((s, v) => s + v, 0);
      const safePool = totalBudget > 0 ? Math.max(0, totalBudget - ms.osszKi) : Math.max(0, bal);
      const safeDaily = Math.round(safePool / daysLeft);
      const dueItems = getUpcomingDueItems();
      const recent = [...state.rows].reverse().slice(0, 4);

      const topCat = ms.katList[0];
      const insight = topCat
        ? `💡 Legnagyobb kiadás: <b>${escHtml(topCat[0])}</b> (${fmtFt(topCat[1].sum)}) • Még ${daysLeft} nap (napi <b>${fmtCompact(safeDaily)} Ft</b>)`
        : `✨ Még ${daysLeft} nap van hátra • Napi keret: <b>${fmtCompact(safeDaily)} Ft</b>`;

      const dueHtml = dueItems.length ? `
        <div class="due-card stagger" style="--i:2;">
          <div class="card-head" style="margin-bottom:6px;"><span class="card-title" style="color:var(--warn);">⏰ Közelgő esedékességek</span><span class="badge warn">${dueItems.length} db</span></div>
          ${dueItems.slice(0, 3).map(d => `<div class="due-row">
            <span style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"><b>${escHtml(d.name)}</b> <span style="color:var(--muted);">(${d.daysLeft < 0 ? "lejárt" : d.daysLeft === 0 ? "ma!" : `${d.daysLeft} nap`})</span></span>
            <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
              <b class="tabular">${fmtCompact(d.amount)} Ft</b>
              ${d.type === "fix"
                ? `<button class="btn-sm rpl" onclick="logRecurring(${d.sheetRow}, this)">OK</button>`
                : `<button class="btn-sm rpl" onclick="state.page='otthon'; state.otthonTab='alb'; render();">Megnyit</button>`}
            </div>
          </div>`).join("")}
        </div>` : "";

      return `
        <section class="hero-card stagger" style="--i:1;">
          <div class="hero-row">
            <span class="hero-lbl">Közös kassza</span>
            <span class="hero-pill">${HONAP_NEVEK[ma.getMonth()]}</span>
          </div>
          <div id="heroBal" class="hero-amount tabular ${bal < 0 ? "neg" : ""}">${fmtFt(state.privacyMode ? 0 : lastShownBalance)}</div>
          <div class="hero-stats">
            <div class="hero-stat"><div class="hero-stat-lbl"><span style="color:var(--pos);">↑</span> Bevétel</div><div class="hero-stat-val tabular" style="color:var(--pos);">${fmtFt(ms.osszBev)}</div></div>
            <div class="hero-stat"><div class="hero-stat-lbl"><span style="color:var(--neg);">↓</span> Kiadás</div><div class="hero-stat-val tabular" style="color:#fecdd3;">${fmtFt(ms.osszKi)}</div></div>
          </div>
          <div class="hero-actions">
            <button class="hero-btn primary rpl" onclick="openSheet('add')">＋ Új tétel</button>
            <button class="hero-btn ghost rpl" onclick="openSheet('sync')">⚖️ Pontosítás</button>
          </div>
        </section>

        ${(() => {
          const ev = getEvents().find(e => e.daysLeft !== null && e.daysLeft >= 0);
          return ev ? `<div class="countdown-pill stagger" style="--i:2;" onclick="state.page='otthon'; state.otthonTab='datum'; render();">🎉 <b>${escHtml(ev.name)}</b> — ${ev.daysLeft === 0 ? "<b>MA!</b>" : `${ev.daysLeft} nap múlva`}</div>` : "";
        })()}
        ${dueHtml}

        <div class="insight-pill stagger" style="--i:2;">
          <span>${insight}</span>
        </div>

        <div class="bento-2 stagger" style="--i:3;">
          <div class="bento-tile">
            <div class="bento-lbl">Napi biztonságos</div>
            <div class="bento-val tabular" style="color:var(--pos);">${fmtCompact(safeDaily)} <span style="font-size:0.74rem; color:var(--muted);">Ft</span></div>
            <div class="bento-sub">${totalBudget > 0 ? "Keretből" : "Kasszából"} • ${daysLeft} nap</div>
          </div>
          <div class="bento-tile">
            <div class="bento-lbl">Napi átlag</div>
            <div class="bento-val tabular">${fmtCompact(dailyAvg)} <span style="font-size:0.74rem; color:var(--muted);">Ft</span></div>
            <div class="bento-sub">Megtakarítás: ${state.privacyMode ? "••%" : `${saveRate}%`}</div>
          </div>
        </div>

        <div class="quick-scroll stagger" style="--i:4;">
          <div class="quick-pill rpl" onclick="openSheet('add', {tipus:'kiadas', kat:'Élelmiszer & Háztartás'})"><div class="quick-ico">🛒</div><span class="quick-lbl">Vásárlás</span></div>
          <div class="quick-pill rpl" onclick="openSheet('add', {tipus:'kiadas', kat:'Étterem & Randi'})"><div class="quick-ico">🍽️</div><span class="quick-lbl">Randi</span></div>
          <div class="quick-pill rpl" onclick="openSheet('add', {tipus:'kiadas', kat:'Üzemanyag & Autó'})"><div class="quick-ico">⛽</div><span class="quick-lbl">Autó</span></div>
          <div class="quick-pill rpl" onclick="openSheet('add', {tipus:'kiadas', kat:'Lakhatás & Rezsi'})"><div class="quick-ico">🏠</div><span class="quick-lbl">Rezsi</span></div>
          <div class="quick-pill rpl" onclick="openSheet('add', {tipus:'bevetel', kat:'Közös kasszába befizetés'})"><div class="quick-ico">💰</div><span class="quick-lbl">Befizetés</span></div>
          <div class="quick-pill rpl" onclick="openSheet('add', {tipus:'kiadas', kat:'Tartozás'})"><div class="quick-ico">💸</div><span class="quick-lbl">Tartozás</span></div>
        </div>

        <section class="card stagger" style="--i:5;">
          <div class="card-head"><span class="card-title">Zsolt vs Vivien</span><button class="card-link" onclick="go('stat')">Statisztika →</button></div>
          <div class="vs-row">
            <div class="avatar-chip z">Z</div>
            <div class="vs-center">
              ${halfDiff >= 100
                ? `<b>${whoMore}</b> <b class="tabular">${fmtFt(Math.abs(diff))}</b> előnyben<br>Felezéshez: <b style="color:var(--warn);" class="tabular">${whoLess} → ${fmtFt(halfDiff)}</b>`
                : `<b>Teljes egyensúly ✨</b><br>Fillérre ugyanannyit fizettetek.`}
            </div>
            <div class="avatar-chip v">V</div>
          </div>
          <div class="split-bar">
            <div class="split-z" style="width:${ms.osszKi > 0 ? (ms.zsoltKi / ms.osszKi * 100).toFixed(1) : 50}%"></div>
            <div class="split-v" style="width:${ms.osszKi > 0 ? (ms.vivienKi / ms.osszKi * 100).toFixed(1) : 50}%"></div>
          </div>
          <div class="split-legend tabular"><span><b>${fmtFt(ms.zsoltKi)}</b></span><span><b>${fmtFt(ms.vivienKi)}</b></span></div>
        </section>

        <section class="card stagger" style="--i:6;">
          <div class="card-head"><span class="card-title">E havi megoszlás</span><span style="font-size:0.70rem; color:var(--muted);">Koppints egy sávra</span></div>
          ${renderDonutSvg(ms.katList, ms.osszKi)}
        </section>

        <section class="card stagger" style="--i:7;">
          <div class="card-head"><span class="card-title">Legutóbbi mozgások</span><button class="card-link" onclick="go('lista')">Mind (${state.rows.length}) →</button></div>
          ${recent.map(r => renderTxRow(r)).join("") || `<div style="font-size:0.82rem; color:var(--muted);">Még nincs tétel.</div>`}
        </section>`;
    }

    // --- 2. STAT ---
    function renderStat() {
      const nemHitel = state.rows.filter(r => !KIZART_KATEGORIAK.includes(r.kat));
      const honapok = [...new Set(nemHitel.map(r => r.datum.slice(0, 7)).filter(h => /^\d{4}-\d{2}$/.test(h)))].sort().reverse();
      if (!state.statIdoszak) state.statIdoszak = honapok[0] || todayStr().slice(0, 7);
      const ms = getMonthStats(state.statIdoszak);
      const prevYm = getPrevMonth(state.statIdoszak);
      const pms = prevYm ? getMonthStats(prevYm) : null;
      const budgets = getBudgetsMap();
      const zPct = ms.osszKi > 0 ? Math.round(ms.zsoltKi / ms.osszKi * 1000) / 10 : 50;
      const vPct = Math.round((100 - zPct) * 10) / 10;

      const deltaTag = (cur, prev, invertGood = true) => {
        if (!pms || prev <= 0) return "";
        const d = Math.round(((cur - prev) / prev) * 100);
        if (d === 0) return `<span class="delta-badge neu">0%</span>`;
        const isGood = invertGood ? d < 0 : d > 0;
        return `<span class="delta-badge ${isGood ? "good" : "bad"}">${d > 0 ? "+" : ""}${d}%</span>`;
      };

      const fun = getFunStats(state.statIdoszak, ms);
      let bodyHtml = "";
      if (state.statSub === "kiadas") {
        bodyHtml = `
          <section class="card stagger" style="--i:4;"><div class="card-head"><span class="card-title">Kategória kördiagram</span><button class="card-link" onclick="openSheet('budgets')">🎯 Keretek</button></div>${renderDonutSvg(ms.katList, ms.osszKi)}</section>
          <section class="card stagger" style="--i:4;">
            <div class="card-head"><span class="card-title">Érdekességek</span></div>
            <div class="kpi-grid">
              <div class="kpi-box"><div class="kpi-lbl">🔥 Legdrágább nap</div><div class="kpi-val tabular" style="font-size:0.92rem; color:var(--neg);">${fun.maxDay ? fmtCompact(fun.maxDay[1]) + " Ft" : "—"}</div><div class="bento-sub">${fun.maxDay ? escHtml(friendlyDate(fun.maxDay[0])) : "Nincs adat"}</div></div>
              <div class="kpi-box"><div class="kpi-lbl">🧾 Átlagos tétel</div><div class="kpi-val tabular" style="font-size:0.92rem;">${fun.avgTx ? fmtCompact(fun.avgTx) + " Ft" : "—"}</div><div class="bento-sub">${ms.kiadasok.length} kiadásból</div></div>
              <div class="kpi-box"><div class="kpi-lbl">🔁 Leggyakoribb</div><div class="kpi-val" style="font-size:0.86rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${fun.topFreq ? escHtml(fun.topFreq[0].split(" ")[0]) : "—"}</div><div class="bento-sub">${fun.topFreq ? fun.topFreq[1].db + " alkalom" : "—"}</div></div>
              <div class="kpi-box"><div class="kpi-lbl">🎉 0 Ft-os napok</div><div class="kpi-val tabular" style="font-size:0.92rem; color:var(--pos);">${fun.zeroDays !== null ? fun.zeroDays + " nap" : "—"}</div><div class="bento-sub">${fun.zeroDays !== null ? "kiadás nélkül" : "Havi nézetben"}</div></div>
            </div>
          </section>
          <section class="card stagger" style="--i:5;">
            <div class="card-head"><span class="card-title">Hétköznap vs Hétvége</span></div>
            <div class="ww-row">
              <div class="kpi-box"><div class="kpi-lbl">💼 Hétköznap</div><div class="kpi-val tabular">${fmtFt(ms.weekdaySum)}</div></div>
              <div class="kpi-box"><div class="kpi-lbl">🛋️ Hétvége</div><div class="kpi-val tabular">${fmtFt(ms.weekendSum)}</div></div>
            </div>
            ${ms.impulseSum > 0 ? `<div style="font-size:0.75rem; color:var(--warn); margin-top:8px;">🤷 Impulzusvásárlás ebben az időszakban: <b class="tabular">${fmtFt(ms.impulseSum)}</b></div>` : ""}
            ${(() => {
              const fsData = getFuelStats();
              return fsData ? `<div style="font-size:0.75rem; color:var(--info); margin-top:6px;">⛽ Autó átlag: <b class="tabular">${fsData.lPer100} L/100km</b> • <b class="tabular">${fsData.ftPerKm} Ft/km</b> (${fmtNum(fsData.dist)} km)</div>` : "";
            })()}
          </section>
          ${state.statIdoszak !== "OSSZES" ? `<button class="btn-secondary rpl stagger" style="--i:6;" onclick="closeCurrentMonth('${escAttr(state.statIdoszak)}', this)">🔒 ${honapCimke(state.statIdoszak)} lezárása &amp; elszámolás mentése</button>` : ""}
          <section class="card stagger" style="--i:5;"><div class="card-head"><span class="card-title">Részletek (koppints → Napló)</span></div>
            ${ms.katList.map(([k, v], i) => {
              const pct = ms.osszKi > 0 ? (v.sum / ms.osszKi * 100).toFixed(1) : "0.0";
              const prevKat = pms ? (pms.katList.find(([pk]) => pk === k)?.[1]?.sum || 0) : 0;
              const limit = budgets[k] || 0;
              const limPct = limit > 0 ? Math.min(100, (v.sum / limit) * 100) : 0;
              const limCol = limPct >= 100 ? "var(--neg)" : limPct >= 75 ? "var(--warn)" : "var(--pos)";
              return `<div class="cat-row clickable" onclick="jumpToNaploCat('${escAttr(k)}')">
                <div class="cat-top">
                  <span>${katIcon(k)} <b>${escHtml(k)}</b><span class="pct-badge tabular">${pct}%</span>${deltaTag(v.sum, prevKat, true)}</span>
                  <b class="tabular">${fmtFt(v.sum)}</b>
                </div>
                <div class="cat-bar-bg"><div class="cat-bar-fill" style="width:${limit > 0 ? limPct : Math.min(100, Number(pct))}%; background:${limit > 0 ? limCol : CHART_COLORS[i % CHART_COLORS.length]};"></div></div>
                ${limit > 0 ? `<div class="budget-meta tabular"><span>Keret: ${fmtFt(limit)}</span><span style="color:${limCol}; font-weight:700;">${Math.round(v.sum / limit * 100)}%</span></div>` : ""}
              </div>`;
            }).join("") || `<div style="font-size:0.82rem; color:var(--muted);">Nincs kiadás.</div>`}
          </section>
          <section class="card stagger" style="--i:6;"><div class="card-head"><span class="card-title">Fizetési arány</span></div>
            <div class="split-bar"><div class="split-z" style="width:${zPct}%"></div><div class="split-v" style="width:${vPct}%"></div></div>
            <div class="split-legend tabular"><span>🟡 Zsolt: <b>${fmtFt(ms.zsoltKi)}</b> (${zPct}%)</span><span>🟢 Vivien: <b>${fmtFt(ms.vivienKi)}</b> (${vPct}%)</span></div>
          </section>`;
      } else if (state.statSub === "bevetel") {
        const bevMap = {}; ms.bevetelek.forEach(r => { bevMap[r.ki] = (bevMap[r.ki] || 0) + r.osszeg; });
        const list = Object.entries(bevMap).sort((a, b) => b[1] - a[1]);
        bodyHtml = `<section class="card stagger" style="--i:4;"><div class="card-head"><span class="card-title">Befizetők</span></div>
          ${list.map(([k, v]) => {
            const pct = ms.osszBev > 0 ? (v / ms.osszBev * 100).toFixed(1) : "0.0";
            return `<div class="cat-row"><div class="cat-top"><span>👤 <b>${escHtml(k)}</b><span class="pct-badge tabular">${pct}%</span></span><b class="tabular" style="color:var(--pos);">${fmtFt(v)}</b></div>
              <div class="cat-bar-bg"><div class="cat-bar-fill" style="width:${Math.min(100, Number(pct))}%; background:var(--pos);"></div></div></div>`;
          }).join("") || `<div style="font-size:0.82rem; color:var(--muted);">Nincs bevétel.</div>`}
        </section>`;
      } else {
        const closed = state.rows.filter(r => r.kat === "Havi zárás").reverse();
        bodyHtml = `<section class="card stagger" style="--i:4;"><div class="card-head"><span class="card-title">Aktív tartozások</span><span class="badge warn">${ms.tartozasok.length} db</span></div>
          ${ms.tartozasok.map(r => `<div class="cat-row"><div class="cat-top">
            <div style="min-width:0;"><b>${escHtml(r.megnev)}</b><div style="font-size:0.70rem; color:var(--muted);">${escHtml(r.datum)}</div></div>
            <div style="display:flex; align-items:center; gap:8px;"><b class="tabular" style="color:var(--neg);">${fmtFt(r.osszeg)}</b><button class="btn-sm rpl" onclick="settleDebt(${r.sheetRow}, this)">Rendezve</button></div>
          </div></div>`).join("") || `<div style="font-size:0.82rem; color:var(--muted);">Nincs aktív tartozás 🎉</div>`}
        </section>
        ${ms.rendezett.length ? `<section class="card stagger" style="--i:5;"><div class="card-head"><span class="card-title">Rendezett</span><span class="badge ok">${ms.rendezett.length} db</span></div>
          ${ms.rendezett.map(r => `<div class="cat-row" style="opacity:0.62;"><div class="cat-top"><div><b>${escHtml(r.megnev)}</b><div style="font-size:0.70rem; color:var(--muted);">${escHtml(r.datum)}</div></div><b class="tabular" style="color:var(--pos);">${fmtFt(r.osszeg)}</b></div></div>`).join("")}
        </section>` : ""}
        ${closed.length ? `<section class="card stagger" style="--i:6;"><div class="card-head"><span class="card-title">🔒 Lezárt hónapok</span><span class="badge ok">${closed.length}</span></div>
          ${closed.map(r => `<div class="cat-row"><div class="cat-top"><div><b>${escHtml(r.megnev.split("|")[0].trim())}</b><div style="font-size:0.69rem; color:var(--muted);">${escHtml(r.datum)} • ${escHtml(r.megnev.split("|").slice(1).join(" · "))}</div></div><b class="tabular">${fmtFt(r.osszeg, true)}</b></div></div>`).join("")}
        </section>` : ""}`;
      }

      const curIdx = honapok.indexOf(state.statIdoszak);
      const isAll = state.statIdoszak === "OSSZES";
      const hasPrev = !isAll && curIdx >= 0 && curIdx < honapok.length - 1;
      const hasNext = !isAll && curIdx > 0;
      const prevYmBtn = hasPrev ? honapok[curIdx + 1] : "";
      const nextYmBtn = hasNext ? honapok[curIdx - 1] : "";

      return `
        <div class="month-bar stagger" style="--i:0;">
          <div class="month-stepper">
            <button class="month-nav-btn rpl" ${hasPrev ? "" : "disabled"} onclick="playSound('tap'); state.statIdoszak='${prevYmBtn}'; state.highlightCat=null; render();" aria-label="Előző hónap">‹</button>
            <div class="month-label">${isAll ? "Minden hónap" : honapCimke(state.statIdoszak)}</div>
            <button class="month-nav-btn rpl" ${hasNext ? "" : "disabled"} onclick="playSound('tap'); state.statIdoszak='${nextYmBtn}'; state.highlightCat=null; render();" aria-label="Következő hónap">›</button>
          </div>
          <button class="month-all-btn rpl ${isAll ? "active" : ""}" onclick="playSound('tap'); state.statIdoszak='${isAll ? (honapok[0] || todayStr().slice(0, 7)) : "OSSZES"}'; state.highlightCat=null; render();">Összes</button>
        </div>
        <section class="card stagger" style="--i:1;">
          <div class="card-head" style="margin-bottom:4px;">
            <span class="card-title">Nettó • ${state.statIdoszak === "OSSZES" ? "Minden hónap" : honapCimke(state.statIdoszak)}</span>
            <button class="card-link" onclick="shareMonthlySummary('${escAttr(state.statIdoszak)}')">📤 Megosztás</button>
          </div>
          <div style="text-align:center; padding:2px 0 12px 0;">
            <div class="tabular" style="font-size:1.9rem; font-weight:900; color:${ms.netto >= 0 ? "var(--pos)" : "var(--neg)"};">${fmtFt(ms.netto, true)}</div>
          </div>
          <div class="kpi-grid">
            <div class="kpi-box"><div class="kpi-lbl">↑ Bevétel ${deltaTag(ms.osszBev, pms ? pms.osszBev : 0, false)}</div><div class="kpi-val tabular" style="color:var(--pos);">${fmtFt(ms.osszBev)}</div></div>
            <div class="kpi-box"><div class="kpi-lbl">↓ Kiadás ${deltaTag(ms.osszKi, pms ? pms.osszKi : 0, true)}</div><div class="kpi-val tabular" style="color:#fecdd3;">${fmtFt(ms.osszKi)}</div></div>
          </div>
        </section>
        <section class="card stagger" style="--i:2;">
          <div class="card-head"><span class="card-title">6 havi trend</span><span style="font-size:0.68rem; color:var(--muted);"><span style="color:var(--pos);">■</span> Bev. <span style="color:var(--neg);">■</span> Kiad.</span></div>
          ${renderTrendChart(state.statIdoszak)}
        </section>
        <div class="seg cols-3 stagger" style="--i:3;">
          <div class="seg-btn rpl ${state.statSub === "kiadas" ? "active" : ""}" onclick="playSound('tab'); state.statSub='kiadas'; render();">Kiadások</div>
          <div class="seg-btn rpl ${state.statSub === "bevetel" ? "active" : ""}" onclick="playSound('tab'); state.statSub='bevetel'; render();">Bevételek</div>
          <div class="seg-btn rpl ${state.statSub === "tartozas" ? "active" : ""}" onclick="playSound('tab'); state.statSub='tartozas'; render();">Tartozások</div>
        </div>
        ${bodyHtml}`;
    }

    // --- 3. LAKÁS / OTTHON ---
    function getAlbMeta() {
      const beall = state.rows.filter(r => r.kat === "Albérlet: Beállítás");
      let berletiDij = 0, kaucio = 0, fizNap = 10, foberlo = "", megj = "";
      if (beall.length) {
        const last = beall[beall.length - 1]; berletiDij = last.osszeg;
        last.megnev.split("|").forEach(p => {
          p = p.trim();
          if (p.startsWith("kaucio:")) kaucio = Number(p.replace("kaucio:", "")) || 0;
          if (p.startsWith("nap:")) fizNap = Number(p.replace("nap:", "")) || 10;
          if (p.startsWith("foberlo:")) foberlo = p.replace("foberlo:", "").trim();
          if (p.startsWith("megj:")) megj = p.replace("megj:", "").trim();
        });
      }
      return { berletiDij, kaucio, fizNap, foberlo, megj };
    }
    function renderOtthon() {
      const shopCount = getShoppingList().length;
      const fixDue = getRecurring().filter(f => !f.paidThisMonth).length;
      const wExp = getWarranties().filter(w => w.daysLeft !== null && w.daysLeft >= 0 && w.daysLeft <= 30).length;
      const tabs = [
        ["alb", "🏠", "Albérlet", 0],
        ["cel", "🎯", "Célok", 0],
        ["fix", "🔁", "Fixek", fixDue],
        ["lista", "🛒", "Lista", shopCount],
        ["gar", "🛡️", "Garancia", wExp],
        ["datum", "🎉", "Dátumok", 0],
        ["ora", "⚡", "Mérőórák", 0],
        ["hitel", "🏦", "Hitelek", 0],
        ["extrak", "🚀", "Extrák", 0],
        ["beall", "⚙️", "Adatok", 0]
      ];
      let sub = state.otthonTab === "alb" ? renderAlberletSub()
        : state.otthonTab === "cel" ? renderCelokSub()
        : state.otthonTab === "fix" ? renderFixekSub()
        : state.otthonTab === "lista" ? renderListaSub()
        : state.otthonTab === "gar" ? renderGaranciaSub()
        : state.otthonTab === "datum" ? renderDatumokSub()
        : state.otthonTab === "ora" ? renderOraSub()
        : state.otthonTab === "hitel" ? renderHitelSub()
        : state.otthonTab === "extrak" ? (typeof renderExtrakSub === "function" ? renderExtrakSub() : "")
        : renderAlbBeallSub();
      return `<div class="subtab-grid stagger" style="--i:0;">${tabs.map(([k, ico, lbl, badge]) => `
        <div class="subtab-card rpl ${state.otthonTab === k ? "active" : ""}" onclick="playSound('tab'); state.otthonTab='${k}'; render();">
          ${badge > 0 ? `<span class="st-badge tabular">${badge}</span>` : ""}
          <span class="st-ico">${ico}</span>
          <span class="st-lbl">${lbl}</span>
        </div>`).join("")}</div>${sub}`;
    }
    function renderGaranciaSub() {
      const list = getWarranties();
      return `<section class="card stagger" style="--i:1;">
        <div class="card-head"><span class="card-title">🛡️ Garancia-nyilvántartó</span><span class="badge ok">${list.length} db</span></div>
        ${list.map(w => {
          const cls = w.daysLeft !== null && w.daysLeft < 0 ? "expired" : (w.daysLeft !== null && w.daysLeft <= 30 ? "expiring" : "");
          const lbl = w.daysLeft === null ? "" : w.daysLeft < 0 ? "Lejárt" : w.daysLeft === 0 ? "Ma jár le!" : `${w.daysLeft} nap`;
          const cDel = state.confirmWarrantyDel === w.sheetRow;
          return `<div class="warranty-card ${cls}">
            <div style="min-width:0;">
              <div style="font-weight:700; font-size:0.88rem;">${escHtml(w.name)}</div>
              <div style="font-size:0.70rem; color:var(--muted);">Lejárat: ${escHtml(w.exp)}${w.price ? ` • ${fmtFt(w.price)}` : ""}${lbl ? ` • <b>${lbl}</b>` : ""}</div>
            </div>
            ${!cDel
              ? `<button class="icon-btn rpl" style="width:32px; height:32px;" onclick="playSound('tap'); state.confirmWarrantyDel=${w.sheetRow}; render();">🗑️</button>`
              : `<button class="btn-del-xs rpl" onclick="state.confirmWarrantyDel=null; deleteRow(${w.sheetRow}, this)">Biztos?</button>`}
          </div>`;
        }).join("") || `<div style="font-size:0.82rem; color:var(--muted);">Még nincs rögzített garancia.</div>`}
      </section>
      <section class="card stagger" style="--i:2;">
        <div class="card-head"><span class="card-title">Új garancia hozzáadása</span></div>
        <div class="field"><label>Termék neve</label><input type="text" id="garNev" placeholder="pl. iPhone 14, TV, Mosógép" /></div>
        <div class="two-col field"><div><label>Érték (Ft, opc.)</label><input type="number" id="garAr" placeholder="120000" /></div><div><label>Lejárat dátuma</label><input type="date" id="garExp" /></div></div>
        <button class="btn-primary rpl" id="btnAddGar" onclick="submitWarranty(this)">Garancia mentése</button>
      </section>`;
    }
    function renderDatumokSub() {
      const list = getEvents();
      return `<section class="card stagger" style="--i:1;">
        <div class="card-head"><span class="card-title">🎉 Fontos dátumok</span><span class="badge ok">${list.length} db</span></div>
        ${list.map(e => {
          const lbl = e.daysLeft === null ? "" : e.daysLeft < 0 ? `${Math.abs(e.daysLeft)} napja` : e.daysLeft === 0 ? "MA! 🎊" : `${e.daysLeft} nap múlva`;
          const cDel = state.confirmEventDel === e.sheetRow;
          return `<div class="event-card">
            <div style="min-width:0;">
              <div style="font-weight:700; font-size:0.88rem;">${escHtml(e.name)}</div>
              <div style="font-size:0.70rem; color:var(--muted);">📅 ${escHtml(e.date)} • <b style="color:var(--purple);">${lbl}</b></div>
            </div>
            ${!cDel
              ? `<button class="icon-btn rpl" style="width:32px; height:32px;" onclick="playSound('tap'); state.confirmEventDel=${e.sheetRow}; render();">🗑️</button>`
              : `<button class="btn-del-xs rpl" onclick="state.confirmEventDel=null; deleteRow(${e.sheetRow}, this)">Biztos?</button>`}
          </div>`;
        }).join("") || `<div style="font-size:0.82rem; color:var(--muted);">Még nincs fontos dátum felvéve.</div>`}
      </section>
      <section class="card stagger" style="--i:2;">
        <div class="card-head"><span class="card-title">Új dátum / évforduló</span></div>
        <div class="two-col field"><div><label>Esemény neve</label><input type="text" id="evNev" placeholder="pl. Évforduló, Szülinap" /></div><div><label>Dátum</label><input type="date" id="evDate" /></div></div>
        <button class="btn-primary rpl" id="btnAddEv" onclick="submitEvent(this)">Dátum mentése</button>
      </section>`;
    }
    function renderCelokSub() {
      const goals = getGoals();
      return `${goals.map((g, i) => {
        const cDel = state.confirmGoalDeleteRow === g.sheetRow;
        return `
        <section class="card stagger" style="--i:${i + 1};">
          <div style="display:flex; align-items:center; gap:14px;">
            ${renderRingSvg(g.pct, "#10b981")}
            <div style="flex:1; min-width:0;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <span style="font-weight:800; font-size:0.96rem;">🎯 ${escHtml(g.name)}</span>
                ${!cDel
                  ? `<button class="icon-btn rpl" style="width:30px; height:30px;" onclick="playSound('tap'); state.confirmGoalDeleteRow=${g.sheetRow}; render();">🗑️</button>`
                  : `<button class="btn-del-xs rpl" onclick="deleteRow(${g.sheetRow}, this)">Biztos?</button>`}
              </div>
              <div class="tabular" style="font-size:1.12rem; font-weight:900; color:var(--pos); margin-top:3px;">${fmtFt(g.saved)}</div>
              <div style="font-size:0.71rem; color:var(--muted);">Cél: ${fmtFt(g.target)}${g.deadline ? ` • ${escHtml(g.deadline)}` : ""}</div>
            </div>
          </div>
          <button class="btn-secondary rpl" onclick="openSheet('goalAdd', '${escAttr(g.name)}')">＋ Félretétel ehhez a célhoz</button>
        </section>`;
      }).join("") || `<div class="card stagger" style="--i:1; font-size:0.84rem; color:var(--muted);">Még nincs közös megtakarítási cél. Hozzatok létre egyet (pl. Nyaralás, Tartalék)!</div>`}
        <button class="btn-primary rpl stagger" style="--i:3;" onclick="openSheet('newGoal')">🎯 Új megtakarítási cél</button>`;
    }
    function renderFixekSub() {
      const fixes = getRecurring();
      return `<section class="card stagger" style="--i:1;">
        <div class="card-head"><span class="card-title">Ismétlődő fix tételek</span><span class="badge ok">${fixes.filter(f => f.paidThisMonth).length}/${fixes.length} OK</span></div>
        ${fixes.map(f => {
          const cDel = state.confirmFixDeleteRow === f.sheetRow;
          return `<div class="fix-row">
            <div style="min-width:0;">
              <div style="font-weight:700; font-size:0.88rem;">${escHtml(f.name)}</div>
              <div style="font-size:0.70rem; color:var(--muted);">${escHtml(f.kat)} • ${escHtml(f.ki)} • ${f.nap}. nap • <b class="tabular">${fmtFt(f.osszeg)}</b></div>
            </div>
            <div style="display:flex; gap:6px; align-items:center; flex-shrink:0;">
              ${f.paidThisMonth
                ? `<span class="badge ok">✓ OK</span>`
                : `<button class="btn-sm rpl" onclick="logRecurring(${f.sheetRow}, this)">Rögzítem</button>`}
              ${!cDel
                ? `<button class="icon-btn rpl" style="width:32px; height:32px;" title="Törlés" onclick="playSound('tap'); state.confirmFixDeleteRow=${f.sheetRow}; render();">🗑️</button>`
                : `<button class="btn-del-xs rpl" onclick="state.confirmFixDeleteRow=null; deleteRow(${f.sheetRow}, this)">Biztos?</button>`}
            </div>
          </div>`;
        }).join("") || `<div style="font-size:0.82rem; color:var(--muted);">Még nincs felvett előfizetés vagy fix költség.</div>`}
      </section>
      <button class="btn-primary rpl stagger" style="--i:2;" onclick="openSheet('newFix')">🔁 Új fix tétel hozzáadása</button>`;
    }
    function renderListaSub() {
      const items = getShoppingList();
      return `<section class="card stagger" style="--i:1;">
        <div class="card-head"><span class="card-title">Közös bevásárlólista</span><span style="font-size:0.74rem; color:var(--muted);">${items.length} tétel</span></div>
        <div class="search-row" style="margin-bottom:0;">
          <input type="text" id="inpShopItem" placeholder="pl. Kenyér, tej, kávé..." onkeydown="if(event.key==='Enter')addShopItem();" />
          <button class="btn-primary rpl" style="width:54px; min-height:46px; flex-shrink:0;" onclick="addShopItem(this)">＋</button>
        </div>
      </section>
      <div class="stagger" style="--i:2;">
        ${items.map(r => `<div class="shop-row">
          <span class="shop-name">🛒 ${escHtml(r.megnev)}</span>
          <div class="shop-actions">
            <button class="btn-sm rpl" onclick="buyShopItem(${r.sheetRow}, '${escAttr(r.megnev)}')">Megvettem</button>
            <button class="icon-btn rpl" style="width:32px; height:32px;" onclick="deleteRow(${r.sheetRow}, this)">✕</button>
          </div>
        </div>`).join("") || `<div class="card" style="text-align:center; color:var(--muted); font-size:0.83rem;">Üres a bevásárlólista ✨</div>`}
      </div>`;
    }
    function renderAlberletSub() {
      const m = getAlbMeta(), ma = new Date(), maPrefix = todayStr().slice(0, 7);
      const albPenz = state.rows.filter(r => r.kat === "Lakhatás & Rezsi" || r.kat === "Albérlet: Csak napló" || r.megnev.startsWith("Albérlet:"));
      const ehavi = albPenz.filter(r => r.datum.startsWith(maPrefix));
      const fizetve = ehavi.some(r => /bérleti díj|lakbér|albérlet|lakhatás/i.test(r.megnev));
      const visible = [...albPenz].reverse().slice(0, state.albNaploLimit);
      return `
        <section class="card stagger" style="--i:1;">
          <div class="card-head"><span class="card-title">Albérlet • ${HONAP_NEVEK[ma.getMonth()]}</span>${fizetve ? `<span class="badge ok">✓ Rendben</span>` : `<span class="badge warn">⏳ ${m.fizNap}. napig</span>`}</div>
          <div class="kpi-grid">
            <div class="kpi-box"><div class="kpi-lbl">Bérleti díj</div><div class="kpi-val tabular" style="color:var(--warn);">${fmtFt(m.berletiDij)}</div></div>
            <div class="kpi-box"><div class="kpi-lbl">E havi</div><div class="kpi-val tabular" style="color:var(--pos);">${fmtFt(ehavi.reduce((s, r) => s + r.osszeg, 0))}</div></div>
            <div class="kpi-box"><div class="kpi-lbl">Kaució</div><div class="kpi-val tabular" style="color:var(--info);">${fmtFt(m.kaucio)}</div></div>
            <div class="kpi-box"><div class="kpi-lbl">Összesen</div><div class="kpi-val tabular">${fmtFt(albPenz.reduce((s, r) => s + r.osszeg, 0))}</div></div>
          </div>
          ${m.foberlo ? `<div style="font-size:0.75rem; color:var(--text-2); margin-top:10px;">👤 ${escHtml(m.foberlo)}</div>` : ""}
        </section>
        <section class="card stagger" style="--i:2;"><div class="card-head"><span class="card-title">Befizetés</span></div>
          <div class="seg"><div class="seg-btn rpl ${state.albKi === "Zsolt" ? "active" : ""}" onclick="playSound('tap'); state.albKi='Zsolt'; render();">Zsolt</div><div class="seg-btn rpl ${state.albKi === "Vivien" ? "active" : ""}" onclick="playSound('tap'); state.albKi='Vivien'; render();">Vivien</div></div>
          <div class="field"><label>Megjegyzés</label><input type="text" id="albMegj" value="${escAttr(state.albMegj)}" oninput="state.albMegj=this.value;" placeholder="pl. Havi bérleti díj" /></div>
          <div class="two-col field"><div><label>Összeg (Ft)</label><input type="number" inputmode="numeric" id="albOsszeg" value="${escAttr(state.albOsszeg !== null ? state.albOsszeg : (m.berletiDij || ""))}" oninput="state.albOsszeg=this.value;" /></div><div><label>Dátum</label><input type="date" id="albDatum" value="${escAttr(state.albDatum || todayStr())}" onchange="state.albDatum=this.value;" /></div></div>
          <label style="display:flex; align-items:center; gap:9px; font-size:0.80rem; color:var(--text-2); margin:4px 0 12px 0;"><input type="checkbox" id="albKasszabol" ${state.albKasszabol ? "checked" : ""} onchange="state.albKasszabol=this.checked;" style="width:20px; min-height:20px;" />Levonom a közös kasszából is</label>
          <button class="btn-primary rpl" id="btnSaveAlbBefiz" onclick="submitAlbBefiz(this)">Befizetés mentése</button>
        </section>
        <section class="card stagger" style="--i:3;"><div class="card-head"><span class="card-title">Előzmények</span></div>
          ${visible.map(r => renderTxRow(r)).join("") || `<div style="font-size:0.82rem; color:var(--muted);">Nincs még adat.</div>`}
          ${albPenz.length > state.albNaploLimit ? `<button class="btn-secondary rpl" onclick="playSound('tap'); state.albNaploLimit+=20; render();">Több betöltése (${albPenz.length - state.albNaploLimit})</button>` : ""}
        </section>`;
    }
    function renderOraSub() {
      const orak = {};
      state.rows.filter(r => r.kat === "Albérlet: Óraállás").forEach(r => { const n = r.megnev.split("|")[0].trim(); if (!orak[n]) orak[n] = []; orak[n].push(r); });
      return `${Object.entries(orak).map(([nev, list], i) => {
        const last = list[list.length - 1], prev = list.length >= 2 ? list[list.length - 2] : null;
        const diff = prev ? last.osszeg - prev.osszeg : null;
        const deltas = [];
        for (let j = 1; j < list.length; j++) {
          const d = list[j].osszeg - list[j - 1].osszeg;
          if (d >= 0) deltas.push(d);
        }
        const recentDeltas = deltas.slice(-8);
        const maxD = Math.max(1, ...recentDeltas);
        const spark = recentDeltas.length >= 2
          ? `<div class="meter-spark" title="Fogyasztási trend">${recentDeltas.map(d => `<div class="meter-bar" style="height:${Math.max(14, Math.round(d / maxD * 100))}%;"></div>`).join("")}</div>`
          : "";
        return `<div class="meter-card stagger" style="--i:${i + 1}; flex-direction:column; align-items:stretch;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div><div style="font-weight:800; font-size:0.90rem;">${escHtml(nev)}</div><div style="font-size:0.71rem; color:var(--muted);">📅 ${escHtml(last.datum)}</div></div>
            <div style="text-align:right;"><div class="tabular" style="font-weight:900; font-size:1.1rem; color:var(--info);">${fmtNum(last.osszeg)}</div>${diff !== null && diff >= 0 ? `<div class="tabular" style="font-size:0.69rem; color:var(--pos);">+${fmtNum(diff)} fogyasztás</div>` : ""}</div>
          </div>
          ${spark}
        </div>`;
      }).join("") || `<div class="card stagger" style="--i:1; font-size:0.82rem; color:var(--muted);">Még nincs óraállás.</div>`}
      <section class="card stagger" style="--i:3;"><div class="card-head"><span class="card-title">Új óraállás</span></div>
        <div class="field"><label>Mérőóra</label><select id="oraTipus"><option>⚡ Villanyóra (kWh)</option><option>🔥 Gázóra (m³)</option><option>💧 Hideg vízóra (m³)</option><option>♨️ Meleg vízóra (m³)</option></select></div>
        <div class="two-col field"><div><label>Óraállás</label><input type="number" inputmode="numeric" id="oraAllas" placeholder="12450" /></div><div><label>Dátum</label><input type="date" id="oraDatum" value="${todayStr()}" /></div></div>
        <div class="field"><label>Megjegyzés</label><input type="text" id="oraMegj" placeholder="pl. Fotózva, diktálva" /></div>
        <button class="btn-primary rpl" id="btnSaveOra" onclick="submitOra(this)">Óraállás mentése</button>
      </section>`;
    }
    function renderAlbBeallSub() {
      const m = getAlbMeta();
      return `<section class="card stagger" style="--i:1;"><div class="card-head"><span class="card-title">Lakás adatai</span></div>
        <div class="field"><label>Havi bérleti díj (Ft)</label><input type="number" id="setBerleti" value="${escAttr(m.berletiDij || "")}" /></div>
        <div class="field"><label>Kaució (Ft)</label><input type="number" id="setKaucio" value="${escAttr(m.kaucio || "")}" /></div>
        <div class="field"><label>Fizetési határnap (1–31)</label><input type="number" id="setNap" value="${escAttr(m.fizNap)}" /></div>
        <div class="field"><label>Főbérlő neve / tel</label><input type="text" id="setFob" value="${escAttr(m.foberlo)}" /></div>
        <div class="field"><label>Megjegyzés</label><input type="text" id="setMegj" value="${escAttr(m.megj)}" /></div>
        <button class="btn-primary rpl" id="btnSaveAlbAdatok" onclick="submitAlbAdatok(this)">Adatok mentése</button>
      </section>`;
    }
    function renderHitelSub() {
      const keretek = state.rows.filter(r => r.kat === "Hitel: Keret");
      const torl = state.rows.filter(r => r.kat === "Hitel: Törlesztés");
      const maPrefix = todayStr().slice(0, 7);
      const hNevek = keretek.map(k => k.megnev.split("|")[0].trim());
      return `${keretek.map((h, i) => {
        const reszek = h.megnev.split("|").map(s => s.trim()), nev = reszek[0];
        let havi = 0, kezdet = h.datum, vege = "";
        reszek.slice(1).forEach(p => { if (p.startsWith("havi:")) havi = Number(p.replace("havi:", "")) || 0; if (p.startsWith("kezdet:")) kezdet = p.replace("kezdet:", "").trim(); if (p.startsWith("vege:")) vege = p.replace("vege:", "").trim(); });
        const bef = torl.filter(t => t.megnev.startsWith(nev));
        const kifizetve = bef.reduce((s, t) => s + t.osszeg, 0);
        const ehavi = bef.filter(t => t.datum.startsWith(maPrefix) && !t.megnev.includes("korábbi")).reduce((s, t) => s + t.osszeg, 0);
        const hatr = Math.max(0, h.osszeg - kifizetve);
        const pct = h.osszeg > 0 ? Math.min(100, (kifizetve / h.osszeg * 100)).toFixed(1) : "0.0";
        return `<section class="card stagger" style="--i:${i + 1};"><div style="display:flex; align-items:center; gap:14px;">${renderRingSvg(pct, "#38bdf8")}
          <div style="flex:1; min-width:0;"><div style="font-weight:800; font-size:0.96rem;">🏦 ${escHtml(nev)}</div><div style="font-size:0.71rem; color:var(--muted); margin-top:3px;">Hátralévő:</div><div class="tabular" style="font-size:1.22rem; font-weight:900; color:var(--warn);">${fmtFt(hatr)}</div><div style="font-size:0.70rem; color:var(--muted); margin-top:3px;">E havi: <b class="tabular" style="color:var(--pos);">${fmtFt(ehavi)}</b>${havi ? ` • ${fmtFt(havi)}/hó` : ""}</div></div></div>
          <div style="font-size:0.70rem; color:var(--muted); margin-top:10px; border-top:1px solid rgba(255,255,255,0.06); padding-top:8px;">🗓️ ${escHtml(kezdet)} → ${escHtml(vege || "folyamatban")} • <b class="tabular">${fmtFt(kifizetve)} / ${fmtFt(h.osszeg)}</b></div></section>`;
      }).join("") || `<div class="card stagger" style="--i:1; font-size:0.84rem; color:var(--muted);">Még nincs hitel.</div>`}
      ${hNevek.length ? `<section class="card stagger" style="--i:3;"><div class="card-head"><span class="card-title">Törlesztés rögzítése</span></div>
        <div class="field"><label>Hitel</label><select id="hitelValaszt">${hNevek.map(n => `<option value="${escAttr(n)}">${escHtml(n)}</option>`).join("")}</select></div>
        <div class="two-col field"><div><label>Összeg (Ft)</label><input type="number" inputmode="numeric" id="hitelOsszeg" placeholder="50000" /></div><div><label>Dátum</label><input type="date" id="hitelDatum" value="${todayStr()}" /></div></div>
        <button class="btn-primary rpl" id="btnSaveHitel" onclick="submitHitelTorlesztes(this)">Levonás rögzítése</button></section>` : ""}
      <button class="btn-secondary rpl stagger" style="--i:4;" onclick="openSheet('newLoan')">＋ Új hitel hozzáadása</button>`;
    }

    // --- 4. NAPLÓ ---
    function getNaploFiltered() {
      let list = [...state.rows].reverse();
      if (state.naploSzuro === "Kiadások") list = list.filter(r => !r.kat.startsWith("Bevétel:") && !KIZART_KATEGORIAK.includes(r.kat));
      else if (state.naploSzuro === "Bevételek") list = list.filter(r => r.kat.startsWith("Bevétel:"));
      else if (state.naploSzuro === "Albérlet") list = list.filter(r => r.kat === "Lakhatás & Rezsi" || r.kat.startsWith("Albérlet:") || r.megnev.startsWith("Albérlet:"));
      else if (state.naploSzuro === "Tartozások") list = list.filter(r => r.kat === "Tartozás" || r.kat === "Tartozás: Rendezve");
      else if (state.naploSzuro === "Hitelek") list = list.filter(r => r.kat.startsWith("Hitel:"));
      else if (state.naploSzuro === "Korrekciók") list = list.filter(r => r.kat === "Egyenleg: Korrekció");
      else if (state.naploSzuro === "★ Kedvencek") list = list.filter(r => isStarred(r));
      if (state.naploRange === "Ma") {
        const t = todayStr();
        list = list.filter(r => r.datum === t);
      } else if (state.naploRange === "7 nap") {
        const d = new Date(); d.setDate(d.getDate() - 6);
        const minStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        list = list.filter(r => r.datum >= minStr);
      } else if (state.naploRange === "Ez a hónap") {
        const ym = todayStr().slice(0, 7);
        list = list.filter(r => r.datum.startsWith(ym));
      } else if (state.naploRange === "Előző hónap") {
        const pym = getPrevMonth(todayStr().slice(0, 7));
        if (pym) list = list.filter(r => r.datum.startsWith(pym));
      }
      if (state.naploKereso) {
        const q = state.naploKereso.toLowerCase();
        list = list.filter(r => `${r.megnev} ${r.kat} ${r.ki} ${r.datum}`.toLowerCase().includes(q));
      }
      return list;
    }
    function getNaploResultsHtml() {
      const list = getNaploFiltered();
      const bev = list.filter(r => r.kat.startsWith("Bevétel:")).reduce((s, r) => s + r.osszeg, 0);
      const ki = list.filter(r => !r.kat.startsWith("Bevétel:") && !KIZART_KATEGORIAK.includes(r.kat)).reduce((s, r) => s + r.osszeg, 0);
      const isCf = ["Összes", "Kiadások", "Bevételek"].includes(state.naploSzuro);
      const summary = isCf
        ? `<div class="summary-strip tabular"><div><div class="sum-lbl">Bevétel</div><div class="sum-val" style="color:var(--pos);">+${fmtCompact(bev)}</div></div><div><div class="sum-lbl">Kiadás</div><div class="sum-val" style="color:var(--neg);">−${fmtCompact(ki)}</div></div><div><div class="sum-lbl">Nettó (${list.length})</div><div class="sum-val" style="color:${bev - ki >= 0 ? "var(--pos)" : "var(--neg)"};">${fmtCompact(bev - ki)}</div></div></div>`
        : `<div class="summary-strip tabular"><div><div class="sum-lbl">Tételek</div><div class="sum-val">${list.length} db</div></div><div style="grid-column:span 2;"><div class="sum-lbl">Összesen</div><div class="sum-val">${fmtFt(list.reduce((s, r) => s + r.osszeg, 0))}</div></div></div>`;

      const groups = [];
      list.slice(0, state.naploLimit).forEach(r => {
        const d = r.datum || "Ismeretlen";
        if (!groups.length || groups[groups.length - 1].date !== d) groups.push({ date: d, items: [] });
        groups[groups.length - 1].items.push(r);
      });
      const body = groups.length ? groups.map(g => `<div class="date-hdr"><span>${escHtml(friendlyDate(g.date))}</span><span>${g.items.length} tétel</span></div>` + g.items.map(r => renderTxRow(r)).join("")).join("") : `<div class="card" style="text-align:center; color:var(--muted);">Nincs találat.</div>`;
      return summary + body + (list.length > state.naploLimit ? `<button class="btn-secondary rpl" onclick="playSound('tap'); state.naploLimit+=35; updateNaploResults();">⬇️ Több betöltése (${list.length - state.naploLimit})</button>` : "");
    }
    function updateNaploResults() { const el = document.getElementById("naploResults"); if (el) el.innerHTML = getNaploResultsHtml(); }
    function renderNaplo() {
      const sz = ["Összes", "Kiadások", "Bevételek", "★ Kedvencek", "Albérlet", "Tartozások", "Hitelek", "Korrekciók"];
      const ranges = ["Minden", "Ma", "7 nap", "Ez a hónap", "Előző hónap"];
      return `<div class="pills-row stagger" style="--i:0;">${sz.map(s => `<div class="pill rpl ${state.naploSzuro === s ? "active" : ""}" onclick="playSound('tap'); state.naploSzuro='${s}'; state.naploLimit=35; renderNaploFilter('${s}');">${s}</div>`).join("")}</div>
        <div class="range-row stagger" style="--i:1;">${ranges.map(rg => `<div class="range-pill rpl ${state.naploRange === rg ? "active" : ""}" onclick="playSound('tap'); state.naploRange='${rg}'; state.naploLimit=35; renderNaploRange('${rg}');">${rg}</div>`).join("")}</div>
        <div class="search-row stagger" style="--i:1;"><div class="search-input-wrap">${ICONS.search}<input type="text" placeholder="Keresés név, kategória, dátum..." value="${escAttr(state.naploKereso)}" oninput="state.naploKereso=this.value; state.naploLimit=35; updateNaploResults();" /></div>
        <button class="icon-btn rpl" style="width:44px; height:44px;" onclick="playSound('refresh'); showToast('Frissítés...'); loadData();">${ICONS.refresh}</button></div>
        <div id="naploResults" class="stagger" style="--i:2;">${getNaploResultsHtml()}</div>`;
    }
    function renderNaploFilter(selected) {
      document.querySelectorAll(".pills-row .pill").forEach(el => {
        el.classList.toggle("active", el.textContent.trim() === selected);
      });
      updateNaploResults();
    }
    function renderNaploRange(selected) {
      document.querySelectorAll(".range-row .range-pill").forEach(el => {
        el.classList.toggle("active", el.textContent.trim() === selected);
      });
      updateNaploResults();
    }

    // --- BOTTOM SHEETS ---
    function selectAddCat(val) {
      playSound("tap");
      syncAddForm();
      const prevKat = state.ujTipus === "bevetel" ? state.ujBevKat : state.ujKiKat;
      if (state.ujTipus === "bevetel") state.ujBevKat = val;
      else state.ujKiKat = val;
      // Ha Tartozásról / Tartozásra váltunk, frissítjük az extra mezőt; egyébként csak az active osztályt!
      if ((prevKat === "Tartozás") !== (val === "Tartozás") || (prevKat === "Üzemanyag & Autó") !== (val === "Üzemanyag & Autó")) {
        renderSheet(false);
        return;
      }
      document.querySelectorAll("#sheetRoot .cat-chip").forEach(el => {
        el.classList.toggle("active", el.dataset.cat === val);
      });
    }
    function selectAddWho(who) {
      playSound("tap");
      syncAddForm();
      state.ujKi = who;
      document.querySelectorAll("#sheetRoot .who-btn").forEach(el => {
        el.classList.toggle("active", el.dataset.who === who);
      });
    }

    function renderSheet(animate = false) {
      const root = document.getElementById("sheetRoot");
      if (!state.activeSheet || state.titkosMod) {
        root.innerHTML = "";
        sheetMountedFor = null;
        return;
      }
      const shouldAnim = animate || sheetMountedFor !== state.activeSheet;
      sheetMountedFor = state.activeSheet;
      let inner = "";
      if (state.activeSheet === "add") {
        const isBev = state.ujTipus === "bevetel";
        const opciok = isBev ? BEVETEL_OPCIOK : getKiadasOpciok();
        const isEur = state.ujCurrency === "EUR";
        const curAmt = parsePositiveAmount(state.ujOsszeg);
        const eurPreview = isEur ? (curAmt !== null ? `≈ ${fmtNum(Math.round(curAmt * state.eurRate))} Ft (1 € = ${fmtNum(state.eurRate)} Ft)` : `1 € = ${fmtNum(state.eurRate)} Ft`) : "";
        const aktKat = isBev ? state.ujBevKat : state.ujKiKat;
        const extra = isBev
          ? `<div class="field"><label>Kitől / Ki tette bele?</label><input type="text" id="inpKi" value="${escAttr(state.ujBevKi)}" oninput="state.ujBevKi=this.value;" placeholder="pl. Zsolt, Vivien" /></div>`
          : aktKat === "Tartozás"
            ? `<div class="even-col field"><div><label>Ki tartozik?</label><input type="text" id="inpKiTart" value="${escAttr(state.ujKiTart)}" oninput="state.ujKiTart=this.value;" placeholder="pl. Zsolt" /></div><div><label>Kinek?</label><input type="text" id="inpKinekTart" value="${escAttr(state.ujKinekTart)}" oninput="state.ujKinekTart=this.value;" placeholder="pl. Vivien" /></div></div>`
            : `<div class="seg"><div class="seg-btn rpl who-btn ${state.ujKi === "Zsolt" ? "active" : ""}" data-who="Zsolt" onclick="selectAddWho('Zsolt')">Zsolt</div><div class="seg-btn rpl who-btn ${state.ujKi === "Vivien" ? "active" : ""}" data-who="Vivien" onclick="selectAddWho('Vivien')">Vivien</div></div>`;
        inner = `
          <div class="sheet-head"><span class="sheet-title">Új tétel</span><button class="icon-btn rpl" onclick="closeSheet()">${ICONS.close}</button></div>
          <div class="seg"><div class="seg-btn rpl ${!isBev ? "active" : ""}" onclick="playSound('tab'); syncAddForm(); state.ujTipus='kiadas'; renderSheet(false);">↓ Kiadás</div><div class="seg-btn rpl ${isBev ? "active" : ""}" onclick="playSound('tab'); syncAddForm(); state.ujTipus='bevetel'; renderSheet(false);">↑ Bevétel</div></div>
          ${state.templates.length && !isBev ? `<div class="tpl-row">${state.templates.map((t, i) => `<span class="tpl-chip" onclick="applyTemplate(${i})">⚡ ${escHtml(t.name)} · ${fmtCompact(t.osszeg)}</span>`).join("")}</div>` : ""}
          <div class="amount-big-wrap"><button type="button" class="mic-btn ${state.isListening ? "listening" : ""}" title="Hangos rögzítés" onclick="startVoiceInput()">🎤</button><input class="amount-big tabular" type="number" step="any" inputmode="decimal" id="inpOsszeg" value="${escAttr(state.ujOsszeg)}" oninput="state.ujOsszeg=this.value; updateCurrPreview();" placeholder="0" /><button type="button" class="curr-toggle" onclick="toggleCurrency()">${isEur ? "€ EUR" : "Ft HUF"}</button></div>
          <div id="currPreview" class="curr-preview tabular">${eurPreview}</div>
          <div class="preset-row">
            <button class="preset-btn rpl" onclick="addPreset(${isEur ? 5 : 1000},0)">+${isEur ? "5 €" : "1 000"}</button>
            <button class="preset-btn rpl" onclick="addPreset(${isEur ? 10 : 2500},1)">+${isEur ? "10 €" : "2 500"}</button>
            <button class="preset-btn rpl" onclick="addPreset(${isEur ? 20 : 5000},2)">+${isEur ? "20 €" : "5 000"}</button>
            <button class="preset-btn rpl" onclick="addPreset(${isEur ? 50 : 10000},3)">+${isEur ? "50 €" : "10 000"}</button>
          </div>
          <div class="cat-grid ${isBev ? "cols-2" : ""}">${opciok.map(([v, l]) => `<div class="cat-chip rpl ${aktKat === v ? "active" : ""}" data-cat="${escAttr(v)}" onclick="selectAddCat('${escAttr(v)}')">${l}</div>`).join("")}</div>
          ${extra}
          <div class="field"><label>Megnevezés (tipp: #címke)</label><input type="text" id="inpMegnev" value="${escAttr(state.ujMegnev)}" oninput="state.ujMegnev=this.value;" placeholder="${isBev ? "pl. Havi keret" : "pl. Lidl #hétvége"}" /></div>
          ${!isBev && aktKat === "Üzemanyag & Autó" ? `<div class="even-col field"><div><label>Liter (opc.)</label><input type="number" step="0.1" id="inpFuelL" value="${escAttr(state.ujFuelL)}" oninput="state.ujFuelL=this.value;" placeholder="38.5" /></div><div><label>Km óra (opc.)</label><input type="number" id="inpFuelKm" value="${escAttr(state.ujFuelKm)}" oninput="state.ujFuelKm=this.value;" placeholder="184500" /></div></div>` : ""}
          ${!isBev && aktKat !== "Tartozás" ? `<div class="seg cols-3" style="margin-bottom:8px;">
            <div class="seg-btn rpl ${state.ujSplit === "50" ? "active" : ""}" onclick="playSound('tap'); syncAddForm(); state.ujSplit='50'; renderSheet(false);">50-50</div>
            <div class="seg-btn rpl ${state.ujSplit === "Z" ? "active" : ""}" onclick="playSound('tap'); syncAddForm(); state.ujSplit='Z'; renderSheet(false);">Csak Zsolt</div>
            <div class="seg-btn rpl ${state.ujSplit === "V" ? "active" : ""}" onclick="playSound('tap'); syncAddForm(); state.ujSplit='V'; renderSheet(false);">Csak Vivien</div>
          </div>
          <div class="seg cols-3" style="margin-bottom:8px;">
            <div class="seg-btn rpl ${state.ujFeel === "" ? "active" : ""}" onclick="playSound('tap'); syncAddForm(); state.ujFeel=''; renderSheet(false);">Alap</div>
            <div class="seg-btn rpl ${state.ujFeel === "worth" ? "active" : ""}" onclick="playSound('tap'); syncAddForm(); state.ujFeel='worth'; renderSheet(false);">😊 Megérte</div>
            <div class="seg-btn rpl ${state.ujFeel === "impulse" ? "active" : ""}" onclick="playSound('tap'); syncAddForm(); state.ujFeel='impulse'; renderSheet(false);">🤷 Impulzus</div>
          </div>` : ""}
          <div class="field"><label>Dátum</label><input type="date" id="inpDatum" value="${escAttr(state.ujDatum || todayStr())}" onchange="state.ujDatum=this.value;" /></div>
          <label class="keep-open-row"><input type="checkbox" ${state.keepOpen ? "checked" : ""} onchange="state.keepOpen=this.checked;" />Maradjon nyitva mentés után (sorozatbevitel)</label>
          <button class="btn-primary rpl" id="btnSaveUj" onclick="submitUjTetel(this)">Rögzítés</button>`;
      } else if (state.activeSheet === "edit" && state.editTx) {
        const et = state.editTx, cDel = state.confirmDeleteRow === et.sheetRow;
        inner = `
          <div class="sheet-head"><span class="sheet-title">Tétel szerkesztése</span><button class="icon-btn rpl" onclick="closeSheet()">${ICONS.close}</button></div>
          <div class="field"><label>Megnevezés</label><input type="text" id="editMegnev" value="${escAttr(et.megnev)}" /></div>
          <div class="two-col field"><div><label>Összeg (Ft)</label><input type="number" id="editOsszeg" value="${escAttr(et.osszeg)}" /></div><div><label>Dátum</label><input type="date" id="editDatum" value="${escAttr(et.datum || todayStr())}" /></div></div>
          <div class="even-col field"><div><label>Ki?</label><input type="text" id="editKi" value="${escAttr(et.ki)}" /></div><div><label>Kategória</label><input type="text" id="editKat" value="${escAttr(et.kat)}" /></div></div>
          <button class="btn-primary rpl" id="btnSaveEdit" onclick="submitEditTx(this)">Módosítás mentése</button>
          <div class="even-col"><button class="btn-secondary rpl" onclick="toggleStarCurrent()">${isStarred(et) ? "★ Kedvenc" : "☆ Kedvenc"}</button><button class="btn-secondary rpl" onclick="duplicateTxToToday()">📋 Másolás mára</button></div>
          ${!cDel ? `<button class="btn-danger rpl" onclick="playSound('tap'); state.confirmDeleteRow=${et.sheetRow}; renderSheet();">🗑️ Tétel törlése</button>` : `<button class="btn-danger rpl" style="background:rgba(244,63,94,0.34); color:#fff;" onclick="deleteRow(${et.sheetRow}, this)">⚠️ Biztosan törlöd? Koppints ide</button>`}`;
      } else if (state.activeSheet === "sync") {
        const bal = calcBalance();
        inner = `
          <div class="sheet-head"><span class="sheet-title">Egyenleg pontosítása</span><button class="icon-btn rpl" onclick="closeSheet()">${ICONS.close}</button></div>
          <div style="font-size:0.80rem; color:var(--muted); margin-bottom:12px;">Jelenlegi: <b class="tabular" style="color:var(--text);">${fmtFt(bal)}</b>. Írd be a valós egyenleget — korrekcióként rögzítjük.</div>
          <div class="amount-big-wrap"><input class="amount-big tabular" type="number" inputmode="numeric" id="inpValosEgyenleg" placeholder="${bal}" /><span class="amount-unit">Ft</span></div>
          <button class="btn-primary rpl" id="btnSaveSync" onclick="saveBalanceSync(${bal}, this)">Egyenleg rögzítése</button>`;
      } else if (state.activeSheet === "newLoan") {
        inner = `
          <div class="sheet-head"><span class="sheet-title">Új hitel</span><button class="icon-btn rpl" onclick="closeSheet()">${ICONS.close}</button></div>
          <div class="field"><label>Hitel neve</label><input type="text" id="ujHitelNev" placeholder="pl. Lakáshitel" /></div>
          <div class="even-col field"><div><label>Teljes összeg (Ft)</label><input type="number" inputmode="numeric" id="ujHitelOsszeg" placeholder="1500000" /></div><div><label>Havi részlet (Ft)</label><input type="number" inputmode="numeric" id="ujHitelHavi" placeholder="45000" /></div></div>
          <div class="even-col field"><div><label>Kezdet</label><input type="date" id="ujHitelKezdet" value="${todayStr()}" /></div><div><label>Végdátum (opc.)</label><input type="date" id="ujHitelVege" /></div></div>
          <button class="btn-primary rpl" id="btnAddHitel" onclick="submitUjHitel(this)">Hitel mentése</button>`;
      } else if (state.activeSheet === "budgets") {
        const budgets = getBudgetsList();
        inner = `
          <div class="sheet-head"><span class="sheet-title">Havi költségkeretek</span><button class="icon-btn rpl" onclick="closeSheet()">${ICONS.close}</button></div>
          <div class="field"><label>Kategória</label><select id="bgtKat">${getKiadasOpciok().filter(([v]) => v !== "Tartozás").map(([v, l]) => `<option value="${escAttr(v)}">${l}</option>`).join("")}</select></div>
          <div class="amount-big-wrap"><input class="amount-big tabular" type="number" inputmode="numeric" id="bgtOsszeg" placeholder="50000" /><span class="amount-unit">Ft/hó</span></div>
          <button class="btn-primary rpl" id="btnSaveBgt" onclick="submitBudget(this)">Keret mentése</button>
          ${Object.entries(budgets).length ? `<div style="margin-top:14px; border-top:1px solid var(--border); padding-top:10px;">
            ${Object.entries(budgets).map(([k, info]) => `<div class="cat-row"><div class="cat-top">
              <span>${katIcon(k)} ${escHtml(k)}</span>
              <div style="display:flex; align-items:center; gap:8px;">
                <b class="tabular">${fmtFt(info.limit)}/hó</b>
                <button class="icon-btn rpl" style="width:28px; height:28px;" title="Törlés" onclick="deleteRow(${info.sheetRow}, this)">🗑️</button>
              </div>
            </div></div>`).join("")}
          </div>` : ""}`;
      } else if (state.activeSheet === "newGoal") {
        inner = `
          <div class="sheet-head"><span class="sheet-title">Új megtakarítási cél</span><button class="icon-btn rpl" onclick="closeSheet()">${ICONS.close}</button></div>
          <div class="field"><label>Cél neve</label><input type="text" id="goalNev" placeholder="pl. Nyaralás, Tartalék" /></div>
          <div class="two-col field"><div><label>Célösszeg (Ft)</label><input type="number" inputmode="numeric" id="goalCel" placeholder="500000" /></div><div><label>Határidő (opc.)</label><input type="date" id="goalDatum" /></div></div>
          <button class="btn-primary rpl" id="btnAddGoal" onclick="submitNewGoal(this)">Cél létrehozása</button>`;
      } else if (state.activeSheet === "goalAdd") {
        inner = `
          <div class="sheet-head"><span class="sheet-title">Félretétel: ${escHtml(state.activeGoalName || "")}</span><button class="icon-btn rpl" onclick="closeSheet()">${ICONS.close}</button></div>
          <div class="amount-big-wrap"><input class="amount-big tabular" type="number" inputmode="numeric" id="goalAddOsszeg" placeholder="0" /><span class="amount-unit">Ft</span></div>
          <div class="field"><label>Megjegyzés (opc.)</label><input type="text" id="goalAddMegj" placeholder="pl. Havi félretétel" /></div>
          <button class="btn-primary rpl" id="btnGoalAdd" onclick="submitGoalAdd(this)">Hozzáadás a célhoz</button>`;
      } else if (state.activeSheet === "newFix") {
        inner = `
          <div class="sheet-head"><span class="sheet-title">Új fix / ismétlődő tétel</span><button class="icon-btn rpl" onclick="closeSheet()">${ICONS.close}</button></div>
          <div class="field"><label>Megnevezés</label><input type="text" id="fixNev" placeholder="pl. Spotify, Netflix, Internet" /></div>
          <div class="even-col field"><div><label>Összeg (Ft)</label><input type="number" inputmode="numeric" id="fixOsszeg" placeholder="3990" /></div><div><label>Nap (1–31)</label><input type="number" id="fixNap" value="1" /></div></div>
          <div class="even-col field">
            <div><label>Kategória</label><select id="fixKat">${getKiadasOpciok().filter(([v]) => v !== "Tartozás").map(([v, l]) => `<option value="${escAttr(v)}">${l}</option>`).join("")}</select></div>
            <div><label>Ki fizeti?</label><select id="fixKi"><option ${state.owner === "Zsolt" ? "selected" : ""}>Zsolt</option><option ${state.owner === "Vivien" ? "selected" : ""}>Vivien</option></select></div>
          </div>
          <button class="btn-primary rpl" id="btnAddFix" onclick="submitNewFix(this)">Fix tétel mentése</button>`;
      } else if (state.activeSheet === "tokenPrompt") {
        inner = `
          <div class="sheet-head"><span class="sheet-title">🔐 Üdv! Add meg a tokent</span><button class="icon-btn rpl" onclick="closeSheet()">${ICONS.close}</button></div>
          <div style="font-size:0.83rem; color:var(--text-2); line-height:1.5; margin-bottom:14px;">
            Első belépéskor egyszer írd be a Google Apps Scriptben beállított <b>titkos kulcsot (API tokent)</b>.<br>
            <span style="color:var(--muted); font-size:0.76rem;">A telefonod ezután megjegyzi, legközelebb már automatikusan betölt.</span>
          </div>
          <div class="field">
            <label>API Token / PIN</label>
            <input type="password" id="inpApiToken" value="${escAttr(state.apiToken)}" placeholder="Írd be vagy illeszd be a kulcsot..." autocomplete="off" onkeydown="if(event.key==='Enter')saveApiToken();" />
          </div>
          <button class="btn-primary rpl" onclick="saveApiToken()">Mentés és csatlakozás</button>
          <button class="btn-secondary rpl" onclick="closeSheet()">Később</button>`;
      } else if (state.activeSheet === "settings") {
        inner = `
          <div class="sheet-head"><span class="sheet-title">Beállítások</span><button class="icon-btn rpl" onclick="closeSheet()">${ICONS.close}</button></div>
          <label style="display:block; font-size:0.71rem; font-weight:700; color:var(--muted); margin-bottom:6px;">Kié ez a telefon?</label>
          <div class="seg" style="margin-bottom:12px;">
            <div class="seg-btn rpl ${state.owner === "Zsolt" ? "active" : ""}" onclick="setOwner('Zsolt')">🟡 Zsolt</div>
            <div class="seg-btn rpl ${state.owner === "Vivien" ? "active" : ""}" onclick="setOwner('Vivien')">🟢 Vivien</div>
          </div>
          <label style="display:block; font-size:0.71rem; font-weight:700; color:var(--muted); margin-bottom:6px;">Hangulat &amp; Téma</label>
          <div class="theme-grid-4">
            <div class="theme-opt rpl ${state.theme === "aurora" ? "active" : ""}" onclick="setTheme('aurora')"><div class="theme-swatch" style="background:linear-gradient(135deg,#10b981,#06b6d4,#8b5cf6);"></div>Aurora</div>
            <div class="theme-opt rpl ${state.theme === "sunset" ? "active" : ""}" onclick="setTheme('sunset')"><div class="theme-swatch" style="background:linear-gradient(135deg,#f97316,#ec4899,#f59e0b);"></div>Sunset</div>
            <div class="theme-opt rpl ${state.theme === "festive" ? "active" : ""}" onclick="setTheme('festive')"><div class="theme-swatch" style="background:linear-gradient(135deg,#e11d48,#fbbf24,#10b981);"></div>Karácsony</div>
            <div class="theme-opt rpl ${state.theme === "light" ? "active" : ""}" onclick="setTheme('light')"><div class="theme-swatch" style="background:linear-gradient(135deg,#ffffff,#bae6fd,#6ee7b7); border:1px solid rgba(15,23,42,0.2);"></div>Világos</div>
          </div>
          <label style="display:block; font-size:0.71rem; font-weight:700; color:var(--muted); margin-bottom:6px;">Betűméret</label>
          <div class="seg cols-3" style="margin-bottom:10px;">
            <div class="seg-btn rpl ${state.fontSize === "sm" ? "active" : ""}" onclick="setFontSize('sm')">Kicsi</div>
            <div class="seg-btn rpl ${state.fontSize === "md" ? "active" : ""}" onclick="setFontSize('md')">Normál</div>
            <div class="seg-btn rpl ${state.fontSize === "lg" ? "active" : ""}" onclick="setFontSize('lg')">Nagy</div>
          </div>
          <div class="field"><label>🚨 Nagy kiadás jelzés (Ft felett)</label><div class="search-row" style="margin-bottom:0;"><input type="number" id="inpBigLimit" value="${escAttr(state.bigExpenseLimit)}" /><button class="btn-secondary rpl" style="width:92px; margin-top:0;" onclick="saveBigLimit()">Mentés</button></div></div>
          <div class="field">
            <label>⚡ Gyorsgomb-sablonok</label>
            <div class="search-row" style="margin-bottom:4px;">
              <input type="text" id="inpTplName" placeholder="pl. Kávé" />
              <input type="number" id="inpTplAmt" placeholder="950" style="width:92px; flex:none;" />
              <button class="btn-secondary rpl" style="width:46px; margin-top:0;" onclick="addTemplate()">＋</button>
            </div>
            <select id="inpTplKat">${getKiadasOpciok().filter(([v]) => v !== "Tartozás").map(([v, l]) => `<option value="${escAttr(v)}">${l}</option>`).join("")}</select>
            ${state.templates.length ? `<div class="custom-cat-list">${state.templates.map((t, i) => `<span class="custom-cat-tag">${escHtml(t.name)} · ${fmtCompact(t.osszeg)} <button onclick="removeTemplate(${i})">✕</button></span>`).join("")}</div>` : ""}
          </div>
          <button class="btn-secondary rpl" style="margin-top:0;" onclick="toggleSound()">${state.soundOn ? "🔊 Hangeffektek: BE" : "🔇 Hangeffektek: KI"}</button>
          <div class="field" style="margin-top:12px;"><label>💶 EUR árfolyam (Ft / 1 €)</label><div class="search-row" style="margin-bottom:0;"><input type="number" id="inpEurRate" value="${escAttr(state.eurRate)}" /><button class="btn-secondary rpl" style="width:92px; margin-top:0;" onclick="saveEurRate()">Mentés</button></div></div>
          <div class="field" style="margin-top:10px;">
            <label>🏷️ Saját kiadási kategóriák</label>
            <div class="search-row" style="margin-bottom:0;">
              <input type="text" id="inpCatEmoji" placeholder="🐶" style="width:54px; text-align:center; flex:none;" />
              <input type="text" id="inpCatName" placeholder="pl. Kutya, Ruha..." onkeydown="if(event.key==='Enter')addCustomCat();" />
              <button class="btn-secondary rpl" style="width:52px; margin-top:0;" onclick="addCustomCat()">＋</button>
            </div>
            ${state.customCats.length ? `<div class="custom-cat-list">${state.customCats.map(c => `<span class="custom-cat-tag">${escHtml(c.emoji || "🏷️")} ${escHtml(c.name)} <button onclick="removeCustomCat('${escAttr(c.name)}')">✕</button></span>`).join("")}</div>` : ""}
          </div>
          <div class="field" style="margin-top:12px;"><label>🔐 API Token / PIN</label><input type="password" id="inpApiToken" value="${escAttr(state.apiToken)}" placeholder="A Code.gs SECRET kulcsa" /></div>
          <button class="btn-primary rpl" onclick="saveApiToken()">Token mentése és frissítés</button>
          <div class="even-col" style="margin-top:4px;"><button class="btn-secondary rpl" onclick="exportCsv()">📥 CSV</button><button class="btn-secondary rpl" onclick="exportJsonBackup()">📦 JSON mentés</button></div><button class="btn-secondary rpl" onclick="clearCache()">🧹 Helyi cache törlése</button>`;
      }
      if (shouldAnim) {
        root.innerHTML = `<div class="sheet-backdrop anim" onclick="if(event.target===this)closeSheet();"><div class="sheet anim"><div class="sheet-handle"></div><div id="sheetBody">${inner}</div></div></div>`;
      } else {
        const body = document.getElementById("sheetBody");
        if (body) body.innerHTML = inner;
        else root.innerHTML = `<div class="sheet-backdrop" onclick="if(event.target===this)closeSheet();"><div class="sheet"><div class="sheet-handle"></div><div id="sheetBody">${inner}</div></div></div>`;
      }
    }

    // --- SUBMIT HANDLERS ---
    async function submitUjTetel(btnEl) {
      syncAddForm();
      const megnev = state.ujMegnev.trim();
      if (["vivien", "szeretlek", "titok", "❤️"].includes(megnev.toLowerCase())) {
        state.activeSheet = null; state.titkosMod = true; playSound("success"); burstParticles(btnEl); render(); return;
      }
      const rawAmt = parsePositiveAmount(state.ujOsszeg), datum = state.ujDatum || todayStr(), isBev = state.ujTipus === "bevetel";
      const isEur = state.ujCurrency === "EUR";
      const osszeg = rawAmt !== null ? (isEur ? Math.round(rawAmt * state.eurRate) : rawAmt) : null;
      let ki = state.ujKi, kat = isBev ? `Bevétel: ${state.ujBevKat}` : state.ujKiKat;
      let veglegesNev = isEur && megnev ? `${megnev} (${rawAmt} €)` : megnev;
      if (isBev) { ki = state.ujBevKi.trim(); if (!ki) { playSound("error"); showToast("Add meg, kitől származik!"); return; } }
      else if (kat === "Tartozás") {
        const k1 = state.ujKiTart.trim(), k2 = state.ujKinekTart.trim();
        if (!k1 || !k2) { playSound("error"); showToast("Írd be mindkét nevet!"); return; }
        ki = k1; veglegesNev = `${veglegesNev} (${k1} → ${k2})`;
      }
      if (!megnev || osszeg === null) { playSound("error"); showToast("Írj be megnevezést és összeget!"); return; }
      const isDup = state.rows.some(r => r.datum === datum && r.osszeg === osszeg && r.megnev.split("|")[0].trim().toLowerCase() === veglegesNev.toLowerCase());
      if (isDup && !confirm("Ez a tétel már szerepel ma ugyanilyen névvel és összeggel. Biztosan felveszed még egyszer?")) return;
      const metaParts = [];
      if (!isBev && kat !== "Tartozás") {
        if (state.ujSplit === "Z" || state.ujSplit === "V") metaParts.push("split:" + state.ujSplit);
        if (state.ujFeel === "worth" || state.ujFeel === "impulse") metaParts.push("feel:" + state.ujFeel);
        if (kat === "Üzemanyag & Autó") {
          const fl = parsePositiveAmount(state.ujFuelL);
          const fk = parsePositiveAmount(state.ujFuelKm);
          if (fl) metaParts.push("l:" + fl);
          if (fk) metaParts.push("km:" + fk);
        }
      }
      const finalName = metaParts.length ? `${veglegesNev} | ${metaParts.join(" | ")}` : veglegesNev;
      const ok = await appendRow([datum, ki, kat, finalName, osszeg], `Mentve: ${fmtNum(osszeg)} Ft ✨`, () => {
        state.ujMegnev = ""; state.ujOsszeg = ""; state.ujCurrency = "HUF"; state.ujKiTart = ""; state.ujKinekTart = "";
        state.ujFuelL = ""; state.ujFuelKm = ""; state.ujFeel = ""; state.ujSplit = "50";
        if (!state.keepOpen) { state.ujDatum = ""; state.activeSheet = null; }
      }, btnEl);
      if (ok && state.keepOpen && state.activeSheet === "add") {
        renderSheet(false);
      } else if (ok && isBev && osszeg >= 50000) {
        const goals = getGoals();
        if (goals.length) {
          const suggest = Math.round(osszeg * 0.2);
          setTimeout(() => {
            showToast(`Félretegyünk ${fmtCompact(suggest)} Ft-ot (${goals[0].name})?`, "20% célba", () => {
              state.activeGoalName = goals[0].name;
              openSheet("goalAdd", goals[0].name);
              const inp = document.getElementById("goalAddOsszeg");
              if (inp) inp.value = String(suggest);
            });
          }, 900);
        }
      }
    }
    async function submitEditTx(btnEl) {
      if (!state.editTx) return;
      const d = document.getElementById("editDatum").value || todayStr(), k = document.getElementById("editKi").value.trim();
      const kat = document.getElementById("editKat").value.trim(), m = document.getElementById("editMegnev").value.trim();
      const raw = Number(document.getElementById("editOsszeg").value);
      const o = kat === "Egyenleg: Korrekció" ? (Number.isFinite(raw) ? raw : null) : parsePositiveAmount(document.getElementById("editOsszeg").value);
      if (!m || !k || !kat || o === null) { playSound("error"); showToast("Érvényes adatokat adj meg!"); return; }
      await replaceRow(state.editTx.sheetRow, [d, k, kat, m, o], "Frissítve ✨", btnEl);
    }
    async function saveBalanceSync(aktBal, btnEl) {
      const raw = document.getElementById("inpValosEgyenleg").value.trim(), valos = Number(raw);
      if (raw === "" || !Number.isFinite(valos)) { playSound("error"); showToast("Érvényes számot adj meg!"); return; }
      const diff = valos - aktBal;
      if (diff === 0) { showToast("Az egyenleg már pontos!"); closeSheet(); return; }
      await appendRow([todayStr(), "Zsolt", "Egyenleg: Korrekció", `Egyenleg pontosítás (${fmtNum(aktBal)} → ${fmtNum(valos)} Ft)`, diff], `Beállítva: ${fmtNum(valos)} Ft ⚖️`, () => { state.activeSheet = null; }, btnEl);
    }
    async function settleDebt(sheetRow, btnEl) {
      const tx = state.rows.find(r => r.sheetRow === sheetRow); if (!tx) return;
      await replaceRow(sheetRow, [todayStr(), tx.ki, "Tartozás: Rendezve", tx.megnev, tx.osszeg], "Tartozás rendezve 🎉", btnEl);
    }
    async function submitAlbBefiz(btnEl) {
      const o = parsePositiveAmount(document.getElementById("albOsszeg").value), d = document.getElementById("albDatum").value || todayStr();
      const m = document.getElementById("albMegj").value.trim(), kb = document.getElementById("albKasszabol").checked;
      if (o === null) { playSound("error"); showToast("Adj meg érvényes összeget!"); return; }
      await appendRow([d, state.albKi, kb ? "Lakhatás & Rezsi" : "Albérlet: Csak napló", `Albérlet: Lakhatás${m ? ` (${m})` : ""}`, o], "Lakhatás mentve 🏠", () => {
        state.albMegj = ""; state.albOsszeg = null; state.albDatum = ""; state.albKasszabol = true;
      }, btnEl);
    }
    async function submitOra(btnEl) {
      const t = document.getElementById("oraTipus").value, a = parsePositiveAmount(document.getElementById("oraAllas").value);
      const d = document.getElementById("oraDatum").value || todayStr(), m = document.getElementById("oraMegj").value.trim();
      if (a === null) { playSound("error"); showToast("Adj meg érvényes óraállást!"); return; }
      await appendRow([d, "Zsolt", "Albérlet: Óraállás", `${t}${m ? " | " + m : ""}`, a], "Óraállás mentve ⚡", null, btnEl);
    }
    async function submitAlbAdatok(btnEl) {
      const bR = Number(document.getElementById("setBerleti").value), kR = Number(document.getElementById("setKaucio").value), nR = Number(document.getElementById("setNap").value);
      const b = Number.isFinite(bR) && bR >= 0 ? bR : 0, k = Number.isFinite(kR) && kR >= 0 ? kR : 0, n = Number.isFinite(nR) && nR >= 1 && nR <= 31 ? Math.round(nR) : 10;
      await appendRow([todayStr(), "Zsolt", "Albérlet: Beállítás", `Albérlet adatok | kaucio:${k} | nap:${n} | foberlo:${document.getElementById("setFob").value.trim()} | megj:${document.getElementById("setMegj").value.trim()}`, b], "Lakás adatok mentve 🏡", null, btnEl);
    }
    async function submitHitelTorlesztes(btnEl) {
      const n = document.getElementById("hitelValaszt").value, o = parsePositiveAmount(document.getElementById("hitelOsszeg").value), d = document.getElementById("hitelDatum").value || todayStr();
      if (o === null) { playSound("error"); showToast("Adj meg érvényes összeget!"); return; }
      await appendRow([d, "Zsolt", "Hitel: Törlesztés", `${n} – törlesztés`, o], "Törlesztés rögzítve 🏦", null, btnEl);
    }
    async function submitUjHitel(btnEl) {
      const n = document.getElementById("ujHitelNev").value.trim(), o = parsePositiveAmount(document.getElementById("ujHitelOsszeg").value);
      const h = parsePositiveAmount(document.getElementById("ujHitelHavi").value) || 0, k = document.getElementById("ujHitelKezdet").value || todayStr(), v = document.getElementById("ujHitelVege").value || "";
      if (!n || o === null) { playSound("error"); showToast("Add meg a nevet és az összeget!"); return; }
      await appendRow([k, "Zsolt", "Hitel: Keret", `${n} | havi:${h} | kezdet:${k}${v ? " | vege:" + v : ""}`, o], `Hitel mentve: ${n} 🏦`, () => { state.activeSheet = null; }, btnEl);
    }
    async function submitWarranty(btnEl) {
      const n = document.getElementById("garNev").value.trim();
      const ar = parsePositiveAmount(document.getElementById("garAr").value) || 0;
      const exp = document.getElementById("garExp").value;
      if (!n || !exp) { playSound("error"); showToast("Add meg a termék nevét és a lejáratot!"); return; }
      await appendRow([todayStr(), state.owner, "Garancia", `${n} | lejar:${exp}`, ar], `Garancia mentve: ${n} 🛡️`, null, btnEl);
    }
    async function submitEvent(btnEl) {
      const n = document.getElementById("evNev").value.trim();
      const d = document.getElementById("evDate").value;
      if (!n || !d) { playSound("error"); showToast("Add meg a nevet és a dátumot!"); return; }
      await appendRow([d, state.owner, "Dátum: Esemény", n, 0], `Dátum mentve: ${n} 🎉`, null, btnEl);
    }
    async function closeCurrentMonth(ym, btnEl) {
      const ms = getMonthStats(ym);
      const diff = ms.zsoltKi - ms.vivienKi;
      const half = Math.round(Math.abs(diff) / 2);
      const settle = half >= 100 ? `${diff > 0 ? "V→Z" : "Z→V"}:${half}` : "OK";
      const meta = `${ym} | Z:${Math.round(ms.zsoltKi)} | V:${Math.round(ms.vivienKi)} | ${settle}`;
      await appendRow([todayStr(), state.owner, "Havi zárás", meta, Math.round(ms.netto)], `Hónap lezárva: ${ym} 🔒`, null, btnEl);
    }
    async function submitBudget(btnEl) {
      const k = document.getElementById("bgtKat").value, o = parsePositiveAmount(document.getElementById("bgtOsszeg").value);
      if (o === null) { playSound("error"); showToast("Adj meg érvényes összeget!"); return; }
      await appendRow([todayStr(), "Zsolt", "Költségkeret", k, o], `Keret mentve: ${k} 🎯`, () => { state.activeSheet = null; }, btnEl);
    }
    async function submitNewGoal(btnEl) {
      const n = document.getElementById("goalNev").value.trim(), o = parsePositiveAmount(document.getElementById("goalCel").value), d = document.getElementById("goalDatum").value;
      if (!n || o === null) { playSound("error"); showToast("Add meg a nevet és a célösszeget!"); return; }
      await appendRow([todayStr(), "Zsolt", "Cél: Keret", `${n}${d ? " | vege:" + d : ""}`, o], `Cél létrehozva: ${n} 🎯`, () => { state.activeSheet = null; }, btnEl);
    }
    async function submitGoalAdd(btnEl) {
      const o = parsePositiveAmount(document.getElementById("goalAddOsszeg").value), m = document.getElementById("goalAddMegj").value.trim();
      if (!state.activeGoalName || o === null) { playSound("error"); showToast("Adj meg érvényes összeget!"); return; }
      await appendRow([todayStr(), "Zsolt", "Cél: Befizetés", `${state.activeGoalName}${m ? " | " + m : ""}`, o], `Félretéve: ${fmtNum(o)} Ft 🎯`, () => { state.activeSheet = null; }, btnEl);
    }
    async function submitNewFix(btnEl) {
      const n = document.getElementById("fixNev").value.trim(), o = parsePositiveAmount(document.getElementById("fixOsszeg").value);
      const napR = Number(document.getElementById("fixNap").value), nap = Number.isFinite(napR) && napR >= 1 && napR <= 31 ? Math.round(napR) : 1;
      const kat = document.getElementById("fixKat").value, ki = document.getElementById("fixKi").value;
      if (!n || o === null) { playSound("error"); showToast("Add meg a nevet és az összeget!"); return; }
      await appendRow([todayStr(), ki, "Fix: Tétel", `${n} | kat:${kat} | nap:${nap} | ki:${ki}`, o], `Fix tétel mentve: ${n} 🔁`, () => { state.activeSheet = null; }, btnEl);
    }
    async function logRecurring(sheetRow, btnEl) {
      const f = getRecurring().find(x => x.sheetRow === sheetRow); if (!f) return;
      await appendRow([todayStr(), f.ki, f.kat, f.name, f.osszeg], `Rögzítve: ${f.name} (${fmtNum(f.osszeg)} Ft) ✓`, null, btnEl);
    }
    async function addShopItem(btnEl = null) {
      const inp = document.getElementById("inpShopItem");
      const val = inp ? inp.value.trim() : "";
      if (!val) { playSound("error"); showToast("Írj be egy terméket!"); return; }
      await appendRow([todayStr(), "Zsolt", "Lista: Elem", val, 0], `Hozzáadva: ${val} 🛒`, () => { if (inp) inp.value = ""; }, btnEl);
    }
    async function buyShopItem(sheetRow, name) {
      await deleteRow(sheetRow);
      state.ujTipus = "kiadas";
      state.ujKiKat = "Élelmiszer & Háztartás";
      state.ujMegnev = name;
      state.ujOsszeg = "";
      openSheet("add");
    }
    async function saveApiToken() {
      const inp = document.getElementById("inpApiToken");
      const val = inp ? inp.value.trim() : "";
      if (state.activeSheet === "tokenPrompt" && !val) {
        playSound("error");
        showToast("Add meg a tokent a csatlakozáshoz!");
        return;
      }
      state.apiToken = val;
      try { if (val) localStorage.setItem(TOKEN_KEY, val); else localStorage.removeItem(TOKEN_KEY); } catch (e) {}
      if (!val) {
        state.activeSheet = null;
        showToast("Token törölve");
        await loadData();
        return;
      }
      showToast("Ellenőrzés...");
      const ok = await loadData();
      if (ok) {
        state.activeSheet = null;
        sheetMountedFor = null;
        renderSheet();
        playSound("success");
        showToast("Token rendben, csatlakozva 🔐");
      }
    }
    function exportCsv() {
      playSound("tap");
      const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const csv = "\uFEFF" + [["Dátum","Ki","Kategória","Megnevezés","Összeg"].map(esc).join(";"), ...state.rows.map(r => [r.datum,r.ki,r.kat,r.megnev,r.osszeg].map(esc).join(";"))].join("\r\n");
      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
      const a = document.createElement("a"); a.href = url; a.download = `kozos-penzugyek-${todayStr()}.csv`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
      showToast("CSV exportálva 📥");
    }

    // --- INIT ---
    applyTheme();
    initSnow();
    if (loadCache()) render();
    if (!state.apiToken) {
      state.activeSheet = "tokenPrompt";
      render();
    } else {
      loadData();
    }
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").then((reg) => {
          reg.addEventListener("updatefound", () => {
            const nw = reg.installing;
            if (!nw) return;
            nw.addEventListener("statechange", () => {
              if (nw.state === "installed" && navigator.serviceWorker.controller) {
                showToast("Új verzió elérhető ✨", "Frissítés", () => {
                  if (reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
                  window.location.reload();
                });
              }
            });
          });
        }).catch(() => {});
      });
    }
