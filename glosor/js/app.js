/* Word Bank – glosträning (bygger på School Talk) */
(function () {
  "use strict";

  /* ---------- Hjälpfunktioner ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const app = $("#app");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const store = {
    get(k, d) { try { const v = localStorage.getItem("wordbank." + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("wordbank." + k, JSON.stringify(v)); } catch (e) { /* ignorera */ } }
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
    sv: store.get("sv", true)
  };
  const optSlow = $("#opt-slow");
  const optSv = $("#opt-sv");
  optSlow.checked = Settings.slow;
  optSv.checked = Settings.sv;
  const applySv = () => document.body.classList.toggle("hide-sv", !Settings.sv);
  applySv();
  const quickSlow = $("#quick-slow");
  const syncSlow = () => { optSlow.checked = Settings.slow; quickSlow.setAttribute("aria-pressed", String(Settings.slow)); };
  syncSlow();
  optSlow.addEventListener("change", () => { Settings.slow = optSlow.checked; store.set("slow", Settings.slow); syncSlow(); });
  quickSlow.addEventListener("click", () => { Settings.slow = !Settings.slow; store.set("slow", Settings.slow); syncSlow(); });
  optSv.addEventListener("change", () => {
    Settings.sv = optSv.checked; store.set("sv", Settings.sv);
    document.querySelectorAll(".sv.revealed").forEach((el) => el.classList.remove("revealed"));
    applySv();
  });
  // Klick på dold översättning visar just den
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
  $("#voice-test").addEventListener("click", () => Speech.say("Hello! Welcome to Word Bank. Let's practise some English."));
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
      : "Ingen brittisk röst hittades, så en annan engelsk röst används. På Chromebook: kontrollera att datorn är ansluten till internet (Googles brittiska röster hämtas därifrån), eller lägg till Engelska (Storbritannien) under Inställningar → Tillgänglighet → Text-till-tal. På andra datorer: använd Chrome eller Edge.";
    const banner = $("#voice-banner");
    if (banner) banner.hidden = Speech.hasGB;
  }
  if (Speech.supported) {
    Speech.loadVoices();
    if (typeof synth.onvoiceschanged !== "undefined") synth.onvoiceschanged = () => Speech.loadVoices();
    setTimeout(() => Speech.loadVoices(), 800);
  } else {
    renderVoicePanel();
  }

  /* ---------- Gemensamma byggstenar ---------- */
  // Uppspelningsknappar. data-say innehåller texten.
  const playBtns = (text, label = "Lyssna") =>
    `<button class="icon-btn" type="button" data-say="${esc(text)}" title="${label}" aria-label="${label}">${ICON_PLAY}</button>` +
    `<button class="icon-btn slow" type="button" data-say="${esc(text)}" data-slow="1" title="Lyssna långsamt" aria-label="Lyssna långsamt">🐢</button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]");
    if (!b) return;
    clearPlaying();
    Speech.say(b.dataset.say, b.dataset.slow ? { slow: true } : {});
  });
  const clearPlaying = () => document.querySelectorAll(".line.playing").forEach((el) => el.classList.remove("playing"));

  const svSpan = (text) => `<span class="sv" lang="sv">${esc(text)}</span>`;
  const enSpan = (text) => `<span class="en" lang="en">${esc(text)}</span>`;

  const voiceBanner = () => `<div class="banner" id="voice-banner"${Speech.hasGB !== false ? " hidden" : ""}>Ingen brittisk röst hittades i den här webbläsaren. Uppläsningen fungerar ändå, men med en annan engelsk röst. <button class="btn ghost small" type="button" data-open-settings>Välj röst</button></div>`;

  /* Visa först engelska eller svenska på glosorna */
  Settings.enFirst = store.get("enFirst", false);
  const optEnFirst = $("#opt-enfirst");
  optEnFirst.checked = Settings.enFirst;
  optEnFirst.addEventListener("change", () => { Settings.enFirst = optEnFirst.checked; store.set("enFirst", Settings.enFirst); });

  /* ---------- Listor ----------
     Egna uttryck finns i uttryck.js. Fraser och ord från School Talk och Out and About
     hämtas direkt från deras datafiler, så att nytt innehåll där kommer med här automatiskt. */
  const DECKS = [];
  const CARDS = new Map(); // engelsk text → { en, sv, ex, deck }
  const GROUPS = [];
  function addDeck(group, d) {
    d.items = d.items.filter((it) => it.en && it.sv);
    if (!d.items.length) return;
    d.group = group;
    DECKS.push(d);
    let g = GROUPS.find((x) => x.title === group);
    if (!g) GROUPS.push(g = { title: group, decks: [] });
    g.decks.push(d);
    d.items.forEach((it) => { it.key = it.en; if (!CARDS.has(it.key)) CARDS.set(it.key, { ...it, deck: d }); });
  }
  const deckById = (id) => DECKS.find((d) => d.id === id);
  OWN_DECKS.forEach((d) => addDeck(d.group || "Uttryck", { id: d.id, sv: d.sv, en: d.en, icon: d.icon, items: d.items.map((i) => ({ en: i[0], sv: i[1], ex: i[2] })) }));

  async function loadSister(prefix, name, url) {
    try {
      const res = await fetch(url, { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status);
      const code = await res.text();
      const data = new Function(code + "\n;return { THEMES: typeof THEMES !== 'undefined' ? THEMES : [], WORDS: typeof WORDS !== 'undefined' ? WORDS : {} };")();
      data.THEMES.forEach((t) => addDeck(`${name}: fraser`, { id: `${prefix}-${t.id}`, sv: t.sv, en: t.en, icon: t.icon, items: t.phrases.map((p) => ({ en: p[0], sv: p[1] })) }));
      Object.entries(data.WORDS).forEach(([k, w]) => w.groups.forEach((g, i) => addDeck(`${name}: ord`, { id: `${prefix}-${k}-${i}`, sv: g.title, en: w.sv, icon: w.icon, items: g.items.map((x) => ({ en: x[0], sv: x[1] })) })));
    } catch (e) { /* utan nät eller fil: de egna listorna fungerar ändå */ }
  }

  /* Picture Steps: orden från varje lektion blir en lista, med en mening ur lektionen som exempel */
  async function loadPictures(url) {
    try {
      const res = await fetch(url, { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status);
      const code = await res.text();
      const parts = new Function(code + "\n;return typeof PARTS !== 'undefined' ? PARTS : [];")();
      const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      parts.forEach((p) => (p.lessons || []).forEach((l) => addDeck(`Picture Steps: ${p.title}`, {
        id: `ps-${l.id}`, sv: l.sv, en: l.title, icon: l.icon,
        items: (l.words || []).map((w) => {
          const head = w[0].replace(/^(a|an|the)\s+/i, "").split(/[ ,]/)[0];
          const re = new RegExp(`\\b${reEsc(head)}`, "i");
          const full = new RegExp(`\\b${reEsc(w[0])}\\b`, "i");
          const f = l.frames.find((x) => full.test(x.t)) || l.frames.find((x) => re.test(x.t));
          return { en: w[0], sv: w[1], ex: f ? f.t : undefined };
        })
      })));
    } catch (e) { /* utan nät eller fil: de andra listorna fungerar ändå */ }
  }

  /* ---------- Repetition (Leitner-lådor) ----------
     Låda 0 = ny. Rätt svar flyttar ordet en låda upp och skjuter fram nästa repetition.
     Fel svar skickar tillbaka ordet till låda 1, och det kommer igen redan idag. */
  const INTERVAL = [0, 1, 3, 7, 14, 30]; // dagar till nästa repetition, per låda
  const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
  let progress = store.get("progress", {});
  const saveProgress = () => store.set("progress", progress);
  const prog = (key) => progress[key] || null;
  const isDue = (key) => { const p = prog(key); return !!p && p.d <= today(); };
  const isKnown = (key) => { const p = prog(key); return !!p && p.b >= 3; };
  function grade(key, ok, firstTry) {
    const p = progress[key] || { b: 0, d: today(), w: 0, n: 0 };
    p.n++;
    if (ok && firstTry) { p.b = Math.min(5, p.b + 1); p.d = today() + INTERVAL[p.b]; }
    else if (ok) { p.b = 1; p.d = today() + 1; }
    else { p.b = 1; p.d = today(); p.w++; }
    progress[key] = p;
    saveProgress();
  }
  const dueKeys = () => Object.keys(progress).filter((k) => CARDS.has(k) && isDue(k));
  const startedIn = (d) => d.items.filter((it) => prog(it.key)).length;
  const knownIn = (d) => d.items.filter((it) => isKnown(it.key)).length;
  const dots = (key) => { const b = (prog(key) || { b: 0 }).b; return `<span class="dots" title="Låda ${b} av 5" aria-label="Nivå ${b} av 5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= b ? "on" : ""}"></i>`).join("")}</span>`; };

  /* ---------- Sidor ---------- */
  const pageHead = (title, lead) => `<div class="page-head"><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}</div>`;
  const deckRow = (d) => {
    const s = startedIn(d), k = knownIn(d);
    return `<a class="theme-row" href="#/lista/${d.id}"><span class="t-emoji" aria-hidden="true">${d.icon}</span><span class="t-txt"><strong>${esc(d.sv)}</strong><span class="t-en" lang="en">${esc(d.en)}</span><span class="t-meta">${d.items.length} st · ${s ? `${k} kan du, ${s - k} på gång` : "inte påbörjad"}</span></span><span class="chev" aria-hidden="true">›</span></a>`;
  };

  function pageToday() {
    const due = dueKeys().length;
    const started = Object.keys(progress).filter((k) => CARDS.has(k)).length;
    const known = Object.keys(progress).filter((k) => CARDS.has(k) && isKnown(k)).length;
    const last = deckById(store.get("lastDeck", ""));
    const SOC = "Jobb och samhälle";
    const fresh = DECKS.filter((d) => d.group !== SOC && startedIn(d) === 0).slice(0, 3);
    const soc = GROUPS.find((g) => g.title === SOC);
    app.innerHTML = `
      <section class="hello">
        <h1>Dagens glosor</h1>
        <p>Lär dig nya ord och uttryck, och repetera dem lagom ofta. Det du har svårt för kommer tillbaka tidigare, det du kan väntar längre.</p>
      </section>
      <div class="stat-tiles">
        <div class="stat"><strong>${due}</strong><span>att repetera idag</span></div>
        <div class="stat"><strong>${started}</strong><span>ord på gång</span></div>
        <div class="stat"><strong>${known}</strong><span>ord du kan</span></div>
      </div>
      ${due ? `<a class="continue" href="#/ova/repetera/kort"><span class="c-emoji" aria-hidden="true">🔁</span><span class="c-txt"><small>Repetera</small><strong>${due} ${due === 1 ? "ord väntar" : "ord väntar"} på dig</strong><span>Tar ett par minuter</span></span><span class="c-go" aria-hidden="true">›</span></a>`
        : started ? `<div class="banner done-banner">✅ Inget att repetera just nu. Lär dig några nya ord, eller kom tillbaka i morgon.</div>` : ""}
      ${last ? `<h2 class="section-title">Fortsätt</h2><div class="theme-list">${deckRow(last)}</div>` : ""}
      <h2 class="section-title">${started ? "Lär dig nya" : "Börja här"}</h2>
      <div class="theme-list">${(fresh.length ? fresh : DECKS.slice(0, 3)).map(deckRow).join("")}${soc ? groupRow(soc, "💼", "Work and society") : ""}</div>
      <p class="center"><a class="btn secondary" href="#/listor">Alla listor (${DECKS.length})</a></p>
      <details class="howto">
        <summary>Så fungerar det</summary>
        <ul>
          <li><strong>Glosor:</strong> du ser ordet, försöker komma ihåg det och vänder kortet. Säg ärligt om du kunde.</li>
          <li><strong>Skriv:</strong> du ser svenskan och skriver engelskan.</li>
          <li><strong>Lyssna:</strong> du hör engelskan och väljer rätt betydelse.</li>
          <li><strong>Repetition:</strong> varje ord har fem nivåer (prickarna). Rätt på första försöket flyttar upp ordet ett steg, och nästa repetition kommer efter 1, 3, 7, 14 och sedan 30 dagar. Fel skickar tillbaka ordet till början.</li>
          <li>Det du lärt dig sparas i den här webbläsaren på den här enheten.</li>
        </ul>
      </details>`;
  }

  const slug = (t) => t.toLowerCase().replace(/[åä]/g, "a").replace(/ö/g, "o").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const groupRow = (g, icon, en) => {
    const s = g.decks.reduce((n, d) => n + startedIn(d), 0), k = g.decks.reduce((n, d) => n + knownIn(d), 0);
    return `<a class="theme-row" href="#/grupp/${slug(g.title)}"><span class="t-emoji" aria-hidden="true">${icon}</span><span class="t-txt"><strong>${esc(g.title)}</strong><span class="t-en" lang="en">${esc(en)}</span><span class="t-meta">${g.decks.length} listor · ${s ? `${k} kan du, ${s - k} på gång` : g.decks.map((d) => d.sv.toLowerCase()).join(", ")}</span></span><span class="chev" aria-hidden="true">›</span></a>`;
  };
  function pageGroup(id) {
    const g = GROUPS.find((x) => slug(x.title) === id);
    if (!g) return pageLists();
    app.innerHTML = `
      <div class="theme-head"><a class="back" href="#/">‹ Idag</a></div>
      ${pageHead(esc(g.title), "Välj en lista för att se orden och börja öva.")}
      <div class="theme-list">${g.decks.map(deckRow).join("")}</div>`;
  }

  function pageLists() {
    app.innerHTML = `
      ${pageHead("Listor", "Egna uttryck, plus alla fraser och ord från School Talk, Out and About och Picture Steps.")}
      ${GROUPS.map((g) => `<h2 class="section-title">${esc(g.title)}</h2><div class="theme-list">${g.decks.map(deckRow).join("")}</div>`).join("")}`;
  }

  function pageDeck(d) {
    if (!d) return pageLists();
    store.set("lastDeck", d.id);
    app.innerHTML = `
      <div class="theme-head">
        <a class="back" href="#/listor">‹ Alla listor</a>
        <div class="theme-title"><span class="t-emoji" aria-hidden="true">${d.icon}</span><div><h1>${esc(d.sv)}</h1><p>${esc(d.group)} · ${d.items.length} st</p></div></div>
      </div>
      ${voiceBanner()}
      <div class="mode-grid">
        <a class="mode" href="#/ova/${d.id}/kort"><span aria-hidden="true">🃏</span><strong>Glosor</strong><small>Vänd kortet</small></a>
        <a class="mode" href="#/ova/${d.id}/skriv"><span aria-hidden="true">⌨️</span><strong>Skriv</strong><small>Svenska till engelska</small></a>
        <a class="mode" href="#/ova/${d.id}/lyssna"><span aria-hidden="true">🎧</span><strong>Lyssna</strong><small>Välj betydelsen</small></a>
      </div>
      <section class="card">
        <h2>Alla ord och uttryck</h2>
        ${d.items.map((it) => `
          <div class="line">
            <div class="txt">${enSpan(it.en)}${svSpan(it.sv)}${it.ex ? `<span class="ex" lang="en">${esc(it.ex)}</span>` : ""}</div>
            <div class="acts">${dots(it.key)}${playBtns(it.en)}</div>
          </div>`).join("")}
      </section>`;
  }

  function pageMine() {
    const keys = Object.keys(progress).filter((k) => CARDS.has(k));
    const hard = keys.filter((k) => progress[k].w > 0 && progress[k].b < 3).sort((a, b) => progress[b].w - progress[a].w);
    const known = keys.filter(isKnown);
    const list = (ks) => ks.map((k) => { const c = CARDS.get(k); return `<div class="line"><div class="txt">${enSpan(c.en)}${svSpan(c.sv)}<span class="ex">${esc(c.deck.sv)}${progress[k].w ? ` · fel ${progress[k].w} ${progress[k].w === 1 ? "gång" : "gånger"}` : ""}</span></div><div class="acts">${dots(k)}${playBtns(c.en)}</div></div>`; }).join("");
    app.innerHTML = `
      ${pageHead("Mina ord", keys.length ? "Ord du har övat på, och hur säkert du kan dem." : "Här samlas orden när du har börjat öva.")}
      ${voiceBanner()}
      ${hard.length ? `<section class="card"><div class="dialog-head"><div><h2>Svåra ord</h2><p class="muted">Ord du har svarat fel på.</p></div><a class="btn small" href="#/ova/svara/kort">Öva på dem</a></div>${list(hard.slice(0, 40))}</section>` : ""}
      ${known.length ? `<section class="card"><h2>Ord du kan (${known.length})</h2>${list(known)}</section>` : ""}
      ${keys.length ? `<p class="center"><button class="btn ghost small" type="button" id="reset">Börja om från noll</button></p>` : `<p class="center"><a class="btn" href="#/listor">Välj en lista</a></p>`}`;
    const r = $("#reset");
    if (r) r.addEventListener("click", () => {
      if (r.dataset.sure) { progress = {}; saveProgress(); route(); return; }
      r.dataset.sure = "1"; r.textContent = "Tryck igen för att radera allt du lärt dig"; r.classList.add("danger");
    });
  }

  /* ---------- Övning ---------- */
  const MODES = [{ id: "kort", label: "🃏 Glosor" }, { id: "skriv", label: "⌨️ Skriv" }, { id: "lyssna", label: "🎧 Lyssna" }];
  function buildQueue(src) {
    if (src === "repetera") return shuffle(dueKeys()).slice(0, 20).map((k) => CARDS.get(k));
    if (src === "svara") return shuffle(Object.keys(progress).filter((k) => CARDS.has(k) && progress[k].w > 0 && progress[k].b < 3)).slice(0, 12).map((k) => CARDS.get(k));
    const d = deckById(src);
    if (!d) return [];
    const due = shuffle(d.items.filter((it) => isDue(it.key)));
    const fresh = d.items.filter((it) => !prog(it.key));
    let q = due.concat(fresh).slice(0, 10);
    if (q.length < 5) q = q.concat(shuffle(d.items.filter((it) => !q.includes(it)))).slice(0, Math.min(10, d.items.length));
    return q.map((it) => ({ ...it, deck: d }));
  }

  function pagePractice(src, mode) {
    if (!MODES.find((m) => m.id === mode)) mode = "kort";
    const d = deckById(src);
    const title = src === "repetera" ? "Repetera" : src === "svara" ? "Svåra ord" : d ? d.sv : "Öva";
    const back = d ? `#/lista/${d.id}` : src === "svara" ? "#/mina" : "#/";
    const queue = buildQueue(src);
    app.innerHTML = `
      <div class="theme-head">
        <a class="back" href="${back}">‹ ${d ? esc(d.sv) : src === "svara" ? "Mina ord" : "Idag"}</a>
        <div class="practice-top"><h1 class="practice-title">${esc(title)}</h1><span class="score" id="score"></span></div>
        <div class="tabs" role="tablist">${MODES.map((m) => `<a class="tab${m.id === mode ? " active" : ""}" role="tab" href="#/ova/${src}/${m.id}"${m.id === mode ? ' aria-selected="true"' : ""}>${m.label}</a>`).join("")}</div>
      </div>
      ${voiceBanner()}
      <div class="progress session-bar"><div id="bar"></div></div>
      <section class="card" id="exercise"></section>`;
    const box = $("#exercise");
    if (!queue.length) {
      box.innerHTML = `<div class="result-box"><div class="big">✅</div><p class="status">Inget att öva på här just nu.</p><a class="btn" href="#/listor">Välj en lista</a></div>`;
      return;
    }
    runSession(box, queue, mode, src);
  }

  function runSession(box, cards, mode, src) {
    const total = cards.length;
    const queue = cards.map((c) => ({ c, tries: 0 }));
    let done = 0, firstRight = 0;
    const score = $("#score"), bar = $("#bar");
    const update = () => { score.textContent = `${done} / ${total}`; bar.style.width = `${Math.round(100 * done / total)}%`; };
    update();
    const answer = (item, ok) => {
      grade(item.c.key, ok, item.tries === 0);
      if (ok) { done++; if (item.tries === 0) firstRight++; queue.shift(); }
      else { item.tries++; queue.shift(); queue.splice(Math.min(3, queue.length), 0, item); }
      update();
      next();
    };
    const finish = () => {
      const msg = firstRight === total ? "Perfekt! 🎉" : firstRight / total >= 0.7 ? "Bra jobbat! 👏" : "Bra kämpat! Orden du missade kommer tillbaka snart. 💪";
      box.innerHTML = `<div class="result-box"><div class="big">${firstRight} / ${total}</div><p class="status">rätt på första försöket. ${msg}</p><div class="btn-row center-row"><button class="btn" type="button" id="again">Ny omgång</button><a class="btn secondary" href="#/">Till idag</a></div></div>`;
      $("#again").addEventListener("click", () => route());
    };
    const next = () => {
      if (!queue.length) return finish();
      const item = queue[0];
      ({ kort: showFlash, skriv: showWrite, lyssna: showListen })[mode](box, item, answer, cards);
    };
    next();
  }

  const exampleHtml = (c) => c.ex ? `<div class="ex-row"><span class="ex" lang="en">${esc(c.ex)}</span><button class="icon-btn small-btn" type="button" data-say="${esc(c.ex)}" aria-label="Lyssna på exemplet">${ICON_PLAY}</button></div>` : "";

  /* Glosor: vänd kortet */
  function showFlash(box, item, answer) {
    const c = item.c, enFirst = Settings.enFirst;
    box.innerHTML = `
      <div class="q-label">${item.tries ? "Igen: " : ""}${enFirst ? "Vad betyder det?" : "Hur säger man det på engelska?"}</div>
      <button class="flash" type="button" id="flip" aria-label="Vänd kortet">
        <span class="flash-front" ${enFirst ? 'lang="en"' : 'lang="sv"'}>${esc(enFirst ? c.en : c.sv)}</span>
        <span class="flash-hint">Tryck för att vända</span>
      </button>
      <div id="back"></div>
      <div class="btn-row acts-col" id="acts">${enFirst ? `<div class="play-row">${playBtns(c.en)}</div>` : ""}</div>`;
    if (enFirst) Speech.say(c.en);
    $("#flip", box).addEventListener("click", function flip() {
      const f = $("#flip", box);
      f.removeEventListener("click", flip);
      f.classList.add("flipped");
      f.querySelector(".flash-hint").remove();
      f.insertAdjacentHTML("beforeend", `<span class="flash-back" ${enFirst ? 'lang="sv"' : 'lang="en"'}>${esc(enFirst ? c.sv : c.en)}</span>`);
      $("#back", box).innerHTML = exampleHtml(c);
      $("#acts", box).innerHTML = `
        <div class="play-row">${playBtns(c.en)}</div>
        <div class="grade-row">
          <button class="btn grade bad" type="button" id="no">Kunde inte</button>
          <button class="btn grade ok" type="button" id="yes">Kunde ✓</button>
        </div>`;
      Speech.say(c.en);
      $("#no", box).addEventListener("click", () => answer(item, false));
      $("#yes", box).addEventListener("click", () => answer(item, true));
      $("#yes", box).focus({ preventScroll: true });
    });
  }

  /* Skriv: svenska till engelska */
  const norm = (s) => s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/…/g, " ").replace(/[.,!?;:"“”()\-–—]/g, " ").replace(/\s+/g, " ").trim();
  const dist = (a, b) => {
    const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  };
  function showWrite(box, item, answer) {
    const c = item.c;
    box.innerHTML = `
      <div class="q-label">${item.tries ? "Igen: " : ""}Skriv på engelska</div>
      <div class="q-prompt" lang="sv">${esc(c.sv)}</div>
      <input class="write-input" id="inp" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en" placeholder="Skriv på engelska …" aria-label="Ditt svar">
      <div class="feedback" id="fb"></div>
      <div id="sol"></div>
      <div class="btn-row" id="acts">
        <button class="btn" type="button" id="check">Kontrollera</button>
        <button class="btn ghost" type="button" id="show">Visa svar</button>
      </div>`;
    const inp = $("#inp", box), fb = $("#fb", box);
    setTimeout(() => inp.focus({ preventScroll: true }), 50);
    const reveal = (ok, note) => {
      inp.disabled = true;
      fb.className = "feedback " + (ok ? "ok" : "bad");
      fb.textContent = note;
      $("#sol", box).innerHTML = `<div class="solution">${enSpan(c.en)}${svSpan(c.sv)}</div>${exampleHtml(c)}`;
      $("#acts", box).innerHTML = `<div class="play-row">${playBtns(c.en)}</div><button class="btn" type="button" id="next">Nästa ▶</button>`;
      Speech.say(c.en);
      $("#next", box).addEventListener("click", () => answer(item, ok));
      $("#next", box).focus({ preventScroll: true });
    };
    const check = () => {
      const v = norm(inp.value), t = norm(c.en);
      if (!v) { fb.className = "feedback bad"; fb.textContent = "Skriv något först."; return; }
      if (v === t) return reveal(true, "Rätt! 🎉");
      if (t.length > 5 && dist(v, t) === 1) return reveal(true, "Rätt, men kolla stavningen:");
      reveal(false, "Inte riktigt. Rätt svar:");
    };
    $("#check", box).addEventListener("click", check);
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); check(); } });
    $("#show", box).addEventListener("click", () => reveal(false, "Rätt svar:"));
  }

  /* Lyssna: hör engelskan, välj betydelsen */
  function showListen(box, item, answer, cards) {
    const c = item.c;
    let pool = cards.filter((x) => x.sv !== c.sv);
    if (pool.length < 3) pool = pool.concat(c.deck.items.filter((x) => x.sv !== c.sv && !pool.some((p) => p.sv === x.sv)));
    if (pool.length < 3) pool = pool.concat([...CARDS.values()].filter((x) => x.sv !== c.sv && !pool.some((p) => p.sv === x.sv)));
    const opts = shuffle([c.sv].concat(shuffle(pool).slice(0, 3).map((x) => x.sv)));
    box.innerHTML = `
      <div class="q-label">${item.tries ? "Igen: " : ""}Lyssna och välj vad det betyder</div>
      <div class="big-play">
        <button class="icon-btn" type="button" data-say="${esc(c.en)}" aria-label="Lyssna">${ICON_PLAY}</button>
        <button class="icon-btn slow" type="button" data-say="${esc(c.en)}" data-slow="1" aria-label="Lyssna långsamt">🐢</button>
        <span class="muted">Tryck för att höra igen</span>
      </div>
      <div class="options">${opts.map((o, i) => `<button class="option" type="button" data-i="${i}" lang="sv">${esc(o)}</button>`).join("")}</div>
      <div id="sol"></div>
      <div class="btn-row" id="acts"></div>`;
    Speech.say(c.en);
    box.querySelectorAll(".option").forEach((b) => b.addEventListener("click", () => {
      const ok = opts[+b.dataset.i] === c.sv;
      box.querySelectorAll(".option").forEach((x) => { x.disabled = true; if (opts[+x.dataset.i] === c.sv) x.classList.add("correct"); });
      if (!ok) b.classList.add("wrong");
      $("#sol", box).innerHTML = `<div class="solution">${enSpan(c.en)}${svSpan(c.sv)}</div>${exampleHtml(c)}`;
      $("#acts", box).innerHTML = `<button class="btn" type="button" id="next">Nästa ▶</button>`;
      $("#next", box).addEventListener("click", () => answer(item, ok));
      $("#next", box).focus({ preventScroll: true });
    }));
  }

  /* Tangentbord (Chromebook): mellanslag vänder kortet, 1–4 väljer svar */
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "select" || tag === "textarea") return;
    if (e.key === " " && $("#flip:not(.flipped)")) { e.preventDefault(); $("#flip").click(); }
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 4) { const o = document.querySelectorAll(".options .option")[n - 1]; if (o && !o.disabled) { e.preventDefault(); o.click(); } }
  });

  /* ---------- Router ---------- */
  function route() {
    Speech.cancel();
    const [page, a, b] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    const nav = !page ? "idag" : (page === "lista" || page === "grupp") ? "listor" : page === "ova" ? (["repetera"].includes(a) ? "idag" : a === "svara" ? "mina" : "listor") : page;
    document.querySelectorAll("[data-nav]").forEach((el) => {
      const on = el.dataset.nav === nav;
      el.classList.toggle("active", on);
      if (on) el.setAttribute("aria-current", "page"); else el.removeAttribute("aria-current");
    });
    switch (page) {
      case "listor": pageLists(); break;
      case "grupp": pageGroup(a); break;
      case "lista": pageDeck(deckById(a)); break;
      case "mina": pageMine(); break;
      case "ova": pagePractice(a, b); break;
      default: pageToday();
    }
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  app.innerHTML = `<p class="muted center">Hämtar ord …</p>`;
  Promise.all([
    loadSister("st", "School Talk", "../js/data.js"),
    loadSister("oa", "Out and About", "../resa/js/data.js"),
    loadPictures("../bilder/js/data.js")
  ]).then(route);
})();
