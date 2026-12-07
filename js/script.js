/* =========================================================================
   WEDDING INVITATION - BEHAVIOUR
   All the logic lives here. Content/text lives in js/config.js instead.
   ========================================================================= */
(function () {
  "use strict";

  const CONFIG = window.WEDDING_CONFIG;
  const appFrame = document.getElementById("appFrame");

  /* ----------------------------------------------------------------
     Dancing Script's own "&" glyph is a stylized loop that doesn't read
     clearly as an ampersand - this swaps every "&" in a piece of text
     for one wrapped in .amp, which forces a plain, ordinary ampersand
     (see .amp in style.css). Only used for text rendered in script-font
     headings (ceremony names, the footer host name) - normal body-text
     lines (family details, footer name lists) already show a perfectly
     fine ampersand in their own font, so leave those alone rather than
     make "&" stand out bold/mismatched among them.
     ---------------------------------------------------------------- */
  function styledAmpersand(text) {
    return String(text).replace(/&/g, '<span class="amp">&</span>');
  }

  /* ----------------------------------------------------------------
     Small helper: fill every [data-bind="path.to.value"] element with
     the matching value from CONFIG.
     ---------------------------------------------------------------- */
  function bindText(root, data) {
    root.querySelectorAll("[data-bind]").forEach((el) => {
      const path = el.getAttribute("data-bind");
      const value = path.split(".").reduce((o, k) => (o ? o[k] : undefined), data);
      if (value !== undefined && value !== null) el.textContent = value;
    });
  }
  bindText(document, CONFIG);

  // invitation lines on the family page ("&" kept upright & clear)
  (function renderHostInvitation() {
    const h = CONFIG.hostInvitation;
    if (!h) return;
    const amp = (t) => String(t).replace(/&/g, '<span class="amp-upright">&amp;</span>');
    const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
    set("hostIntro", amp(h.intro || ""));
    set("hostNames", (h.hosts || []).map((n) => `<p>${styledAmpersand(n)}</p>`).join(""));
    set("hostRequest", amp(h.request || ""));
  })();

  // The grandparent lines ("(Grandson of ... & Late Smt. ...)") are
  // italic (.couple-grandparent), and Cormorant Garamond's italic "&" is
  // a swash form that doesn't read clearly either - just cancel the
  // italic on the ampersand (.amp-upright), not swap fonts like
  // styledAmpersand does, so it stays the same weight as the text
  // around it instead of reading bold.
  ["families.groomGrandparents", "families.brideGrandparents"].forEach((path) => {
    const el = document.querySelector(`[data-bind="${path}"]`);
    if (el) el.innerHTML = el.textContent.replace(/&/g, '<span class="amp-upright">&</span>');
  });

  /* ----------------------------------------------------------------
     Floating petals
     ---------------------------------------------------------------- */
  function spawnPetals() {
    const layer = document.getElementById("petalLayer");
    const count = window.innerWidth < 420 ? 14 : 20;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("div");
      p.className = "petal";
      const left = Math.random() * 100;
      const duration = 9 + Math.random() * 10;
      const delay = -Math.random() * duration;
      const drift = (Math.random() * 60 - 30).toFixed(0) + "px";
      const scale = (0.6 + Math.random() * 0.9).toFixed(2);
      p.style.left = left + "%";
      p.style.animationDuration = duration + "s";
      p.style.animationDelay = delay + "s";
      p.style.setProperty("--drift", drift);
      p.style.transform = `scale(${scale})`;
      layer.appendChild(p);
    }
  }
  spawnPetals();

  /* ----------------------------------------------------------------
     Cover -> Name splash -> Main content sequence
     ---------------------------------------------------------------- */
  const cover = document.getElementById("cover");
  const sealBtn = document.getElementById("sealBtn");
  const nameSplash = document.getElementById("nameSplash");

  // "Tap to Reveal" sits on the arch's dome and gently glows in and out.
  // Driven from JavaScript (not a CSS animation) so it still moves when the
  // phone asks for reduced motion / battery saver.
  (function glowSealText() {
    const text = sealBtn && sealBtn.querySelector(".seal-ring-text");
    if (!text) return;
    function frame(now) {
      if (sealBtn.classList.contains("is-cracking")) return; // reveal animation takes over
      requestAnimationFrame(frame);
      const t = (Math.sin(now / 700) + 1) / 2; // 0..1, about every 4.4s
      text.style.opacity = String(0.55 + 0.45 * t);
    }
    requestAnimationFrame(frame);
  })();

  function burstSparks(originEl) {
    const rect = originEl.getBoundingClientRect();
    const frameRect = appFrame.getBoundingClientRect();
    const cx = rect.left + rect.width / 2 - frameRect.left;
    const cy = rect.top + rect.height / 2 - frameRect.top;
    for (let i = 0; i < 14; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
      const dist = 60 + Math.random() * 50;
      s.style.setProperty("--sx", Math.cos(angle) * dist + "px");
      s.style.setProperty("--sy", Math.sin(angle) * dist + "px");
      s.style.left = cx + "px";
      s.style.top = cy + "px";
      appFrame.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    }
  }

  /* ----------------------------------------------------------------
     Background music - shared play/pause so the seal-tap (a real user
     gesture, which browsers allow to start audio) can turn the music on
     by default, while the floating button can still toggle it afterwards
     ---------------------------------------------------------------- */
  let musicPlaying = false;
  function setMusicButtonState(playing) {
    const btn = document.getElementById("audioToggle");
    if (!btn) return;
    btn.classList.toggle("is-muted", !playing);
    btn.setAttribute("aria-pressed", playing ? "true" : "false");
  }
  function playMusic() {
    const audio = document.getElementById("bgAudio");
    if (!audio || musicPlaying) return;
    audio.play().then(() => {
      musicPlaying = true;
      setMusicButtonState(true);
    }).catch(() => {
      // Autoplay blocked, or no music file yet - fail silently; the
      // floating button still lets a visitor start it manually.
      setMusicButtonState(false);
    });
  }
  function pauseMusic() {
    const audio = document.getElementById("bgAudio");
    if (!audio) return;
    audio.pause();
    musicPlaying = false;
    setMusicButtonState(false);
  }

  let revealed = false;
  function revealInvitation() {
    if (revealed) return;
    revealed = true;

    // this tap is a genuine user gesture, so it's allowed to start audio
    // playback even under strict autoplay policies - this is what makes
    // the music "on by default" without the visitor tapping a second button
    playMusic();

    sealBtn.classList.add("is-cracking");
    burstSparks(sealBtn);

    setTimeout(() => {
      cover.classList.add("is-hiding");
      setTimeout(() => {
        cover.setAttribute("hidden", "");
        nameSplash.hidden = false;

        setTimeout(() => {
          nameSplash.classList.add("is-hiding");
          setTimeout(() => {
            nameSplash.setAttribute("hidden", "");
            appFrame.classList.remove("locked");
            initScrollReveal();
          }, 650);
        }, 2200);
      }, 700);
    }, 550);
  }

  sealBtn.addEventListener("click", revealInvitation);

  /* ----------------------------------------------------------------
     Scroll reveal for sections (runs once the invitation is open)
     ---------------------------------------------------------------- */
  let scrollRevealStarted = false;
  function initScrollReveal() {
    if (scrollRevealStarted) return;
    scrollRevealStarted = true;

    const sections = document.querySelectorAll(".section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      // a small, fixed threshold (rather than a larger fraction like the
      // ~0.18 this used before) - .ceremonies-section is much taller than
      // the viewport now that it holds 7 photo cards, so a bigger ratio
      // threshold could need more of it visible than the viewport can
      // ever show at once, which would silently never fire and leave the
      // whole section stuck invisible (opacity:0) while scrolling through it
      { root: appFrame, threshold: 0.05 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  /* ----------------------------------------------------------------
     Countdown timer
     ---------------------------------------------------------------- */
  function startCountdown() {
    const target = new Date(CONFIG.weddingDate).getTime();
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-mins");
    const secsEl = document.getElementById("cd-secs");
    if (!daysEl || isNaN(target)) return;

    function pad(n) { return String(n).padStart(2, "0"); }

    function tick() {
      let diff = target - Date.now();
      if (diff < 0) diff = 0;
      const days = Math.floor(diff / 86400000);
      diff -= days * 86400000;
      const hours = Math.floor(diff / 3600000);
      diff -= hours * 3600000;
      const mins = Math.floor(diff / 60000);
      diff -= mins * 60000;
      const secs = Math.floor(diff / 1000);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(mins);
      secsEl.textContent = pad(secs);
    }
    tick();
    setInterval(tick, 1000);
  }
  startCountdown();

  /* ----------------------------------------------------------------
     Gallery
     ---------------------------------------------------------------- */
  // Polaroid stack: the photos lie in a loose pile of polaroids. Every few
  // seconds the top one is flicked off and slides to the back of the pile;
  // a tap or a swipe (either way) flicks it immediately. The timing is all
  // JS (setTimeout) with plain CSS transitions, so it keeps working when a
  // phone has battery saver / reduce motion on.
  function initPolaroidDeck() {
    const photos = CONFIG.gallery || [];
    const deck = document.getElementById("polaroidDeck");
    const dotsEl = document.getElementById("polaroidDots");
    const captionEl = document.getElementById("galleryCaption");
    if (captionEl && CONFIG.galleryCaption) captionEl.textContent = CONFIG.galleryCaption;
    if (!deck || !photos.length) return;

    const names = `${CONFIG.couple.groom} & ${CONFIG.couple.bride}`;
    const tilts = photos.map((_, i) => [-7, 5, -3, 8, -5, 3, -8, 6][i % 8]);
    const cards = photos.map((p, i) => {
      const el = document.createElement("figure");
      el.className = "polaroid";
      el.innerHTML = `<span class="polaroid-tape" aria-hidden="true"></span>
        <div class="polaroid-photo"><img src="${p.img}" alt="${i === 0 ? names : ""}" ${i < 2 ? "" : 'loading="lazy"'} decoding="async" draggable="false"></div>
        <figcaption class="polaroid-caption">${p.caption || names}</figcaption>`;
      deck.appendChild(el);
      return el;
    });
    if (dotsEl) dotsEl.innerHTML = photos.map(() => "<span></span>").join("");
    const dots = dotsEl ? [...dotsEl.children] : [];

    let order = cards.map((_, i) => i); // order[0] is the card on top
    let busy = false;

    function layout() {
      order.forEach((ci, pos) => {
        const el = cards[ci];
        el.style.zIndex = String(cards.length - pos);
        if (el.classList.contains("is-flying")) return;
        // the top card sits nearly straight, the rest peek out at their tilt
        const tilt = pos === 0 ? tilts[ci] * 0.35 : tilts[ci];
        const drop = Math.min(pos, 3) * 4;
        el.style.transform = `translate3d(0, ${drop}px, 0) rotate(${tilt}deg)`;
        el.style.opacity = pos > 4 ? "0" : "1";
      });
      dots.forEach((d, i) => d.classList.toggle("is-active", i === order[0]));
    }

    function next(dir = 1) {
      if (busy) return;
      busy = true;
      const ci = order[0];
      const el = cards[ci];
      el.classList.add("is-flying");
      el.style.transform = `translate3d(${dir * 125}%, -30px, 0) rotate(${dir * 22}deg)`;
      setTimeout(() => {
        order = order.slice(1).concat(ci);
        el.classList.remove("is-flying");
        layout();
        setTimeout(() => { busy = false; }, 80);
      }, 520);
      schedule();
    }

    // autoplay, paused while the section is off-screen or the tab is hidden
    const DELAY = 3400;
    let timer = 0, visible = false;
    function schedule() {
      clearTimeout(timer);
      if (visible && !document.hidden) timer = setTimeout(() => next(1), DELAY);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => { visible = es[0].isIntersecting; schedule(); }, { threshold: 0.3 }).observe(deck);
    } else { visible = true; schedule(); }
    document.addEventListener("visibilitychange", schedule);

    // drag / swipe the top card; a short tap just flicks it
    let startX = 0, startY = 0, dx = 0, dragging = false;
    deck.addEventListener("pointerdown", (e) => {
      if (busy) return;
      dragging = true; startX = e.clientX; startY = e.clientY; dx = 0;
      cards[order[0]].classList.add("is-dragging");
      clearTimeout(timer);
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      cards[order[0]].style.transform = `translate3d(${dx}px, 0, 0) rotate(${dx / 14}deg)`;
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      cards[order[0]].classList.remove("is-dragging");
      if (Math.abs(dx) > 50) next(dx > 0 ? 1 : -1);
      else if (Math.abs(dx) < 6) next(1);
      else { layout(); schedule(); }
    }
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    deck.tabIndex = 0;
    deck.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") { e.preventDefault(); next(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); next(-1); }
    });

    layout();
  }
  initPolaroidDeck();

  /* ----------------------------------------------------------------
     Embedded Google Maps iframes (venue + Manglik) capture touch-drag
     for panning the map itself, which silently "eats" a visitor's
     scroll gesture on a phone - it feels like the page has stopped
     scrolling/loading right at the map. A transparent guard button sits
     on top of every map until it's explicitly tapped once, so a normal
     swipe over that area keeps scrolling the page like everything else;
     only a real tap unlocks the map underneath for panning/zooming.
     ---------------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    const guard = e.target.closest(".map-tap-guard");
    if (guard) guard.remove();
  });

  /* ----------------------------------------------------------------
     Venue map + directions
     ---------------------------------------------------------------- */
  function renderVenue() {
    const map = document.getElementById("venueMap");
    const dirBtn = document.getElementById("directionsBtn");
    const venue = CONFIG.venue || {};
    const query = venue.mapQuery || venue.address;
    if (map) map.src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
    if (dirBtn) {
      dirBtn.href = venue.directionsUrl
        || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
    }
  }
  renderVenue();

  /* ----------------------------------------------------------------
     Ceremony cards - jharokha (arched window) design, drawn entirely in
     code: each ceremony picks a `palette` (colours, see .rite--* in
     style.css) and a `motif` (an SVG below) in config.js.
     ---------------------------------------------------------------- */
  const RITE_MOTIFS = {
    // royal turban (safa) with a jewelled brooch and kalgi plume - Ghudchadi
    safa: `<svg viewBox="0 0 80 80" fill="none">
      <path d="M44 22c6-12 16-16 22-14-6 2-11 7-13 14" stroke="#F4D06F" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M50 22c4-8 10-11 15-11" stroke="#FFF1C9" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>
      <path d="M14 52c0-17 11-29 26-29s26 12 26 29z" fill="#E86A3A"/>
      <path d="M14 52c4-9 14-15 26-15s22 6 26 15" stroke="#F4D06F" stroke-width="2"/>
      <path d="M17 44c6-7 14-11 23-11s17 4 23 11" stroke="#FFD9B8" stroke-width="1.4" opacity=".75"/>
      <path d="M22 35c5-4 11-6 18-6s13 2 18 6" stroke="#F4D06F" stroke-width="1.4" opacity=".8"/>
      <path d="M12 52h56v6c0 2-2 4-4 4H16c-2 0-4-2-4-4z" fill="#C1440E"/>
      <path d="M12 55h56" stroke="#F4D06F" stroke-width="1.6" stroke-dasharray="2 3"/>
      <circle cx="40" cy="36" r="5.5" fill="#F4D06F"/>
      <circle cx="40" cy="36" r="2.6" fill="#2A9D8F"/>
      <path d="M40 41.5v9" stroke="#F4D06F" stroke-width="1.4"/>
      <circle cx="40" cy="52" r="1.8" fill="#FFF1C9"/>
    </svg>`,
    // marigold bloom with leaves - Haldi
    marigold: `<svg viewBox="0 0 80 80" fill="none">
      <path d="M40 62c-8 6-18 6-24 2 6-6 16-7 24-2zM40 62c8 6 18 6 24 2-6-6-16-7-24-2z" fill="#2A9D8F"/>
      <g>${[0,30,60,90,120,150,180,210,240,270,300,330].map((r, i) =>
        `<ellipse cx="40" cy="20" rx="6" ry="14" fill="${i % 2 ? "#F7B538" : "#FFD873"}" transform="rotate(${r} 40 36)"/>`).join("")}</g>
      <g>${[15,75,135,195,255,315].map((r) =>
        `<ellipse cx="40" cy="27" rx="4.5" ry="9" fill="#F28C28" transform="rotate(${r} 40 36)"/>`).join("")}</g>
      <circle cx="40" cy="36" r="7" fill="#C1440E"/>
      <circle cx="40" cy="36" r="3.5" fill="#FFD873"/>
    </svg>`,
    // two rings, one with a solitaire, and sparkles - Cocktail & Ring Ceremony
    rings: `<svg viewBox="0 0 80 80" fill="none">
      <circle cx="31" cy="48" r="15" stroke="#F4D06F" stroke-width="4"/>
      <circle cx="31" cy="48" r="15" stroke="#FFF1C9" stroke-width="1" opacity=".6"/>
      <circle cx="50" cy="46" r="15" stroke="#E8C874" stroke-width="4"/>
      <path d="M44 31l6-8 6 8-6 5z" fill="#E6F7F4" stroke="#F4D06F" stroke-width="1.4"/>
      <path d="M44 31h12" stroke="#F4D06F" stroke-width="1"/>
      <path d="M16 18l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" fill="#FFF1C9"/>
      <path d="M66 14l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="#FFF1C9"/>
      <path d="M68 62l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="#FFF1C9"/>
    </svg>`,
    // havan kund with the sacred fire - Pheras
    agni: `<svg viewBox="0 0 80 80" fill="none">
      <path d="M40 54c-10 0-15-7-15-15 0-8 5-13 8-18 0 4 1 6 4 8 0-7 3-12 8-16 1 8 7 13 7 21 0 11-6 20-12 20z" fill="#F28C28"/>
      <path d="M40 50c-5 0-7.5-3.5-7.5-7.5 0-4 2.4-7 4-9.6.4 2 1 3.4 2.4 4.2.4-3.4 1.6-6.2 4-8.2 1 4.2 3.6 7.2 3.6 11.4 0 5.6-3 9.7-6.5 9.7z" fill="#FFD873"/>
      <path d="M18 56h44l-5 12H23z" fill="#B9862B"/>
      <path d="M14 52h52v5H14z" fill="#E8C874"/>
      <path d="M23 62h34" stroke="#8A5A1E" stroke-width="1.4" stroke-dasharray="3 3"/>
      <circle cx="18" cy="49" r="2.4" fill="#C1440E"/><circle cx="62" cy="49" r="2.4" fill="#C1440E"/>
    </svg>`,
    // flower garland (varmala) - Reception & Jaimala
    varmala: `<svg viewBox="0 0 80 80" fill="none">
      ${Array.from({ length: 15 }, (_, i) => {
        const t = Math.PI * (i / 14);
        const x = 40 - 26 * Math.cos(t), y = 14 + 40 * Math.sin(t);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.6" fill="${["#F4D06F", "#E86A3A", "#FFF1C9"][i % 3]}" stroke="#B9862B" stroke-width=".6"/>`;
      }).join("")}
      <path d="M40 58v10" stroke="#F4D06F" stroke-width="2"/>
      <path d="M36 68h8l-4 7z" fill="#E86A3A"/>
      <circle cx="40" cy="58" r="5" fill="#2A9D8F" stroke="#F4D06F" stroke-width="1.2"/>
    </svg>`,
    // bridal doli (palanquin) - Vidai
    doli: `<svg viewBox="0 0 80 80" fill="none">
      <path d="M4 50h72" stroke="#B9862B" stroke-width="3" stroke-linecap="round"/>
      <path d="M24 26c0-9 7-14 16-14s16 5 16 14z" fill="#E8C874" stroke="#B9862B" stroke-width="1.2"/>
      <path d="M40 8v4" stroke="#B9862B" stroke-width="1.6"/><circle cx="40" cy="7" r="2" fill="#E86A3A"/>
      <path d="M22 26h36v4H22z" fill="#B9862B"/>
      <path d="M24 30h32v26H24z" fill="#0F6B5C"/>
      <path d="M24 30c4 10 4 18 0 26M56 30c-4 10-4 18 0 26" fill="#F4A9A0" stroke="#E86A3A" stroke-width="1"/>
      <path d="M34 30c2 8 2 18 0 26h12c-2-8-2-18 0-26z" fill="#E86A3A" opacity=".9"/>
      <path d="M22 56h36v4H22z" fill="#B9862B"/>
      <path d="M28 60v6M52 60v6" stroke="#B9862B" stroke-width="2"/>
    </svg>`
  };

  // a small gold ornament used as the divider under each ceremony name
  const RITE_DIVIDER = `<svg class="rite-divider" viewBox="0 0 120 12" aria-hidden="true">
    <path d="M2 6h44M74 6h44" stroke="currentColor" stroke-width="1"/>
    <path d="M60 1l5 5-5 5-5-5z" fill="currentColor"/>
    <circle cx="50" cy="6" r="1.6" fill="currentColor"/><circle cx="70" cy="6" r="1.6" fill="currentColor"/>
  </svg>`;

  function renderCeremonies() {
    const list = document.getElementById("ceremonyList");
    if (!list) return;
    list.innerHTML = CONFIG.ceremonies
      .map((c, i) => {
        const rows = c.schedule
          ? `<div class="rite-schedule">${c.schedule
              .map((s) => `<p class="rite-row"><span>${s.label}</span><i></i><span>${s.time}</span></p>`)
              .join("")}</div>`
          : c.time
          ? `<p class="rite-time">${c.time}</p>`
          : "";
        return `
        <article class="rite rite--${c.palette}">
          <span class="rite-no" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
          <div class="rite-arch">
            <div class="rite-motif" aria-hidden="true">${RITE_MOTIFS[c.motif] || ""}</div>
            <h3 class="rite-name script">${styledAmpersand(c.name)}</h3>
            ${c.subtitle ? `<p class="rite-subtitle">${c.subtitle}</p>` : ""}
            ${RITE_DIVIDER}
            <p class="rite-date">${c.date}</p>
            ${rows}
            ${c.themeLabel ? `<p class="rite-theme"><small>${c.themeLabelHeading || "Theme"}</small>${c.themeLabel}</p>` : ""}
            ${c.venue ? `<p class="rite-venue"><small>Venue</small>${c.venue}</p>` : ""}
          </div>
        </article>`;
      })
      .join("");
  }
  renderCeremonies();

  /* ----------------------------------------------------------------
     Footer blocks (RSVP / Awaiting Eyes / Compliments / Invitation host)
     ---------------------------------------------------------------- */
  function renderFooter() {
    const footer = (CONFIG.footer) || {};

    function setText(id, text) {
      const el = document.getElementById(id);
      if (el && text) el.textContent = text;
    }
    // like setText, but for the one field (the host name) that's in
    // script-font and needs its "&" (if any) swapped via styledAmpersand
    function setHtml(id, html) {
      const el = document.getElementById(id);
      if (el && html) el.innerHTML = html;
    }
    function renderNames(id, names) {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = (names || []).map((n) => `<li>${n}</li>`).join("");
    }
    function renderLines(id, lines) {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = (lines || []).map((l) => `<p>${l}</p>`).join("");
    }
    function mobilesText(mobiles) {
      if (!mobiles || !mobiles.length) return "";
      return (mobiles.length > 1 ? "Mob : " : "Mob : ") + mobiles.join(", ");
    }

    const childRequest = footer.childRequest;
    if (childRequest) {
      document.getElementById("childRequestBlock").hidden = false;
      setText("childRequestTitle", childRequest.title);
      setHtml("childRequestMessage", styledAmpersand(childRequest.message));
      setHtml("childRequestNames", styledAmpersand(childRequest.names));
    }

    const rsvp = footer.rsvp || {};
    setText("rsvpTitle", rsvp.title);
    renderNames("rsvpNames", rsvp.names);
    setText("rsvpMobiles", mobilesText(rsvp.mobiles));

    const awaiting = footer.awaitingEyes || {};
    setText("awaitingTitle", awaiting.title);
    renderNames("awaitingNames", awaiting.names);

    const compliments = footer.compliments || {};
    setText("complimentsTitle", compliments.title);
    renderLines("complimentsLines", compliments.lines);

    const firm = footer.firm || {};
    setText("firmTitle", firm.title);
    renderLines("firmLines", firm.lines);
  }
  renderFooter();

  /* ----------------------------------------------------------------
     Audio toggle
     ---------------------------------------------------------------- */
  function initAudio() {
    const btn = document.getElementById("audioToggle");
    const audio = document.getElementById("bgAudio");
    if (!btn || !audio) return;
    if (CONFIG.audio && CONFIG.audio.src) audio.src = CONFIG.audio.src;

    setMusicButtonState(false);
    btn.addEventListener("click", () => {
      if (musicPlaying) pauseMusic();
      else playMusic();
    });
  }
  initAudio();

})();
