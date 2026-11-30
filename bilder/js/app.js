/* Picture Steps – engelska genom bilder (bygger på School Talk) */
(function () {
  "use strict";

  /* ---------- Hjälpfunktioner ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const app = $("#app");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const store = {
    get(k, d) { try { const v = localStorage.getItem("picsteps." + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("picsteps." + k, JSON.stringify(v)); } catch (e) { /* ignorera */ } }
  };
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" fill="currentColor"/></svg>';
  const ICON_STOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>';

  /* ---------- Tal (Web Speech API) ---------- */
  const synth = window.speechSynthesis;
  const Speech = {
    voices: [],
    voice: null,
    supported: !!(synth && window.SpeechSynthesisUtterance),
    token: 0,
    loadVoices() {
      if (!this.supported) return;
      const all = synth.getVoices();
      const gb = all.filter((v) => /^en[-_]GB/i.test(v.lang));
      const en = all.filter((v) => /^en/i.test(v.lang));
      this.voices = gb.length ? gb : en;
      this.hasGB = gb.length > 0;
      const saved = store.get("voice", null);
      const pref = ["Daniel (Enhanced)", "Daniel (Förbättrad)", "Kate (Enhanced)", "Kate (Förbättrad)", "Serena (Enhanced)", "Serena (Förbättrad)", "Google UK English Female", "Google UK English Male", "Sonia", "Libby", "Ryan", "Daniel", "Kate", "Serena", "Arthur", "Martha", "Hazel", "George", "Susan"];
      let pick = this.voices.find((v) => v.name === saved);
      if (!pick) { for (const p of pref) { pick = this.voices.find((v) => v.name.includes(p)); if (pick) break; } }
      this.voice = pick || this.voices[0] || null;
      renderVoicePanel();
    },
    rate(slow) { return slow ? 0.62 : 0.92; },
    cancel() { this.token++; if (this.supported && (synth.speaking || synth.pending)) synth.cancel(); },
    /* Läser upp en text. Returnerar ett Promise som löses när uppläsningen är klar.
       iOS/Safari: speak() måste anropas direkt i klicket (ingen setTimeout före), annars
       blockeras ljudet. Om iOS ändå tappar repliken (vanligt direkt efter cancel() eller när
       sidan legat i bakgrunden) görs ett nytt försök, sista gången utan vald röst. */
    say(text, opts = {}) {
      const slow = opts.slow !== undefined ? opts.slow : Settings.slow;
      if (!opts.keep) this.cancel();
      playbackMode();
      const my = this.token;
      return new Promise((resolve) => {
        if (!this.supported) { setTimeout(resolve, 600); return; }
        let done = false, started = false;
        const finish = () => { if (!done) { done = true; resolve(my === Speech.token); } };
        const speak = (attempt) => {
          const u = new SpeechSynthesisUtterance(text);
          const useVoice = this.voice && attempt < 2;
          u.lang = (this.voice && this.voice.lang) || "en-GB";
          if (useVoice) u.voice = this.voice;
          u.rate = this.rate(slow);
          u.pitch = 1;
          u.onstart = () => { started = true; };
          u.onend = () => { if (Speech.current === u) finish(); };
          u.onerror = (e) => {
            if (Speech.current !== u || done) return;
            if (e && (e.error === "interrupted" || e.error === "canceled")) { finish(); return; }
            if (!started && attempt < 2 && my === Speech.token) { speak(attempt + 1); return; }
            finish();
          };
          Speech.current = u; // håll kvar en referens, annars kan Safari slänga repliken och onend uteblir
          try { if (synth.paused) synth.resume(); synth.speak(u); } catch (e) { finish(); return; }
          // Kom aldrig igång? Försök igen (iOS tappar ibland repliken utan felmeddelande)
          setTimeout(() => {
            if (done || started || synth.speaking || Speech.current !== u || my !== Speech.token) return;
            if (attempt < 2) { synth.cancel(); speak(attempt + 1); } else finish();
          }, 1500);
        };
        // Säkerhetsnät om onend aldrig kommer
        const words = text.split(/\s+/).length;
        setTimeout(finish, (words * (slow ? 900 : 600)) + 7500);
        speak(0);
      });
    },
    async sequence(items, onItem, opts = {}) {
      this.cancel();
      const my = this.token;
      for (let i = 0; i < items.length; i++) {
        if (my !== this.token) return false;
        onItem && onItem(i);
        await this.say(items[i], { keep: true, slow: opts.slow });
        if (my !== this.token) return false;
        await wait(opts.gap || 450);
      }
      return my === this.token;
    }
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* iOS: i ljudlöst läge stängs uppläsningen av, eftersom sidans ljud räknas som "ringljud".
     Genom att sätta ljudläget till uppspelning (och spela ett kort tyst ljud i samma tryck)
     behandlar iOS sidan som en mediaspelare, som hörs även när telefonen står på ljudlöst. */
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const silentUrl = (() => {
    try {
      const rate = 8000, n = rate / 2, buf = new ArrayBuffer(44 + n), d = new DataView(buf);
      const w = (o, str) => { for (let i = 0; i < str.length; i++) d.setUint8(o + i, str.charCodeAt(i)); };
      w(0, "RIFF"); d.setUint32(4, 36 + n, true); w(8, "WAVE"); w(12, "fmt "); d.setUint32(16, 16, true);
      d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, rate, true); d.setUint32(28, rate, true);
      d.setUint16(32, 1, true); d.setUint16(34, 8, true); w(36, "data"); d.setUint32(40, n, true);
      for (let i = 0; i < n; i++) d.setUint8(44 + i, 128); // 8-bitars tystnad
      return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
    } catch (e) { return null; }
  })();
  let silentEl = null;
  const playbackMode = () => {
    try { if (navigator.audioSession && navigator.audioSession.type !== "playback") navigator.audioSession.type = "playback"; } catch (e) { /* ignorera */ }
    if (!isIOS || !silentUrl) return;
    try {
      if (!silentEl) { silentEl = new Audio(silentUrl); silentEl.setAttribute("playsinline", ""); silentEl.preload = "auto"; }
      silentEl.currentTime = 0;
      const p = silentEl.play();
      if (p && p.catch) p.catch(() => { /* utanför ett tryck: ignorera */ });
    } catch (e) { /* ignorera */ }
  };
  if (isIOS) {
    const tip = document.getElementById("ios-tip");
    if (tip && !store.get("iosTipOk", false)) {
      tip.hidden = false;
      document.getElementById("ios-tip-ok").addEventListener("click", () => { tip.hidden = true; store.set("iosTipOk", true); });
    }
  }

  // iOS: när sidan kommer tillbaka från bakgrunden (eller hemskärmen) kan talkön hänga sig.
  if (Speech.supported) {
    const reset = () => { if (document.visibilityState === "visible" && !synth.speaking) { try { synth.cancel(); } catch (e) { /* ignorera */ } } };
    document.addEventListener("visibilitychange", reset);
    window.addEventListener("pageshow", reset);
  }


  /* ---------- Inställningar ---------- */
  const Settings = {
    slow: store.get("slow", false),
    auto: store.get("auto", true),     // läs upp meningen när en ny bild visas
    text: store.get("text", true),     // visa meningen direkt (av = gissa först)
    tags: store.get("tags", true),     // visa later / now / before på bilderna
    sv: store.get("sv", true)          // svenska i ordlistorna
  };
  const bindSwitch = (id, key, after) => {
    const el = $(id);
    el.checked = Settings[key];
    el.addEventListener("change", () => { Settings[key] = el.checked; store.set(key, el.checked); after && after(); });
  };
  const quickSlow = $("#quick-slow");
  const syncSlow = () => { $("#opt-slow").checked = Settings.slow; quickSlow.setAttribute("aria-pressed", String(Settings.slow)); };
  const applySv = () => document.body.classList.toggle("hide-sv", !Settings.sv);
  bindSwitch("#opt-slow", "slow", syncSlow);
  bindSwitch("#opt-auto", "auto");
  bindSwitch("#opt-text", "text", () => route());
  bindSwitch("#opt-tags", "tags", () => document.querySelectorAll(".stage").forEach((s) => s.classList.toggle("hide-tags", !Settings.tags)));
  bindSwitch("#opt-sv", "sv", () => { document.querySelectorAll(".sv.revealed").forEach((el) => el.classList.remove("revealed")); applySv(); });
  syncSlow(); applySv();
  quickSlow.addEventListener("click", () => { Settings.slow = !Settings.slow; store.set("slow", Settings.slow); syncSlow(); });
  document.addEventListener("click", (e) => {
    const sv = e.target.closest(".sv");
    if (sv && document.body.classList.contains("hide-sv")) sv.classList.toggle("revealed");
  });

  /* Inställningsarket */
  const settingsBtn = $("#settings-btn"), sheet = $("#settings"), backdrop = $("#settings-backdrop");
  const openSettings = (open) => {
    sheet.hidden = !open; backdrop.hidden = !open;
    settingsBtn.setAttribute("aria-expanded", String(open));
    if (open) $("#settings-close").focus(); else settingsBtn.focus({ preventScroll: true });
  };
  settingsBtn.addEventListener("click", () => openSettings(sheet.hidden));
  $("#settings-close").addEventListener("click", () => openSettings(false));
  backdrop.addEventListener("click", () => openSettings(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) openSettings(false); });
  document.addEventListener("click", (e) => { if (e.target.closest("[data-open-settings]")) openSettings(true); });

  const voiceSelect = $("#voice-select"), voiceNote = $("#voice-note");
  voiceSelect.addEventListener("change", () => {
    Speech.voice = Speech.voices.find((v) => v.name === voiceSelect.value) || Speech.voice;
    store.set("voice", Speech.voice && Speech.voice.name);
  });
  $("#voice-test").addEventListener("click", () => Speech.say("Hello! This is a book. That is a bag."));
  function renderVoicePanel() {
    if (!Speech.supported) {
      voiceSelect.innerHTML = "<option>Ingen röst</option>";
      voiceNote.textContent = "Den här webbläsaren kan inte läsa upp text. Prova Chrome, Edge eller Safari.";
      return;
    }
    voiceSelect.innerHTML = Speech.voices.map((v) => `<option value="${esc(v.name)}"${Speech.voice && v.name === Speech.voice.name ? " selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("") || "<option>Inga engelska röster hittades</option>";
    voiceNote.textContent = isIOS
      ? "iPhone/iPad: de bästa brittiska rösterna är Daniel, Kate eller Serena i förbättrad kvalitet. Hämta dem under Inställningar → Hjälpmedel → Uppläst innehåll → Röster → Engelska. Ladda sedan om sidan. Kontrollera också att telefonen inte står på ljudlöst om du inte hör något."
      : Speech.hasGB
      ? "Rösterna kommer från din webbläsare och dator, så utbudet varierar mellan enheter."
      : "Ingen brittisk röst hittades, så en annan engelsk röst används. På Chromebook: kontrollera att datorn är ansluten till internet (Googles brittiska röster hämtas därifrån), eller lägg till Engelska (Storbritannien) under Inställningar → Tillgänglighet → Text-till-tal.";
  }
  if (Speech.supported) {
    Speech.loadVoices();
    if (typeof synth.onvoiceschanged !== "undefined") synth.onvoiceschanged = () => Speech.loadVoices();
    setTimeout(() => Speech.loadVoices(), 800);
  } else {
    renderVoicePanel();
  }

  /* ---------- Byggstenar ---------- */
  const playBtns = (text) =>
    `<button class="icon-btn" type="button" data-say="${esc(text)}" title="Lyssna" aria-label="Lyssna">${ICON_PLAY}</button>` +
    `<button class="icon-btn slow" type="button" data-say="${esc(text)}" data-slow="1" title="Lyssna långsamt" aria-label="Lyssna långsamt">🐢</button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]");
    if (!b) return;
    Speech.say(b.dataset.say, b.dataset.slow ? { slow: true } : {});
  });
  const svSpan = (text) => `<span class="sv" lang="sv">${esc(text)}</span>`;
  const enSpan = (text) => `<span class="en" lang="en">${esc(text)}</span>`;
  const back = (href, label) => `<a class="back" href="${href}">‹ ${esc(label)}</a>`;

  /* ---------- Bildscener ----------
     Scenraden beskrivs överst i data.js. Ytan är 160 × 100 enheter (16:10), x i procent × 1,6. */
  const X = (x) => +(x * 1.6).toFixed(2);
  const WOOD = "#b98150", WOOD_D = "#7d5232", INK = "#2b211a", HL = "#e0552b";
  function bodySvg(x, y, h, part) {
    const u = h / 100, cx = X(x), top = y - h;
    const c = (p) => (p === part ? HL : INK);
    const sw = 3.2 * u;
    const limb = (x1, y1, x2, y2, p) => `<line x1="${cx + x1 * u}" y1="${top + y1 * u}" x2="${cx + x2 * u}" y2="${top + y2 * u}" stroke="${c(p)}" stroke-width="${sw}" stroke-linecap="round"/>`;
    let s = "";
    s += limb(-13, 30, -24, 55, "arms") + limb(13, 30, 24, 55, "arms");
    s += limb(-7, 58, -9, 93, "legs") + limb(7, 58, 9, 93, "legs");
    s += `<rect x="${cx - 13 * u}" y="${top + 27 * u}" width="${26 * u}" height="${32 * u}" rx="${6 * u}" fill="${part === "body" ? "#f6b49c" : "#cfe1f2"}" stroke="${c("body")}" stroke-width="${sw * .8}"/>`;
    s += limb(0, 20, 0, 27, "neck");
    s += `<circle cx="${cx}" cy="${top + 11 * u}" r="${9.5 * u}" fill="${part === "head" ? "#f6b49c" : "#fff"}" stroke="${c("head")}" stroke-width="${sw * .8}"/>`;
    s += `<circle cx="${cx - 3.2 * u}" cy="${top + 10 * u}" r="${1.1 * u}" fill="${INK}"/><circle cx="${cx + 3.2 * u}" cy="${top + 10 * u}" r="${1.1 * u}" fill="${INK}"/><path d="M${cx - 3.5 * u} ${top + 14.5 * u}q${3.5 * u} ${2.6 * u} ${7 * u} 0" fill="none" stroke="${INK}" stroke-width="${.9 * u}" stroke-linecap="round"/>`;
    [-1, 1].forEach((d) => { s += `<circle cx="${cx + d * 25 * u}" cy="${top + 58 * u}" r="${3.6 * u}" fill="${part === "hands" ? HL : "#fff"}" stroke="${c("hands")}" stroke-width="${sw * .6}"/>`; });
    [-1, 1].forEach((d) => { s += `<ellipse cx="${cx + d * 12 * u}" cy="${top + 96 * u}" rx="${5.5 * u}" ry="${2.6 * u}" fill="${part === "feet" ? HL : INK}"/>`; });
    return s;
  }
  function arrowSvg(x1, y1, x2, y2, dashed) {
    const ax = X(x1), bx = X(x2);
    const mx = (ax + bx) / 2, my = (y1 + y2) / 2, dx = bx - ax, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const bend = Math.min(14, len * .22);
    const cx = mx + (dy / len) * bend * (dx >= 0 ? -1 : 1), cy = my - Math.abs(dx / len) * bend;
    const ang = Math.atan2(y2 - cy, bx - cx), hs = 3.6;
    const p1 = [bx - hs * Math.cos(ang - .45), y2 - hs * Math.sin(ang - .45)], p2 = [bx - hs * Math.cos(ang + .45), y2 - hs * Math.sin(ang + .45)];
    return `<path class="arrow${dashed ? " d" : ""}" d="M${ax} ${y1} Q${cx.toFixed(2)} ${cy.toFixed(2)} ${bx} ${y2}"/><path class="arrow-head" d="M${bx} ${y2}L${p1[0].toFixed(2)} ${p1[1].toFixed(2)}L${p2[0].toFixed(2)} ${p2[1].toFixed(2)}Z"/>`;
  }
  /* ---------- Figurer (egna platta illustrationer) ----------
     Emoji-personer i scenraderna ritas om som figurer. Ansikts-emoji (👧 👦 👨 …) blir en halvbild
     med huvudet där emojin satt, helkropps-emoji (🧍‍♀️ …) blir en hel figur.
     Extra flaggor: R:x,y eller L:x,y = handen till en punkt, P:x,y = peka mot en punkt. */
  const SKIN = { a: "#f7d9c2", b: "#efc4a0", c: "#d9a273", d: "#b97b4c", e: "#8d5a38", f: "#64402a" };
  const CREAM = "#efe3cb", DENIM = "#6ea3d6", NAVY = "#2d4b82";
  /* De tio eleverna (samma barn som på bilden överst på startsidan). */
  const PEOPLE = {
    leo:    { skin: SKIN.a, hair: "#8a4b2c", style: "curlytop", top: "#5d6b3b", bottom: DENIM, shoes: "#ffffff", hood: true, phones: true, cargo: true, pack: NAVY },
    amira:  { skin: SKIN.c, hair: "#e6d6b8", style: "hijab", top: CREAM, bottom: "#7a4a33", shoes: "#e0645a", skirt: "long", pack: "#e88a95" },
    yuki:   { skin: SKIN.b, hair: "#1b1716", style: "bob", top: NAVY, bottom: "#ece0c2", shoes: "#5a8fd0", wide: true, rings: true, pack: "#f0b53a" },
    sam:    { skin: SKIN.e, hair: "#1b1716", style: "afro", top: CREAM, bottom: "#6d7642", shoes: "#3b3b3b", sleeve: "short", glasses: true, cargo: true, pack: "#c9443b" },
    ella:   { skin: SKIN.a, hair: "#f1d27e", style: "wavy", top: "#c23b32", bottom: DENIM, shoes: "#ffffff", wide: true, rings: true },
    kenji:  { skin: SKIN.c, hair: "#1b1716", style: "capback", top: NAVY, bottom: "#d2bd93", shoes: "#ffffff", hood: true, cargo: true, pack: "#f0b53a", hat: "#ece1c8" },
    zara:   { skin: SKIN.e, hair: "#1b1716", style: "bun", top: "#f2b33d", bottom: "#5b8fc8", shoes: "#2d3d5c", cargo: true, wide: true, rings: true },
    theo:   { skin: SKIN.a, hair: "#e0602e", style: "curlytop", top: "#2f7a4c", inner: CREAM, plaid: "#1d5234", bottom: DENIM, shoes: "#d9473e", pack: "#3c6fb5" },
    ana:    { skin: SKIN.d, hair: "#4a2b1c", style: "wavy", top: CREAM, bottom: DENIM, shoes: "#f3ead6", cargo: true, wide: true, rings: true, pack: "#6ea3d6" },
    noah:   { skin: SKIN.b, hair: "#1b1716", style: "messy", top: "#d5c29c", inner: "#2b2b2e", bottom: "#38383c", shoes: "#2d4b82", glasses: true, pack: NAVY },
    man:    { skin: SKIN.c, hair: "#4a2c1d", style: "short", top: "#4a6fa5", bottom: "#3b3b3b", shoes: "#2b2b2b", beard: true, adult: true },
    man2:   { skin: SKIN.e, hair: "#1a1a1a", style: "buzz",  top: "#2a9d8f", bottom: "#33415c", shoes: "#2b2b2b", adult: true },
    man3:   { skin: SKIN.a, hair: "#b8532a", style: "short", top: "#e9c46a", bottom: "#4a4e69", shoes: "#2b2b2b", adult: true, glasses: true },
    woman:  { skin: SKIN.b, hair: "#5a3420", style: "long",  top: "#2a9d8f", bottom: "#3d405b", shoes: "#2b2b2b", adult: true },
    woman2: { skin: SKIN.f, hair: "#1d1714", style: "curly", top: "#e76f51", bottom: "#2b2d42", shoes: "#2b2b2b", adult: true },
    woman3: { skin: SKIN.a, hair: "#e2b65a", style: "bob",   top: "#8e7dbe", bottom: "#3d405b", shoes: "#2b2b2b", adult: true },
    teacher:{ skin: SKIN.d, hair: "#2b1d16", style: "bun",   top: "#c0392b", bottom: "#34495e", shoes: "#2b2b2b", adult: true, glasses: true }
  };
  // emoji → [figur, halvbild (b) eller hel (f)]
  const EMOJI_PEOPLE = {
    "👧": ["ella", "b"], "👦": ["sam", "b"], "🧒": ["leo", "b"], "👦🏽": ["kenji", "b"], "🧒🏻": ["yuki", "b"],
    "👨": ["man", "b"], "👨🏽": ["man2", "b"], "👨🏻‍🦰": ["man3", "b"], "👨‍💼": ["man2", "b"],
    "👩": ["woman", "b"], "👩🏾": ["woman2", "b"], "👩🏼‍🦱": ["woman3", "b"], "👩‍💼": ["woman2", "b"],
    "🧑‍🏫": ["teacher", "b"], "🧑‍🎓": ["ana", "b"],
    "🧍‍♀️": ["ella", "f"], "🧍‍♂️": ["sam", "f"], "🧍": ["amira", "f"]
  };
  const ALT = { ella: ["zara", "ana", "amira", "yuki"], sam: ["leo", "kenji", "theo", "noah"], amira: ["kenji", "zara", "leo", "ana", "theo", "yuki", "noah"], leo: ["kenji", "theo", "noah"], ana: ["zara", "yuki", "amira"], yuki: ["amira", "zara", "ana"], man: ["man2", "man3"], woman: ["woman2", "woman3"] };

  const ADULTS = Object.keys(PEOPLE).filter((k) => PEOPLE[k].adult), KIDS = Object.keys(PEOPLE).filter((k) => !PEOPLE[k].adult);
  function figureSvg(name, X0, top, u, opt) {
    const P = PEOPLE[name] || PEOPLE.ella;
    const fl = opt.flip ? -1 : 1;
    const S = P.skin, sx = (v) => +(X0 + v * u * fl).toFixed(2), sy = (v) => +(top + v * u).toFixed(2), su = (v) => +(v * u).toFixed(2);
    const dark = "#2b211a";
    const ol = (w) => ` stroke="${dark}" stroke-width="${su(w || .7)}" stroke-linejoin="round"`;
    const olh = ol(.5); // i huvudgruppen (skalas upp)
    let back = "", body = "", front = "";
    // hår bakom huvudet
    if (P.style === "long") back += `<path d="M${sx(-7.6)} ${sy(5)} Q${sx(-9)} ${sy(20)} ${sx(-7)} ${sy(25)} L${sx(7)} ${sy(25)} Q${sx(9)} ${sy(20)} ${sx(7.6)} ${sy(5)} Z" fill="${P.hair}"${olh}/>`;
    if (P.style === "wavy") back += `<path d="M${sx(-7)} ${sy(3)} Q${sx(-10.4)} ${sy(8)} ${sx(-8.6)} ${sy(12)} Q${sx(-11)} ${sy(16)} ${sx(-8.8)} ${sy(20)} Q${sx(-10.6)} ${sy(24)} ${sx(-7)} ${sy(26)} Q${sx(-4)} ${sy(24.6)} ${sx(-3)} ${sy(22)} L${sx(3)} ${sy(22)} Q${sx(4)} ${sy(24.6)} ${sx(7)} ${sy(26)} Q${sx(10.6)} ${sy(24)} ${sx(8.8)} ${sy(20)} Q${sx(11)} ${sy(16)} ${sx(8.6)} ${sy(12)} Q${sx(10.4)} ${sy(8)} ${sx(7)} ${sy(3)} Z" fill="${P.hair}"${olh}/>`;
    if (P.style === "curly") [[-7, 10], [7, 10], [-7.6, 15], [7.6, 15], [-6.4, 19], [6.4, 19]].forEach(([a, b]) => { back += `<circle cx="${sx(a)}" cy="${sy(b)}" r="${su(3)}" fill="${P.hair}"${olh}/>`; });
    if (P.style === "hijab") back += `<path d="M${sx(-8.2)} ${sy(8)} Q${sx(-8.6)} ${sy(-2.6)} ${sx(0)} ${sy(-2.4)} Q${sx(8.6)} ${sy(-2.6)} ${sx(8.2)} ${sy(8)} L${sx(9.5)} ${sy(23)} L${sx(-9.5)} ${sy(23)} Z" fill="${P.hair}"${olh}/>`;
    if (P.style === "bun") back += `<circle cx="${sx(0)}" cy="${sy(-2.8)}" r="${su(3.2)}" fill="${P.hair}"${olh}/>`;
    // ryggsäck som sticker fram bakom kroppen
    if (P.pack) body += `<path d="M${sx(-9)} ${sy(22)} Q${sx(-15.4)} ${sy(23)} ${sx(-15)} ${sy(32)} L${sx(-14.4)} ${sy(44)} Q${sx(-14)} ${sy(47)} ${sx(-9.6)} ${sy(46.6)} Z" fill="${P.pack}"${ol()}/>`;
    // ben och skor
    const legTop = 49, legBot = 93.6, wb = P.wide ? 10 : 8.8;
    if (P.skirt === "long") {
      body += `<line x1="${sx(-3.4)}" y1="${sy(80)}" x2="${sx(-3.6)}" y2="${sy(legBot)}" stroke="${S}" stroke-width="${su(4.2)}" stroke-linecap="round"/><line x1="${sx(3.4)}" y1="${sy(80)}" x2="${sx(3.6)}" y2="${sy(legBot)}" stroke="${S}" stroke-width="${su(4.2)}" stroke-linecap="round"/>`;
      body += `<path d="M${sx(-9.4)} ${sy(legTop - 1)} L${sx(9.4)} ${sy(legTop - 1)} L${sx(12.4)} ${sy(89)} L${sx(-12.4)} ${sy(89)} Z" fill="${P.bottom}"${ol()}/><path d="M${sx(-3)} ${sy(55)} L${sx(-4.4)} ${sy(87)} M${sx(3)} ${sy(55)} L${sx(4.4)} ${sy(87)}" stroke="${dark}" stroke-width="${su(.4)}" opacity=".45"/>`;
    } else if (P.skirt) {
      body += `<line x1="${sx(-3.4)}" y1="${sy(60)}" x2="${sx(-3.6)}" y2="${sy(legBot)}" stroke="${S}" stroke-width="${su(4.4)}" stroke-linecap="round"/><line x1="${sx(3.4)}" y1="${sy(60)}" x2="${sx(3.6)}" y2="${sy(legBot)}" stroke="${S}" stroke-width="${su(4.4)}" stroke-linecap="round"/>`;
      body += `<path d="M${sx(-9)} ${sy(legTop - 1)} L${sx(9)} ${sy(legTop - 1)} L${sx(12)} ${sy(66)} L${sx(-12)} ${sy(66)} Z" fill="${P.bottom}"${ol()}/>`;
    } else {
      body += `<path d="M${sx(-9)} ${sy(legTop - 1)} L${sx(9)} ${sy(legTop - 1)} L${sx(wb)} ${sy(legBot)} L${sx(1)} ${sy(legBot)} L${sx(0)} ${sy(60)} L${sx(-1)} ${sy(legBot)} L${sx(-wb)} ${sy(legBot)} Z" fill="${P.bottom}"${ol()}/>`;
      if (P.cargo) body += [-1, 1].map((s) => `<rect x="${Math.min(sx(s * 5.4), sx(s * 9.4))}" y="${sy(68)}" width="${su(4)}" height="${su(8)}" rx="${su(.6)}" fill="${P.bottom}"${ol(.5)}/><line x1="${sx(s * 5.4)}" y1="${sy(70)}" x2="${sx(s * 9.4)}" y2="${sy(70)}" stroke="${dark}" stroke-width="${su(.5)}"/>`).join("");
    }
    body += [-1, 1].map((s) => `<path d="M${sx(s * 5 - 4.8)} ${sy(97.4)} Q${sx(s * 5 - 4.6)} ${sy(93.4)} ${sx(s * 5)} ${sy(93.6)} Q${sx(s * 5 + 4.6)} ${sy(93.4)} ${sx(s * 5 + 4.8)} ${sy(97.4)} Z" fill="${P.shoes}"${ol(.55)}/><line x1="${sx(s * 5 - 4.6)}" y1="${sy(96.6)}" x2="${sx(s * 5 + 4.6)}" y2="${sy(96.6)}" stroke="${P.shoes === "#ffffff" ? "#cfc6b8" : "#ffffff"}" stroke-width="${su(.9)}"/>`).join("");
    // armar (ärmen följer armen, handen syns)
    const sleeveC = P.top;
    const arm = (side, target, point) => {
      const shx = side * 9.4, shy = 21.5;
      let hx = side * 12.6, hy = 47, ex = side * 13, ey = 34;
      if (target) {
        let tx = ((target[0] * 1.6) - X0) / u * fl, ty = (target[1] - top) / u;
        const dx = tx - shx, dy = ty - shy, d = Math.hypot(dx, dy) || 1, L = 29;
        if (d > L) { tx = shx + dx / d * L; ty = shy + dy / d * L; }
        hx = tx; hy = ty;
        const dd = Math.min(d, L);
        const bend = Math.sqrt(Math.max(0, (L / 2) ** 2 - (dd / 2) ** 2));
        ex = (shx + hx) / 2 + (-dy / d) * bend * side * (dy < 0 ? -1 : 1) * .6; ey = (shy + hy) / 2 + Math.abs(dx / d) * bend * .6;
      }
      const pts = (a, b) => `${sx(a)},${sy(b)}`;
      const wx = ex + (hx - ex) * .8, wy = ey + (hy - ey) * .8;
      let s = `<polyline points="${pts(shx, shy)} ${pts(ex, ey)} ${pts(hx, hy)}" fill="none" stroke="${dark}" stroke-width="${su(5.6)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += `<polyline points="${pts(shx, shy)} ${pts(ex, ey)} ${pts(hx, hy)}" fill="none" stroke="${S}" stroke-width="${su(4.2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (P.sleeve === "short") {
        s += `<line x1="${sx(shx)}" y1="${sy(shy)}" x2="${sx(shx + (ex - shx) * .55)}" y2="${sy(shy + (ey - shy) * .55)}" stroke="${dark}" stroke-width="${su(7.2)}" stroke-linecap="round"/><line x1="${sx(shx)}" y1="${sy(shy)}" x2="${sx(shx + (ex - shx) * .55)}" y2="${sy(shy + (ey - shy) * .55)}" stroke="${sleeveC}" stroke-width="${su(5.8)}" stroke-linecap="round"/>`;
      } else {
        s += `<polyline points="${pts(shx, shy)} ${pts(ex, ey)} ${pts(wx, wy)}" fill="none" stroke="${dark}" stroke-width="${su(6.6)}" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${pts(shx, shy)} ${pts(ex, ey)} ${pts(wx, wy)}" fill="none" stroke="${sleeveC}" stroke-width="${su(5.2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
      s += `<circle cx="${sx(hx)}" cy="${sy(hy)}" r="${su(2.7)}" fill="${S}"${ol(.55)}/>`;
      if (point) { const a = Math.atan2(hy - ey, hx - ex); s += `<line x1="${sx(hx)}" y1="${sy(hy)}" x2="${sx(hx + Math.cos(a) * 4.4)}" y2="${sy(hy + Math.sin(a) * 4.4)}" stroke="${dark}" stroke-width="${su(2.9)}" stroke-linecap="round"/><line x1="${sx(hx)}" y1="${sy(hy)}" x2="${sx(hx + Math.cos(a) * 4.4)}" y2="${sy(hy + Math.sin(a) * 4.4)}" stroke="${S}" stroke-width="${su(1.8)}" stroke-linecap="round"/><circle cx="${sx(hx)}" cy="${sy(hy)}" r="${su(2.2)}" fill="${S}"/>`; }
      return s;
    };
    // tröja
    const torsoD = `M${sx(-10.4)} ${sy(23)} Q${sx(-10.4)} ${sy(18.4)} ${sx(-5.6)} ${sy(18)} L${sx(5.6)} ${sy(18)} Q${sx(10.4)} ${sy(18.4)} ${sx(10.4)} ${sy(23)} L${sx(9.4)} ${sy(51)} L${sx(-9.4)} ${sy(51)} Z`;
    let torso = `<path d="${torsoD}" fill="${P.top}"${ol()}/>`;
    if (P.plaid) torso += [26, 32.5, 39, 45.5].map((y) => `<line x1="${sx(-10)}" y1="${sy(y)}" x2="${sx(10)}" y2="${sy(y)}" stroke="${P.plaid}" stroke-width="${su(.9)}"/>`).join("") + [-6.4, -3, 3, 6.4].map((x) => `<line x1="${sx(x)}" y1="${sy(19)}" x2="${sx(x * .95)}" y2="${sy(50.4)}" stroke="${P.plaid}" stroke-width="${su(.9)}"/>`).join("");
    if (P.inner) torso += `<path d="M${sx(-3.4)} ${sy(18.4)} L${sx(3.4)} ${sy(18.4)} L${sx(3.8)} ${sy(50.6)} L${sx(-3.8)} ${sy(50.6)} Z" fill="${P.inner}"${ol(.55)}/>`;
    if (!P.inner && !P.hood && P.style !== "hijab") torso += `<path d="M${sx(-3.6)} ${sy(18.2)} Q${sx(0)} ${sy(21.4)} ${sx(3.6)} ${sy(18.2)}" fill="none" stroke="${dark}" stroke-width="${su(.5)}"/>`;
    if (!P.adult) torso += `<line x1="${sx(-9.3)}" y1="${sy(48.6)}" x2="${sx(9.3)}" y2="${sy(48.6)}" stroke="${dark}" stroke-width="${su(.45)}" opacity=".6"/>`;
    if (P.hood) torso += `<path d="M${sx(-6.4)} ${sy(18.4)} Q${sx(-7)} ${sy(14.6)} ${sx(0)} ${sy(14.8)} Q${sx(7)} ${sy(14.6)} ${sx(6.4)} ${sy(18.4)} Q${sx(0)} ${sy(23.4)} ${sx(-6.4)} ${sy(18.4)} Z" fill="${P.top}"${ol(.6)}/><path d="M${sx(-1.6)} ${sy(21)} L${sx(-1.9)} ${sy(28)} M${sx(1.6)} ${sy(21)} L${sx(1.9)} ${sy(28)}" stroke="#f4efe6" stroke-width="${su(.6)}" stroke-linecap="round"/>`;
    const neck = `<rect x="${Math.min(sx(-2), sx(2))}" y="${sy(13.5)}" width="${su(4)}" height="${su(5.5)}" fill="${S}"/>`;
    let straps = "";
    if (P.pack || opt.bag) { const c = P.pack || "#3b3b5c"; straps = [-1, 1].map((s) => `<path d="M${sx(s * 6.4)} ${sy(18.6)} Q${sx(s * 7.6)} ${sy(27)} ${sx(s * 7.2)} ${sy(36)}" fill="none" stroke="${dark}" stroke-width="${su(2.4)}" stroke-linecap="round"/><path d="M${sx(s * 6.4)} ${sy(18.6)} Q${sx(s * 7.6)} ${sy(27)} ${sx(s * 7.2)} ${sy(36)}" fill="none" stroke="${c}" stroke-width="${su(1.3)}" stroke-linecap="round"/>`).join(""); }
    let phones = "";
    if (P.phones) phones = `<path d="M${sx(-5)} ${sy(17.6)} Q${sx(0)} ${sy(22.6)} ${sx(5)} ${sy(17.6)}" fill="none" stroke="#f4f1ea" stroke-width="${su(1.1)}"/>` + [-1, 1].map((s) => `<ellipse cx="${sx(s * 5.2)}" cy="${sy(17.4)}" rx="${su(2.1)}" ry="${su(2.4)}" fill="#f4f1ea"${ol(.55)}/><ellipse cx="${sx(s * 5.2)}" cy="${sy(17.4)}" rx="${su(.9)}" ry="${su(1.1)}" fill="#bdb6aa"/>`).join("");
    const armL = arm(-1, opt.L || (opt.P && opt.side === -1 ? opt.P : null), opt.side === -1 && !!opt.P);
    const armR = arm(1, opt.R || (opt.P && opt.side !== -1 ? opt.P : null), opt.side !== -1 && !!opt.P);
    body += neck + torso + straps + phones + armL + armR;
    // huvud
    let head = `<circle cx="${sx(-6.3)}" cy="${sy(9)}" r="${su(1.6)}" fill="${S}"${olh}/><circle cx="${sx(6.3)}" cy="${sy(9)}" r="${su(1.6)}" fill="${S}"${olh}/>`;
    head += `<ellipse cx="${sx(0)}" cy="${sy(8)}" rx="${su(6.2)}" ry="${su(7.2)}" fill="${S}"${olh}/>`;
    // ansikte
    head += `<circle cx="${sx(-2.4)}" cy="${sy(8.8)}" r="${su(.85)}" fill="${dark}"/><circle cx="${sx(2.4)}" cy="${sy(8.8)}" r="${su(.85)}" fill="${dark}"/>`;
    head += `<path d="M${sx(-3.4)} ${sy(6.6)} q${su(1) * fl} ${su(-.8)} ${su(2) * fl} 0 M${sx(1.4)} ${sy(6.6)} q${su(1) * fl} ${su(-.8)} ${su(2) * fl} 0" fill="none" stroke="${dark}" stroke-width="${su(.45)}" stroke-linecap="round"/>`;
    head += `<path d="M${sx(-1.9)} ${sy(11.4)} Q${sx(0)} ${sy(13.2)} ${sx(1.9)} ${sy(11.4)}" fill="none" stroke="${dark}" stroke-width="${su(.6)}" stroke-linecap="round"/>`;
    head += `<circle cx="${sx(-3.8)}" cy="${sy(11)}" r="${su(1.1)}" fill="#e8737a" opacity=".3"/><circle cx="${sx(3.8)}" cy="${sy(11)}" r="${su(1.1)}" fill="#e8737a" opacity=".3"/>`;
    if (P.glasses) head += `<circle cx="${sx(-2.4)}" cy="${sy(8.8)}" r="${su(1.9)}" fill="none" stroke="${dark}" stroke-width="${su(.4)}"/><circle cx="${sx(2.4)}" cy="${sy(8.8)}" r="${su(1.9)}" fill="none" stroke="${dark}" stroke-width="${su(.4)}"/><line x1="${sx(-.5)}" y1="${sy(8.8)}" x2="${sx(.5)}" y2="${sy(8.8)}" stroke="${dark}" stroke-width="${su(.4)}"/>`;
    if (P.beard) head += `<path d="M${sx(-5.8)} ${sy(9)} Q${sx(-5.4)} ${sy(15.6)} ${sx(0)} ${sy(15.6)} Q${sx(5.4)} ${sy(15.6)} ${sx(5.8)} ${sy(9)} Q${sx(4)} ${sy(13.4)} ${sx(0)} ${sy(13.6)} Q${sx(-4)} ${sy(13.4)} ${sx(-5.8)} ${sy(9)} Z" fill="${P.hair}"/>`;
    if (P.rings) head += `<circle cx="${sx(-6.4)}" cy="${sy(11.2)}" r="${su(.75)}" fill="none" stroke="#e0a72c" stroke-width="${su(.45)}"/><circle cx="${sx(6.4)}" cy="${sy(11.2)}" r="${su(.75)}" fill="none" stroke="#e0a72c" stroke-width="${su(.45)}"/>`;
    // hår ovanpå
    const cap = (fringe) => `<path d="M${sx(-6.5)} ${sy(9.5)} C${sx(-7.6)} ${sy(-.5)} ${sx(-2)} ${sy(-1.8)} ${sx(0)} ${sy(-1.6)} C${sx(2)} ${sy(-1.8)} ${sx(7.6)} ${sy(-.5)} ${sx(6.5)} ${sy(9.5)} C${sx(5.6)} ${sy(5)} ${sx(3)} ${sy(fringe)} ${sx(0)} ${sy(fringe)} C${sx(-3)} ${sy(fringe)} ${sx(-5.6)} ${sy(5)} ${sx(-6.5)} ${sy(9.5)} Z" fill="${P.hair}"${olh}/>`;
    const bumps = (list, r) => list.map(([a, b]) => `<circle cx="${sx(a)}" cy="${sy(b)}" r="${su(r)}" fill="${P.hair}"${olh}/>`).join("");
    switch (P.style) {
      case "short": case "pony": case "long": case "straight": head += cap(P.style === "short" ? 3.2 : 4); break;
      case "wavy": head += cap(3.6) + `<path d="M${sx(-6.4)} ${sy(5)} Q${sx(-8.4)} ${sy(10)} ${sx(-6.6)} ${sy(14)}" fill="none" stroke="${P.hair}" stroke-width="${su(2.2)}" stroke-linecap="round"/>`; break;
      case "bob": head += `<path d="M${sx(-6.8)} ${sy(13.6)} L${sx(-7)} ${sy(4)} C${sx(-7.2)} ${sy(-1.6)} ${sx(7.2)} ${sy(-1.6)} ${sx(7)} ${sy(4)} L${sx(6.8)} ${sy(13.6)} L${sx(5.2)} ${sy(13.6)} L${sx(5.4)} ${sy(5)} L${sx(-5.4)} ${sy(5)} L${sx(-5.2)} ${sy(13.6)} Z" fill="${P.hair}"${olh}/>`; break;
      case "buzz": head += `<path d="M${sx(-6.2)} ${sy(6.5)} Q${sx(0)} ${sy(-2.6)} ${sx(6.2)} ${sy(6.5)} Q${sx(0)} ${sy(1.6)} ${sx(-6.2)} ${sy(6.5)} Z" fill="${P.hair}"/>`; break;
      case "afro": head += bumps([[-6, 4.4], [-5, 1], [-2.2, -.8], [1.2, -1.2], [4.4, .2], [6.2, 3.4]], 2.4) + `<path d="M${sx(-6.6)} ${sy(7)} C${sx(-7.4)} ${sy(-1)} ${sx(7.4)} ${sy(-1)} ${sx(6.6)} ${sy(7)} C${sx(4.6)} ${sy(3.6)} ${sx(-4.6)} ${sy(3.6)} ${sx(-6.6)} ${sy(7)} Z" fill="${P.hair}"/>`; break;
      case "curlytop": head += bumps([[-5.6, 4.6], [-4.6, 1.2], [-1.8, -.6], [1.4, -.8], [4.4, .8], [5.8, 4]], 2.2) + `<path d="M${sx(-6.2)} ${sy(6.4)} C${sx(-6.8)} ${sy(.2)} ${sx(6.8)} ${sy(.2)} ${sx(6.2)} ${sy(6.4)} C${sx(4)} ${sy(3.6)} ${sx(-4)} ${sy(3.6)} ${sx(-6.2)} ${sy(6.4)} Z" fill="${P.hair}"/>`; break;
      case "curly": head += cap(3.6) + bumps([[-4, 0], [0, -1.6], [4, 0]], 2.6); break;
      case "bun": head += cap(3.4); break;
      case "messy": head += cap(3.4) + `<path d="M${sx(-4.6)} ${sy(1.6)} Q${sx(-8)} ${sy(-.6)} ${sx(-10.6)} ${sy(.4)} Q${sx(-7)} ${sy(-3.2)} ${sx(-2)} ${sy(-2)} Q${sx(1)} ${sy(-4.6)} ${sx(4.6)} ${sy(-2.6)} Q${sx(2.6)} ${sy(-1.6)} ${sx(2.4)} ${sy(.6)} Z" fill="${P.hair}"${olh}/>`; break;
      case "capback": head += cap(3.4); if (!opt.cap) head += `<path d="M${sx(-6.8)} ${sy(4.6)} Q${sx(-7)} ${sy(-2.6)} ${sx(0)} ${sy(-2.6)} Q${sx(7)} ${sy(-2.6)} ${sx(6.8)} ${sy(4.6)} Q${sx(0)} ${sy(2.4)} ${sx(-6.8)} ${sy(4.6)} Z" fill="${P.hat}"${olh}/><path d="M${sx(-4.6)} ${sy(-1.6)} L${sx(-11.6)} ${sy(-5.4)} Q${sx(-12.4)} ${sy(-3.6)} ${sx(-11)} ${sy(-2.4)} L${sx(-5.4)} ${sy(1)} Z" fill="${P.hat}"${olh}/>`; break;
      case "hijab": head += `<path d="M${sx(-6.8)} ${sy(9)} Q${sx(-7)} ${sy(-1.4)} ${sx(0)} ${sy(-1.4)} Q${sx(7)} ${sy(-1.4)} ${sx(6.8)} ${sy(9)} Q${sx(6.4)} ${sy(2.6)} ${sx(0)} ${sy(2.6)} Q${sx(-6.4)} ${sy(2.6)} ${sx(-6.8)} ${sy(9)} Z" fill="${P.hair}"${olh}/><path d="M${sx(-6.6)} ${sy(9)} Q${sx(-6.4)} ${sy(15.6)} ${sx(0)} ${sy(16.4)} Q${sx(6.4)} ${sy(15.6)} ${sx(6.6)} ${sy(9)} L${sx(8)} ${sy(15)} Q${sx(0)} ${sy(21)} ${sx(-8)} ${sy(15)} Z" fill="${P.hair}"${olh}/>`; break;
    }
    if (P.style === "long") head += `<path d="M${sx(-6.6)} ${sy(6)} L${sx(-7.6)} ${sy(20)} L${sx(-5.4)} ${sy(20)} Z M${sx(6.6)} ${sy(6)} L${sx(7.6)} ${sy(20)} L${sx(5.4)} ${sy(20)} Z" fill="${P.hair}"/>`;
    if (P.style === "straight") head += `<path d="M${sx(-6.6)} ${sy(6)} L${sx(-6.8)} ${sy(11)} L${sx(-5.4)} ${sy(8)} Z M${sx(6.6)} ${sy(6)} L${sx(6.8)} ${sy(11)} L${sx(5.4)} ${sy(8)} Z" fill="${P.hair}"/>`;
    if (opt.cap) {
      front += `<g${opt.cap === "g" ? ' opacity=".25"' : ""}><path d="M${sx(-7)} ${sy(5.4)} Q${sx(-7.4)} ${sy(-3.6)} ${sx(0)} ${sy(-3.6)} Q${sx(7.4)} ${sy(-3.6)} ${sx(7)} ${sy(5.4)} Z" fill="#1e88e5"${olh}/><path d="M${sx(4)} ${sy(4.2)} L${sx(13)} ${sy(5.2)} Q${sx(13.4)} ${sy(6.6)} ${sx(11.6)} ${sy(6.8)} L${sx(4)} ${sy(6.4)} Z" fill="#1565c0"${olh}/><circle cx="${sx(0)}" cy="${sy(-3.4)}" r="${su(.9)}" fill="#1565c0"/></g>`;
    }
    const hs = `transform="translate(${X0} ${sy(15)}) scale(1.45) translate(${-X0} ${-sy(15)})"`;
    return `<g${opt.ghost ? ' opacity=".25"' : ""}><g ${hs}>${back}</g>${body}<g ${hs}>${head}${front}</g></g>`;
  }
  /* Ritar en person. b = halvbild placerad som en ansikts-emoji, f = hel figur som står på y. */
  function personHtml(name, mode, x, y, s, flags) {
    const opt = { flip: flags.includes("f"), ghost: flags.includes("g"), bag: flags.includes("bag"), cap: flags.includes("cap") ? true : flags.includes("capg") ? "g" : false };
    flags.forEach((f) => { const m = /^([RLP]):(-?[\d.]+),(-?[\d.]+)$/.exec(f); if (m) opt[m[1]] = [parseFloat(m[2]), parseFloat(m[3])]; });
    if (opt.P) opt.side = (opt.P[0] < x) !== opt.flip ? -1 : 1;
    const X0 = X(x);
    let u, top;
    if (mode === "f") { u = 1.6 * s * .95 / 108; top = y - 98 * u; }
    else { u = 1.6 * s * .88 / 24.4; top = y - 1.6 * s * .95 + 9.1 * u; }
    return `<svg class="fig" viewBox="0 0 160 100" aria-hidden="true">${figureSvg(name, X0, top, u, opt)}</svg>`;
  }

  const TAGS = { later: "later", now: "now", before: "before" };
  function scene(str, alt) {
    let backS = "", frontS = "", html = "";
    const used = new Set();
    String(str).split(";").forEach((raw) => {
      const tk = raw.trim().split(/\s+/);
      if (!tk[0]) return;
      const k = tk[0], n = (i, d) => (tk[i] !== undefined && !isNaN(parseFloat(tk[i])) ? parseFloat(tk[i]) : d);
      const txt = (i) => esc(tk.slice(i).join(" ").replace(/_/g, " "));
      switch (k) {
        case "#floor": { const h = n(1, 60); backS += `<rect x="0" y="${h}" width="160" height="${100 - h}" fill="#f1e5d4"/><line x1="0" y1="${h}" x2="160" y2="${h}" stroke="#dcc6a8" stroke-width=".6"/>`; break; }
        case "#table": {
          const x = n(1, 50), y = n(2, 60), w = n(3, 40), legs = n(4, Math.max(y + 22, 92));
          const l = X(x - w / 2), r = X(x + w / 2);
          backS += `<rect x="${l + 2}" y="${y + 2}" width="2" height="${legs - y - 2}" fill="${WOOD_D}"/><rect x="${r - 4}" y="${y + 2}" width="2" height="${legs - y - 2}" fill="${WOOD_D}"/><rect x="${l}" y="${y}" width="${r - l}" height="3.2" rx="1" fill="${WOOD}"/>`;
          break;
        }
        case "#shelf": { const x = n(1, 50), y = n(2, 60), w = n(3, 40), l = X(x - w / 2), r = X(x + w / 2); backS += `<rect x="${l}" y="${y}" width="${r - l}" height="2.4" rx=".6" fill="${WOOD}"/><path d="M${l + 4} ${y + 2.4}v4h3M${r - 4} ${y + 2.4}v4h-3" stroke="${WOOD_D}" stroke-width="1" fill="none"/>`; break; }
        case "#door": {
          const x = n(1, 50), y = n(2, 20), w = n(3, 14), h = n(4, 60), open = tk[5] === "open";
          const l = X(x - w / 2), W = X(w);
          if (open) backS += `<rect x="${l}" y="${y}" width="${W}" height="${h}" fill="#4a3628" stroke="${WOOD_D}" stroke-width="1"/><path d="M${l} ${y}L${l + W * .38} ${y + h * .07}L${l + W * .38} ${y + h * .95}L${l} ${y + h}Z" fill="#c48a55" stroke="${WOOD_D}" stroke-width=".8"/>`;
          else backS += `<rect x="${l}" y="${y}" width="${W}" height="${h}" rx=".8" fill="#c48a55" stroke="${WOOD_D}" stroke-width="1"/><rect x="${l + W * .18}" y="${y + h * .08}" width="${W * .64}" height="${h * .34}" rx=".6" fill="none" stroke="${WOOD_D}" stroke-width=".6"/><rect x="${l + W * .18}" y="${y + h * .52}" width="${W * .64}" height="${h * .38}" rx=".6" fill="none" stroke="${WOOD_D}" stroke-width=".6"/><circle cx="${l + W * .84}" cy="${y + h * .5}" r="${Math.max(1, W * .05)}" fill="#e8b84a"/>`;
          break;
        }
        case "#window": {
          const x = n(1, 50), y = n(2, 20), w = n(3, 16), h = n(4, 20), open = tk[5] === "open";
          const l = X(x - w / 2), W = X(w), m = l + W / 2;
          backS += `<rect x="${l}" y="${y}" width="${W}" height="${h}" fill="#d6ecf8" stroke="${WOOD_D}" stroke-width="1"/>`;
          if (open) backS += `<line x1="${l + W / 4}" y1="${y}" x2="${l + W / 4}" y2="${y + h}" stroke="${WOOD_D}" stroke-width=".5"/><line x1="${l}" y1="${y + h / 2}" x2="${m}" y2="${y + h / 2}" stroke="${WOOD_D}" stroke-width=".5"/><line x1="${m}" y1="${y}" x2="${m}" y2="${y + h}" stroke="${WOOD_D}" stroke-width=".9"/><path d="M${l + W} ${y}L${l + W * 1.32} ${y + h * .1}L${l + W * 1.32} ${y + h * .9}L${l + W} ${y + h}Z" fill="#eef7fc" stroke="${WOOD_D}" stroke-width=".9"/>`;
          else backS += `<line x1="${m}" y1="${y}" x2="${m}" y2="${y + h}" stroke="${WOOD_D}" stroke-width=".9"/><line x1="${l}" y1="${y + h / 2}" x2="${l + W}" y2="${y + h / 2}" stroke="${WOOD_D}" stroke-width=".9"/>`;
          break;
        }
        case "#board": { const x = n(1, 50), y = n(2, 14), w = n(3, 30), h = n(4, 24), l = X(x - w / 2), W = X(w); backS += `<rect x="${l}" y="${y}" width="${W}" height="${h}" rx="1" fill="#2f5d4a" stroke="${WOOD_D}" stroke-width="1.2"/><path d="M${l + W * .12} ${y + h * .35}h${W * .5}M${l + W * .12} ${y + h * .6}h${W * .34}" stroke="#e8f0e8" stroke-width=".8" stroke-linecap="round"/>`; break; }
        case "#hook": { const x = X(n(1, 50)), y = n(2, 30); backS += `<path d="M${x} ${y}v3a2 2 0 0 0 4 0" fill="none" stroke="${INK}" stroke-width="1" stroke-linecap="round"/>`; break; }
        case "#night": backS += `<rect x="0" y="0" width="160" height="100" fill="#1d2747"/>`; break;
        case "#line": backS += `<line x1="${X(n(1))}" y1="${n(2)}" x2="${X(n(3))}" y2="${n(4)}" stroke="${INK}" stroke-width="${n(5, 1.6)}" stroke-linecap="round"/>`; break;
        case "#wave": { const x1 = X(n(1)), y = n(2), x2 = X(n(3)), seg = (x2 - x1) / 4; let d = `M${x1} ${y}`; for (let j = 0; j < 4; j++) d += `q${seg / 2} ${j % 2 ? 7 : -7} ${seg} 0`; backS += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`; break; }
        case "#bar": { const cols = ["#1f6fb2", "#1f8a5b", "#d9772f", "#7b3b8c", "#8a8f99"]; const x = n(1), y = n(2), w = n(3), h = n(4); backS += `<rect x="${X(x - w / 2)}" y="${y - h}" width="${X(w)}" height="${h}" rx="1" fill="${cols[n(5, 0)] || cols[0]}"/>`; break; }
        case "#clock": {
          const cx = X(n(1)), cy = n(2), r = X(n(3, 10)), hh = n(4, 3), mm = n(5, 0);
          let c = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="${r * .09}"/>`;
          for (let j = 0; j < 12; j++) { const a = j * Math.PI / 6; c += `<line x1="${(cx + Math.sin(a) * r * .78).toFixed(2)}" y1="${(cy - Math.cos(a) * r * .78).toFixed(2)}" x2="${(cx + Math.sin(a) * r * .9).toFixed(2)}" y2="${(cy - Math.cos(a) * r * .9).toFixed(2)}" stroke="${INK}" stroke-width="${r * (j % 3 ? .04 : .08)}"/>`; }
          const ha = ((hh % 12) + mm / 60) * Math.PI / 6, ma = mm * Math.PI / 30;
          c += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.sin(ha) * r * .5).toFixed(2)}" y2="${(cy - Math.cos(ha) * r * .5).toFixed(2)}" stroke="${INK}" stroke-width="${r * .11}" stroke-linecap="round"/>`;
          c += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.sin(ma) * r * .75).toFixed(2)}" y2="${(cy - Math.cos(ma) * r * .75).toFixed(2)}" stroke="${HL}" stroke-width="${r * .07}" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r * .07}" fill="${INK}"/>`;
          frontS += c; break;
        }
        case "#card": html += `<div class="card-s" style="left:${n(1)}%;top:${n(2)}%;font-size:${n(3, 5)}cqw" lang="en">${txt(4).replace(/\|/g, "<br>")}</div>`; break;
        case "#arrow": frontS += arrowSvg(n(1), n(2), n(3), n(4), tk[5] === "d"); break;
        case "#ring": frontS += `<circle class="ring" cx="${X(n(1))}" cy="${n(2)}" r="${X(n(3, 8))}"/>`; break;
        case "#body": backS += bodySvg(n(1, 50), n(2, 94), n(3, 86), tk[4]); break;
        case "#bubble": html += `<div class="bub" style="left:${n(1)}%;top:${n(2)}%" lang="en">${txt(3)}</div>`; break;
        case "#label": html += `<div class="lbl" style="left:${n(1)}%;top:${n(2)}%" lang="en">${txt(3)}</div>`; break;
        case "#sign": html += `<div class="sign" style="left:${n(1)}%;top:${n(2)}%" lang="en">${txt(3)}</div>`; break;
        case "#tag": if (TAGS[tk[1]]) html += `<div class="tag ${tk[1]}" lang="en">${TAGS[tk[1]]}</div>`; break;
        default: {
          const flags = tk.slice(4);
          let who = k[0] === "@" ? [k.slice(1), flags.includes("full") ? "f" : "b"] : EMOJI_PEOPLE[k];
          if (who) {
            let name = who[0];
            if (k[0] !== "@" && used.has(name)) { const pool = (ALT[name] || []).concat(PEOPLE[name] && PEOPLE[name].adult ? ADULTS : KIDS); name = pool.find((a) => !used.has(a)) || name; }
            used.add(name);
            html += personHtml(name, who[1], n(1, 50), n(2, 80), n(3, 20), flags);
            break;
          }
          const cls = ["it"], tf = [];
          let rot = 0;
          flags.forEach((f) => { if (f === "c" || f === "g" || f === "o") cls.push(f); else if (f === "f") tf.push("scaleX(-1)"); else if (/^r-?\d+$/.test(f)) rot = parseFloat(f.slice(1)); });
          if (rot) tf.push(`rotate(${rot}deg)`);
          const base = cls.includes("c") ? "translate(-50%,-50%)" : "translate(-50%,-100%)";
          const style = `left:${n(1, 50)}%;top:${n(2, 80)}%;font-size:${n(3, 20)}cqw${tf.length ? `;transform:${base} ${tf.join(" ")}` : ""}`;
          html += `<span class="${cls.join(" ")}" style="${style}">${esc(k)}</span>`;
        }
      }
    });
    return `<div class="stage${Settings.tags ? "" : " hide-tags"}" role="img" aria-label="${esc(alt || "")}"><svg viewBox="0 0 160 100" aria-hidden="true">${backS}</svg>${html}<svg viewBox="0 0 160 100" aria-hidden="true">${frontS}</svg></div>`;
  }

  /* ---------- Data och framsteg ---------- */
  const LESSONS = [];
  PARTS.forEach((p) => p.lessons.forEach((l, i) => { l.part = p; l.num = i + 1; LESSONS.push(l); }));
  const lessonById = (id) => LESSONS.find((l) => l.id === id);
  const partById = (id) => PARTS.find((p) => p.id === id);
  let seen = store.get("seen", {});   // lektion → antal bilder som visats (högsta)
  let best = store.get("best", {});   // lektion → bästa resultat i procent
  const isDone = (l) => (seen[l.id] || 0) >= l.frames.length;
  const isStar = (l) => (best[l.id] || 0) >= 85;
  const markSeen = (l, n) => { if ((seen[l.id] || 0) < n) { seen[l.id] = n; store.set("seen", seen); } };
  const partProgress = (p) => { const d = p.lessons.filter(isDone).length; return { d, n: p.lessons.length }; };

  /* ---------- Startsidan ---------- */
  function pageHome() {
    const last = store.get("last", null);
    const ll = last && lessonById(last.id);
    const card = (p) => {
      if (!p.lessons.length) return `<div class="part-card soon" aria-disabled="true"><div class="p-top"><span class="p-n">Del ${p.n}</span><span class="p-icon" aria-hidden="true">${p.icon}</span></div><h2 lang="en">${esc(p.title)}</h2><div class="p-sv">${esc(p.sv)}</div><p>${esc(p.lead)}</p><span class="soon-pill">Kommer snart</span></div>`;
      const pr = partProgress(p);
      return `<a class="part-card${p.n === 1 ? " first" : ""}" href="#/del/${p.id}"><div class="p-top"><span class="p-n">Del ${p.n}</span><span class="p-icon" aria-hidden="true">${p.icon}</span></div><h2 lang="en">${esc(p.title)}</h2><div class="p-sv">${esc(p.sv)}</div><p>${esc(p.lead)}</p><div class="p-bar"><div class="bar"><i style="width:${Math.round(100 * pr.d / pr.n)}%"></i></div><span class="bar-txt">${pr.d} av ${pr.n} lektioner klara</span></div></a>`;
    };
    app.innerHTML = `
      <section class="hello">
        <h1>Picture Steps</h1>
        <p>Engelska genom bilder, steg för steg. Titta på bilden, lyssna på meningen och säg den själv. Varje lektion bygger på den förra.</p>
      </section>
      <figure class="hero-pic"><img src="elever.webp" width="1400" height="447" alt="Tio elever med ryggsäckar och böcker står på rad." decoding="async"></figure>
      ${ll ? `<a class="continue" href="#/lektion/${ll.id}/${Math.min(last.i || 0, ll.frames.length - 1) + 1}"><span class="c-emoji" aria-hidden="true">${ll.icon}</span><span class="c-txt"><small>Fortsätt där du var</small><strong lang="en">${esc(ll.title)}</strong><span>${esc(ll.part.title)} · lektion ${ll.num}</span></span><span class="c-go" aria-hidden="true">›</span></a>` : ""}
      <div class="parts">${PARTS.map(card).join("")}</div>
      <h2 class="section-title">Fler engelskappar</h2>
      <div class="more-grid">
        <a class="theme-row" href="../"><span class="t-emoji" aria-hidden="true">🏫</span><span class="t-txt"><strong>School Talk</strong><span class="t-en">Engelska för skolan</span></span><span class="chev" aria-hidden="true">›</span></a>
        <a class="theme-row" href="../resa/"><span class="t-emoji" aria-hidden="true">✈️</span><span class="t-txt"><strong>Out and About</strong><span class="t-en">Resan och vardagen</span></span><span class="chev" aria-hidden="true">›</span></a>
        <a class="theme-row" href="../glosor/"><span class="t-emoji" aria-hidden="true">🃏</span><span class="t-txt"><strong>Word Bank</strong><span class="t-en">Glosor, också från Picture Steps</span></span><span class="chev" aria-hidden="true">›</span></a>
      </div>
      <details class="howto">
        <summary>Så fungerar det</summary>
        <ul>
          <li><strong>En bild i taget:</strong> titta på bilden och lyssna på meningen. Bilden visar vad meningen betyder, så du behöver ingen översättning.</li>
          <li><strong>Säg efter:</strong> säg meningen högt. Tryck på 🐢 för att höra den långsamt.</li>
          <li><strong>Gissa först:</strong> stäng av "Visa meningen direkt" under inställningar. Då säger du själv vad bilden visar innan du trycker fram meningen.</li>
          <li><strong>later, now, before</strong> på bilderna visar om något ska hända, händer nu eller redan har hänt.</li>
          <li><strong>Öva:</strong> efter varje lektion väljer du rätt bild, rätt mening, bygger meningar och skriver dem på datorn eller din Chromebook.</li>
          <li><strong>Tangentbord:</strong> pil höger och vänster byter bild, mellanslag läser upp meningen.</li>
          <li><strong>Word Bank</strong> hämtar orden från lektionerna, så att du kan repetera dem som glosor.</li>
        </ul>
      </details>`;
  }

  /* ---------- En del: lista med lektioner ---------- */
  function pagePart(p) {
    if (!p) return pageHome();
    if (!p.lessons.length) { app.innerHTML = `${back("#/", "Start")}<div class="card finish"><div class="big">${p.icon}</div><h1 lang="en">${esc(p.title)}</h1><p class="muted">${esc(p.sv)} kommer snart.</p></div>`; return; }
    const pr = partProgress(p);
    const row = (l) => {
      const mark = isStar(l) ? `<span class="done-mark star" title="Övningen klarad">★</span>` : isDone(l) ? `<span class="done-mark" title="Alla bilder sedda">✓</span>` : `<span class="chev" aria-hidden="true">›</span>`;
      return `<a class="theme-row lesson-row" href="#/lektion/${l.id}/1"><span class="t-emoji" aria-hidden="true">${l.icon}</span><span class="t-txt"><span class="t-num">LEKTION ${l.num}</span><strong lang="en">${esc(l.title)}</strong><span class="t-en">${esc(l.sv)}</span><span class="t-meta">${l.frames.length} bilder${best[l.id] !== undefined ? ` · bästa övning ${best[l.id]} %` : ""}</span></span>${mark}</a>`;
    };
    app.innerHTML = `
      <div class="theme-head">
        ${back("#/", "Start")}
        <div class="theme-title"><span class="t-emoji" aria-hidden="true">${p.icon}</span><div><h1 lang="en">${esc(p.title)}</h1><p>${esc(p.sv)} · ${pr.d} av ${pr.n} lektioner klara</p></div></div>
        <div class="btn-row"><a class="btn" href="#/ova/${p.id}">Öva blandat</a><a class="btn ghost" href="#/ord/${p.id}">Alla ord</a></div>
      </div>
      <h2 class="section-title">Lektioner</h2>
      <div class="lesson-list">${p.lessons.map(row).join("")}</div>`;
  }

  /* ---------- Lektion: en bild i taget ---------- */
  let swipeX = null;
  function pageLesson(l, n) {
    if (!l) return pageHome();
    let i = Math.max(0, Math.min(l.frames.length - 1, (parseInt(n, 10) || 1) - 1));
    const draw = (speak) => {
      const f = l.frames[i];
      store.set("last", { id: l.id, i });
      markSeen(l, i + 1);
      const hide = !Settings.text;
      app.innerHTML = `
        <div class="viewer">
          <div class="v-top">${back(`#/del/${l.part.id}`, l.part.title)}<span class="count">${i + 1} / ${l.frames.length}</span></div>
          <h1 class="sr-only">${esc(l.title)}</h1>
          <div id="stage-wrap">${scene(f.p, f.t)}</div>
          <div class="sentence">
            <div class="s-txt${hide ? " hidden-txt" : ""}" lang="en" id="s-txt"${hide ? ` role="button" tabindex="0" aria-label="Visa meningen"` : ""}>${esc(f.t)}</div>
            <div class="acts">${playBtns(f.t)}</div>
          </div>
          ${hide ? `<p class="say-hint">Säg själv vad bilden visar. Tryck sedan på den suddiga raden.</p>` : ""}
          <div class="pips">${l.frames.map((_, k) => `<button type="button" data-k="${k}" class="${k === i ? "on" : ""}" aria-label="Bild ${k + 1}"></button>`).join("")}</div>
          <div class="v-nav">
            <button class="btn ghost" type="button" id="prev"${i === 0 ? " disabled" : ""}>‹ Förra</button>
            <button class="btn" type="button" id="next">${i === l.frames.length - 1 ? "Klar ✓" : "Nästa ›"}</button>
          </div>
          <div class="v-modes">
            <a class="chip" href="#/lektion/${l.id}/sida">Hela sidan</a>
            <a class="chip" href="#/lektion/${l.id}/ova">Öva</a>
            <a class="chip" href="#/lektion/${l.id}/ord">Ord</a>
          </div>
        </div>`;
      history.replaceState(null, "", `#/lektion/${l.id}/${i + 1}`);
      const st = $("#s-txt");
      if (hide) { const reveal = () => { st.classList.remove("hidden-txt"); st.removeAttribute("role"); Speech.say(f.t); }; st.addEventListener("click", reveal, { once: true }); st.addEventListener("keydown", (e) => { if (e.key === "Enter") reveal(); }); }
      // speak() direkt i klicket (krav i iOS Safari)
      if (speak && Settings.auto && !hide) Speech.say(f.t);
      $("#prev").addEventListener("click", () => go(i - 1));
      $("#next").addEventListener("click", () => { if (i === l.frames.length - 1) { Speech.cancel(); location.hash = `#/lektion/${l.id}/klar`; } else go(i + 1); });
      app.querySelectorAll(".pips button").forEach((b) => b.addEventListener("click", () => go(+b.dataset.k)));
      const sw = $("#stage-wrap");
      sw.addEventListener("touchstart", (e) => { swipeX = e.touches[0].clientX; }, { passive: true });
      sw.addEventListener("touchend", (e) => {
        if (swipeX === null) return;
        const dx = e.changedTouches[0].clientX - swipeX; swipeX = null;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
      });
    };
    const go = (k) => { if (k < 0 || k >= l.frames.length) return; i = k; draw(true); };
    viewerKeys = (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); if (i < l.frames.length - 1) go(i + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
      else if (e.key === " ") { e.preventDefault(); Speech.say(l.frames[i].t); }
    };
    draw(false);
  }
  let viewerKeys = null;
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || !sheet.hidden) return;
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "select" || tag === "textarea" || tag === "button" && e.key === " ") return;
    if (viewerKeys) viewerKeys(e);
  });

  function pageFinish(l) {
    if (!l) return pageHome();
    markSeen(l, l.frames.length);
    const idx = l.part.lessons.indexOf(l), next = l.part.lessons[idx + 1];
    app.innerHTML = `
      <div class="viewer">
        ${back(`#/del/${l.part.id}`, l.part.title)}
        <div class="card finish">
          <div class="big">🎉</div>
          <h1>Bra jobbat!</h1>
          <p class="muted">Du har sett alla ${l.frames.length} bilder i <span lang="en">${esc(l.title)}</span>. Öva nu, så sitter meningarna bättre.</p>
          <div class="btn-row" style="justify-content:center">
            <a class="btn" href="#/lektion/${l.id}/ova">Öva på lektionen</a>
            <a class="btn ghost" href="#/lektion/${l.id}/1">Se bilderna igen</a>
            ${next ? `<a class="btn ghost" href="#/lektion/${next.id}/1">Nästa lektion ›</a>` : ""}
          </div>
        </div>
      </div>`;
  }

  /* Hela sidan: alla bilder på en gång (bra på iPad eller på tavlan) */
  function pageSheet(l) {
    if (!l) return pageHome();
    app.innerHTML = `
      <div class="theme-head">
        ${back(`#/lektion/${l.id}/1`, "En bild i taget")}
        <div class="theme-title"><span class="t-emoji" aria-hidden="true">${l.icon}</span><div><h1 lang="en">${esc(l.title)}</h1><p>${esc(l.sv)} · lektion ${l.num}</p></div></div>
      </div>
      <div class="page-grid">${l.frames.map((f) => `<figure>${scene(f.p, f.t)}<figcaption><span lang="en">${esc(f.t)}</span><button class="icon-btn" type="button" data-say="${esc(f.t)}" aria-label="Lyssna">${ICON_PLAY}</button></figcaption></figure>`).join("")}</div>
      <div class="btn-row" style="margin-top:20px"><a class="btn" href="#/lektion/${l.id}/ova">Öva</a><a class="btn ghost" href="#/lektion/${l.id}/ord">Ord</a></div>`;
  }

  /* Ord */
  function wordsBlock(l) {
    return `<h2 class="section-title"><span lang="en">${esc(l.title)}</span> · ${esc(l.sv)}</h2>
      <div class="words-table">${l.words.map((w) => `<div class="word"><div class="txt">${enSpan(w[0])}${svSpan(w[1])}</div><div class="acts">${playBtns(w[0])}</div></div>`).join("")}</div>`;
  }
  function pageWords(l) {
    if (!l) return pageHome();
    app.innerHTML = `<div class="theme-head">${back(`#/lektion/${l.id}/1`, l.title)}<div class="page-head"><h1>Ord</h1><p class="lead">Orden i lektionen. De finns också i Word Bank, där du kan repetera dem.</p></div></div>${wordsBlock(l)}`;
  }
  function pageAllWords(p) {
    p = p || PARTS[0];
    app.innerHTML = `<div class="page-head"><h1>Ord</h1><p class="lead">Alla ord i <span lang="en">${esc(p.title)}</span>, lektion för lektion. Tryck för att lyssna. Repetera dem som glosor i <a href="../glosor/">Word Bank</a>.</p></div>${p.lessons.map(wordsBlock).join("")}`;
  }

  /* ---------- Övningar ---------- */
  const clean = (s) => s.replace(/[“”"]/g, "").trim();
  const words = (s) => clean(s).split(/\s+/);
  const CONTR = { "it's": "it is", "isn't": "is not", "don't": "do not", "he's": "he is", "she's": "she is", "i'm": "i am", "you're": "you are", "they're": "they are", "we're": "we are", "what's": "what is", "where's": "where is", "who's": "who is", "that's": "that is", "aren't": "are not", "didn't": "did not" };
  const norm = (s) => s.toLowerCase().replace(/[’`]/g, "'").replace(/[“”".,!?;:]/g, " ").split(/\s+/).filter(Boolean).map((w) => CONTR[w] || w).join(" ");

  function makeQuestions(lessons, count) {
    const pool = [];
    lessons.forEach((l) => l.frames.forEach((f) => pool.push({ f, l })));
    const qs = [];
    let order = shuffle(pool);
    for (let k = 0; k < count; k++) {
      if (!order.length) order = shuffle(pool);
      const item = order.pop();
      const others = shuffle(pool.filter((o) => o.f.t !== item.f.t && o.f.p !== item.f.p));
      const near = others.filter((o) => o.l === item.l), far = others.filter((o) => o.l !== item.l);
      const distract = near.concat(far).slice(0, 2);
      const n = words(item.f.t).length;
      const types = [];
      if (distract.length === 2) types.push("pic", "text");
      if (n >= 3 && n <= 9) types.push("build");
      if (n <= 6) types.push("write");
      if (!types.length) types.push("build");
      qs.push({ type: types[Math.floor(Math.random() * types.length)], item, distract });
    }
    return qs;
  }

  function pagePractice(title, backHref, lessons, saveId) {
    viewerKeys = null;
    const qs = makeQuestions(lessons, saveId ? 8 : 10);
    let k = 0, score = 0;
    const shell = () => `${back(backHref, "Tillbaka")}<div class="practice-top"><h1 style="margin:0">Öva</h1><span class="score" id="score"></span></div><p class="muted" style="margin-top:4px"><span lang="en">${esc(title)}</span></p><div class="progress"><div id="bar"></div></div><div id="q" style="margin-top:18px"></div>`;
    app.innerHTML = shell();
    const box = $("#q");
    const upd = () => { $("#score").textContent = `${score} rätt av ${k}`; $("#bar").style.width = `${Math.round(100 * k / qs.length)}%`; };
    const nextBtn = (ok) => {
      $("#acts", box).innerHTML = `<button class="btn" type="button" id="next">${k + 1 < qs.length ? "Nästa ▶" : "Se resultat"}</button>`;
      $("#next", box).addEventListener("click", () => { if (ok) score++; k++; show(); });
      $("#next", box).focus({ preventScroll: true });
    };
    const show = () => {
      upd();
      if (k >= qs.length) return finish();
      const q = qs[k], f = q.item.f;
      if (q.type === "pic") {
        const opts = shuffle([q.item].concat(q.distract));
        box.innerHTML = `<div class="q-label">Lyssna och välj rätt bild</div><div class="q-sentence"><span lang="en">${esc(f.t)}</span>${playBtns(f.t)}</div><div class="pic-options">${opts.map((o, j) => `<button class="pic-option" type="button" data-j="${j}" aria-label="Bild ${j + 1}">${scene(o.f.p, "")}</button>`).join("")}</div><div id="sol"></div><div class="btn-row" id="acts" style="margin-top:14px"></div>`;
        Speech.say(f.t);
        box.querySelectorAll(".pic-option").forEach((b) => b.addEventListener("click", () => {
          const ok = opts[+b.dataset.j] === q.item;
          box.querySelectorAll(".pic-option").forEach((x) => { x.disabled = true; if (opts[+x.dataset.j] === q.item) x.classList.add("correct"); });
          if (!ok) b.classList.add("wrong");
          $("#sol", box).innerHTML = `<p class="feedback ${ok ? "ok" : "bad"}">${ok ? "Rätt!" : "Inte riktigt. Den gröna bilden är rätt."}</p>`;
          nextBtn(ok);
        }));
      } else if (q.type === "text") {
        const opts = shuffle([q.item].concat(q.distract));
        box.innerHTML = `<div class="q-label">Vilken mening passar bilden?</div><div class="q-stage">${scene(f.p, "")}</div><div class="options">${opts.map((o, j) => `<button class="option" type="button" data-j="${j}" lang="en">${esc(o.f.t)}</button>`).join("")}</div><div id="sol"></div><div class="btn-row" id="acts"></div>`;
        box.querySelectorAll(".option").forEach((b) => b.addEventListener("click", () => {
          const ok = opts[+b.dataset.j] === q.item;
          box.querySelectorAll(".option").forEach((x) => { x.disabled = true; if (opts[+x.dataset.j] === q.item) x.classList.add("correct"); });
          if (!ok) b.classList.add("wrong");
          Speech.say(f.t);
          nextBtn(ok);
        }));
      } else if (q.type === "build") {
        const target = words(f.t);
        let pool = shuffle(target.map((w, j) => ({ w, j })));
        if (pool.every((p, j) => p.j === j) && pool.length > 1) pool.reverse();
        const picked = [];
        box.innerHTML = `<div class="q-label">Bygg meningen som passar bilden</div><div class="q-stage">${scene(f.p, "")}</div><div class="build-answer" id="ans"></div><div class="build-pool" id="pool"></div><div id="sol"></div><div class="btn-row" id="acts"><button class="btn" type="button" id="check" disabled>Kolla</button><button class="btn ghost" type="button" data-say="${esc(f.t)}">Lyssna</button></div>`;
        const render = () => {
          $("#ans", box).innerHTML = picked.map((p, j) => `<button class="word-chip" type="button" data-a="${j}" lang="en">${esc(p.w)}</button>`).join("");
          $("#pool", box).innerHTML = pool.map((p, j) => `<button class="word-chip" type="button" data-p="${j}" lang="en">${esc(p.w)}</button>`).join("");
          $("#check", box).disabled = pool.length > 0;
          box.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { picked.push(pool.splice(+b.dataset.p, 1)[0]); render(); }));
          box.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { pool.push(picked.splice(+b.dataset.a, 1)[0]); render(); }));
        };
        render();
        $("#check", box).addEventListener("click", () => {
          const ok = norm(picked.map((p) => p.w).join(" ")) === norm(f.t);
          $("#ans", box).classList.add(ok ? "ok" : "bad");
          box.querySelectorAll(".word-chip").forEach((b) => { b.disabled = true; });
          $("#sol", box).innerHTML = `<p class="feedback ${ok ? "ok" : "bad"}">${ok ? "Rätt!" : "Inte riktigt."}</p>${ok ? "" : `<div class="solution">${enSpan(f.t)}</div>`}`;
          Speech.say(f.t);
          nextBtn(ok);
        });
      } else {
        box.innerHTML = `<div class="q-label">Lyssna och skriv meningen</div><div class="q-stage">${scene(f.p, "")}</div><div class="big-play">${playBtns(f.t)}<span class="muted">Tryck för att höra igen</span></div><input class="write-input" id="inp" type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false" lang="en" placeholder="Skriv på engelska …"><div id="sol"></div><div class="btn-row" id="acts" style="margin-top:12px"><button class="btn" type="button" id="check">Kolla</button></div>`;
        Speech.say(f.t);
        const inp = $("#inp", box);
        if (!isIOS) inp.focus({ preventScroll: true });
        const check = () => {
          const ok = norm(inp.value) === norm(f.t);
          inp.disabled = true;
          $("#sol", box).innerHTML = `<p class="feedback ${ok ? "ok" : "bad"}">${ok ? "Rätt!" : "Inte riktigt. Så här skrivs det:"}</p>${ok ? "" : `<div class="solution">${enSpan(f.t)}</div>`}`;
          nextBtn(ok);
        };
        $("#check", box).addEventListener("click", check);
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !inp.disabled) { e.preventDefault(); check(); } });
      }
    };
    const finish = () => {
      const pct = Math.round(100 * score / qs.length);
      if (saveId && pct > (best[saveId] || -1)) { best[saveId] = pct; store.set("best", best); }
      box.innerHTML = `<div class="card result-box"><div class="big">${pct >= 85 ? "🌟" : pct >= 50 ? "👍" : "💪"}</div><h2>${score} rätt av ${qs.length}</h2><p class="muted">${pct >= 85 ? "Mycket bra! Gå vidare till nästa lektion." : pct >= 50 ? "Bra! Öva en gång till, så sitter det." : "Titta på bilderna igen och öva sedan en gång till."}</p><div class="btn-row" style="justify-content:center"><button class="btn" type="button" id="again">Öva igen</button><a class="btn ghost" href="${backHref}">Tillbaka</a></div></div>`;
      $("#again", box).addEventListener("click", () => pagePractice(title, backHref, lessons, saveId));
    };
    show();
  }

  function pageMixed(p) {
    p = p || PARTS[0];
    const done = p.lessons.filter((l) => (seen[l.id] || 0) > 0);
    pagePractice(`${p.title}: blandat${done.length ? "" : " (alla lektioner)"}`, `#/del/${p.id}`, done.length ? done : p.lessons, null);
  }

  /* ---------- Router ---------- */
  function route() {
    Speech.cancel();
    viewerKeys = null;
    const [page, a, b] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    const nav = !page || page === "del" || page === "lektion" && b !== "ova" && b !== "ord" ? "start" : page === "lektion" ? (b === "ova" ? "ova" : "ord") : page;
    document.querySelectorAll("[data-nav]").forEach((el) => {
      const on = el.dataset.nav === nav;
      el.classList.toggle("active", on);
      if (on) el.setAttribute("aria-current", "page"); else el.removeAttribute("aria-current");
    });
    switch (page) {
      case "del": pagePart(partById(a)); break;
      case "lektion": {
        const l = lessonById(a);
        if (b === "sida") pageSheet(l);
        else if (b === "ova") { if (l) pagePractice(`${l.title} · ${l.sv}`, `#/lektion/${l.id}/1`, [l], l.id); else pageHome(); }
        else if (b === "ord") pageWords(l);
        else if (b === "klar") pageFinish(l);
        else pageLesson(l, b);
        break;
      }
      case "ova": pageMixed(partById(a)); break;
      case "ord": pageAllWords(partById(a)); break;
      default: pageHome();
    }
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
