/**
 * Surya S & Priya P — 5-Scene Wedding E-Invitation Controller
 * Handles config binding, IntersectionObserver scene reveals,
 * audio fade-in & mute toggle, petal bursts, and non-drifting countdown.
 */
(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const shell = document.getElementById("story-shell");
  const scenes = Array.from(document.querySelectorAll(".scene"));

  const bgAudio = document.getElementById("bg-audio");
  const exploreBtn = document.getElementById("explore-btn");

  let musicStarted = false;
  let musicStarting = false;
  let fadeFrameId = null;
  let countdownTimerId = null;

  /** Populate all Tamil + English text from js/config.js */
  function applyConfig() {
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el && val !== undefined && val !== null) el.textContent = val;
    };

    // Open Graph absolute URLs from config.meta.siteUrl
    if (cfg.meta?.siteUrl) {
      const baseUrl = cfg.meta.siteUrl.endsWith("/")
        ? cfg.meta.siteUrl
        : `${cfg.meta.siteUrl}/`;
      const ogUrlMeta = document.querySelector('meta[property="og:url"]');
      const ogImgMeta = document.querySelector('meta[property="og:image"]');
      if (ogUrlMeta) ogUrlMeta.setAttribute("content", baseUrl);
      if (ogImgMeta && cfg.meta.ogImage) {
        const imgPath = cfg.meta.ogImage.replace(/^\/+/, "");
        ogImgMeta.setAttribute("content", `${baseUrl}${imgPath}`);
      }
    }

    // Scene 1
    setText("s1-inv-ta", cfg.scene1?.invocationTa);
    setText("s1-inv-en", cfg.scene1?.invocationEn);
    setText("s1-kicker-ta", cfg.scene1?.kickerTa);
    setText("s1-kicker-en", cfg.scene1?.kickerEn);
    setText("s1-groom-ta", cfg.scene1?.groomTa);
    setText("s1-bride-ta", cfg.scene1?.brideTa);
    setText("s1-groom-en", cfg.scene1?.groomEn);
    setText("s1-bride-en", cfg.scene1?.brideEn);
    setText("s1-date-ta", cfg.scene1?.dateTextTa);
    setText("s1-date", cfg.scene1?.dateText);
    setText("s1-cta-ta", cfg.scene1?.ctaTa);
    setText("s1-cta-en", cfg.scene1?.ctaEn);

    // Scene 2
    setText("s2-badge-ta", cfg.scene2?.badgeTa);
    setText("s2-badge-en", cfg.scene2?.badgeEn);
    setText("s2-invite-ta", cfg.scene2?.inviteTa);
    setText("s2-invite-en", cfg.scene2?.inviteEn);
    setText("s2-groom-ta", cfg.scene1?.groomTa);
    setText("s2-bride-ta", cfg.scene1?.brideTa);
    setText("s2-groom-en", cfg.scene1?.groomEn);
    setText("s2-bride-en", cfg.scene1?.brideEn);

    // Scene 3
    setText("s3-day-ta", cfg.scene3?.dayTa);
    setText("s3-day-en", cfg.scene3?.dayEn);
    setText("s3-date-num", cfg.scene3?.dateNum);
    setText("s3-month-ta", cfg.scene3?.monthTa);
    setText("s3-month-en", cfg.scene3?.monthEn);
    setText("s3-muh-ta", cfg.scene3?.muhurthamTa);
    setText("s3-muh-en", cfg.scene3?.muhurthamEn);
    setText("s3-muh-time", cfg.scene3?.muhurthamTime);
    setText("s3-loc-ta", cfg.scene3?.locationTa);
    setText("s3-loc-en", cfg.scene3?.locationEn);

    const tamilCalEl = document.getElementById("s3-tamil-cal");
    if (tamilCalEl && cfg.scene3?.tamilCalendarDate) {
      tamilCalEl.textContent = cfg.scene3.tamilCalendarDate;
      tamilCalEl.hidden = false;
    }

    // Scene 4
    setText("s4-rec-ta", cfg.scene4?.receptionLabelTa);
    setText("s4-rec-en", cfg.scene4?.receptionLabelEn);
    setText("s4-rec-time-ta", cfg.scene4?.receptionDateTimeTa);
    setText("s4-rec-time", cfg.scene4?.receptionDateTime);
    setText("s4-venue-ta", cfg.scene4?.venueLabelTa);
    setText("s4-venue-en", cfg.scene4?.venueLabelEn);
    setText("s4-venue-name-ta", cfg.scene4?.venueNameTa);
    setText("s4-venue-name", cfg.scene4?.venueName);
    setText("s4-venue-addr-ta", cfg.scene4?.venueAddressTa);
    setText("s4-venue-addr", cfg.scene4?.venueAddress);
    setText("s4-map-ta", cfg.scene4?.mapLabelTa);
    setText("s4-map-en", cfg.scene4?.mapLabelEn);

    const mapLink = document.getElementById("map-link");
    if (mapLink && cfg.scene4?.mapUrl) {
      mapLink.href = cfg.scene4.mapUrl;
    }

    // Scene 5
    setText("s5-cd-ta", cfg.scene5?.countdownLabelTa);
    setText("s5-cd-en", cfg.scene5?.countdownLabelEn);
    setText("cd-days-ta", cfg.scene5?.units?.daysTa);
    setText("cd-days-en", cfg.scene5?.units?.daysEn);
    setText("cd-hours-ta", cfg.scene5?.units?.hoursTa);
    setText("cd-hours-en", cfg.scene5?.units?.hoursEn);
    setText("cd-mins-ta", cfg.scene5?.units?.minsTa);
    setText("cd-mins-en", cfg.scene5?.units?.minsEn);
    setText("cd-secs-ta", cfg.scene5?.units?.secsTa);
    setText("cd-secs-en", cfg.scene5?.units?.secsEn);
    setText("s5-passed-ta", cfg.scene5?.passedTa);
    setText("s5-passed-en", cfg.scene5?.passedEn);
    setText("s5-blessing-ta", cfg.scene5?.passedBlessingTa);
    setText("s5-blessing-en", cfg.scene5?.passedBlessingEn);
    setText("s5-closing-ta", cfg.scene5?.closingTaPrimary);
    setText("s5-closing-ta-body", cfg.scene5?.closingTaBody);
    setText("s5-closing-en1", cfg.scene5?.closingEn1);
    setText("s5-closing-en2", cfg.scene5?.closingEn2);
    setText("s5-closing-en3", cfg.scene5?.closingEn3);
    setText("s5-closing-end", cfg.scene5?.closingTaEnd);
    setText("s5-family-ta", cfg.scene5?.familyByTa);
    setText("s5-family-en", cfg.scene5?.familyByEn);
  }

  /** Start background audio loop (always on) and fade volume to targetVolume */
  function startMusicWithFade() {
    if (musicStarted || musicStarting || !bgAudio) return;
    musicStarting = true;

    const targetVol = cfg.audio?.targetVolume ?? 0.5;
    const fadeMs = cfg.audio?.fadeDurationMs ?? 2000;

    bgAudio.muted = false;
    try {
      bgAudio.volume = 0.15;
    } catch (_) {
      // iOS Safari treats audio.volume as read-only; playback still works
    }

    const onPlaySuccess = () => {
      musicStarting = false;
      musicStarted = true;

      // Skip volume ramp on platforms where volume is read-only (e.g. iOS)
      if (bgAudio.volume >= targetVol) return;

      const startTime = performance.now();
      function step(now) {
        if (bgAudio.paused) return;
        const progress = Math.min((now - startTime) / fadeMs, 1);
        try {
          bgAudio.volume = 0.15 + progress * (targetVol - 0.15);
        } catch (_) {
          return;
        }
        if (progress < 1) {
          fadeFrameId = requestAnimationFrame(step);
        }
      }
      fadeFrameId = requestAnimationFrame(step);
    };

    const onPlayFailure = () => {
      musicStarting = false;
      musicStarted = false;
    };

    const p = bgAudio.play();
    if (p && typeof p.then === "function") {
      p.then(onPlaySuccess, onPlayFailure);
    } else {
      onPlaySuccess();
    }
  }

  /* --- Intro Gate & Auto-Scroll State --- */
  let introFinished = !document.getElementById("intro-tpl") && !document.getElementById("intro");
  let activeSceneIndex = 0;
  let autoScrollPaused = false;
  let autoScrollTimerId = null;
  const AUTO_SCROLL_DELAY_MS = 6000;

  function clearAutoScroll() {
    if (autoScrollTimerId) {
      clearTimeout(autoScrollTimerId);
      autoScrollTimerId = null;
    }
  }

  function scheduleAutoScroll() {
    clearAutoScroll();
    if (!introFinished || autoScrollPaused || document.hidden) return;
    if (activeSceneIndex >= scenes.length - 1) return;

    autoScrollTimerId = setTimeout(() => {
      if (!introFinished || autoScrollPaused || document.hidden) return;
      const nextScene = scenes[activeSceneIndex + 1];
      if (nextScene) {
        nextScene.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
      }
    }, AUTO_SCROLL_DELAY_MS);
  }

  function pauseAutoScrollForReading() {
    if (autoScrollPaused) return;
    autoScrollPaused = true;
    clearAutoScroll();
  }

  function revealScene1() {
    introFinished = true;
    const first = scenes[0];
    if (!first) return;
    first.classList.add("is-in-view");
    requestAnimationFrame(() => {
      first.classList.add("is-revealed");
    });
    if (window.PetalCanvas?.startAmbientLoop) {
      window.PetalCanvas.startAmbientLoop();
    }
    scheduleAutoScroll();
  }

  /** Observe scenes to trigger entrance animations, update pulli dots, and pause off-screen */
  function setupSceneObserver() {
    const first = scenes[0];
    if (first && introFinished) {
      first.classList.add("is-revealed", "is-in-view");
      if (window.PetalCanvas?.startAmbientLoop) {
        window.PetalCanvas.startAmbientLoop();
      }
      scheduleAutoScroll();
    }

    if (!("IntersectionObserver" in window)) {
      scenes.forEach((s) => s.classList.add("is-revealed", "is-in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("is-in-view", entry.isIntersecting);
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            if (entry.target.id === "scene-1" && !introFinished) continue;
            const wasRevealed = entry.target.classList.contains("is-revealed");
            entry.target.classList.add("is-revealed");
            if (!wasRevealed && introFinished && window.PetalCanvas) {
              window.PetalCanvas.spawn(10, 0.5, 0.14);
            }
            activeSceneIndex = Math.max(0, scenes.indexOf(entry.target));
            scheduleAutoScroll();
          }
        }
      },
      { root: shell, threshold: [0.15, 0.45] }
    );

    scenes.forEach((scene) => observer.observe(scene));
  }

  /** Drift-free countdown aligned to wall clock; pauses when tab is hidden */
  function setupCountdown() {
    const grid = document.getElementById("countdown-grid");
    const passed = document.getElementById("countdown-passed");
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-mins");
    const secsEl = document.getElementById("cd-secs");

    const targetIso = cfg.scene5?.targetIso || "2026-12-13T04:00:00+05:30";
    const targetMs = new Date(targetIso).getTime();
    if (!Number.isFinite(targetMs)) return;

    const pad = (n) => String(n).padStart(2, "0");

    function update() {
      if (document.hidden) return;

      const diffMs = targetMs - Date.now();
      if (diffMs <= 0) {
        if (grid) grid.hidden = true;
        if (passed) passed.hidden = false;
        return;
      }

      const totalSecs = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSecs / 86400);
      const hours = Math.floor((totalSecs % 86400) / 3600);
      const mins = Math.floor((totalSecs % 3600) / 60);
      const secs = totalSecs % 60;

      if (daysEl) daysEl.textContent = pad(days);
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minsEl) minsEl.textContent = pad(mins);
      if (secsEl) secsEl.textContent = pad(secs);

      // Schedule next tick aligned to next second boundary (no drift)
      const msToNextSec = 1000 - (Date.now() % 1000) + 15;
      countdownTimerId = setTimeout(update, msToNextSec);
    }

    update();
    return update;
  }

  const refreshCountdown = setupCountdown();

  /** Pause animations, countdown, and audio when tab is hidden */
  document.addEventListener("visibilitychange", () => {
    const hidden = document.hidden;
    document.body.classList.toggle("is-paused", hidden);

    if (hidden) {
      clearAutoScroll();
      if (countdownTimerId) {
        clearTimeout(countdownTimerId);
        countdownTimerId = null;
      }
      if (bgAudio && musicStarted) bgAudio.pause();
    } else {
      scheduleAutoScroll();
      if (refreshCountdown) refreshCountdown();
      if (bgAudio && musicStarted) {
        const p = bgAudio.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
    }
  });

  // Pause auto-scroll when the guest touches/scrolls the page to read
  if (shell) {
    ["pointerdown", "touchstart", "wheel"].forEach((evt) => {
      shell.addEventListener(
        evt,
        (e) => {
          if (!introFinished) return;
          if (e.target.closest("#explore-btn")) return;
          pauseAutoScrollForReading();
        },
        { passive: true }
      );
    });
  }

  // Interactions
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      startMusicWithFade();
      if (window.PetalCanvas) window.PetalCanvas.spawn(22, 0.5, 0.35);
      const s2 = document.getElementById("scene-2");
      if (s2) {
        s2.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
      }
    });
  }

  applyConfig();
  setupSceneObserver();

  // 1. Try unmuted autoplay immediately and once audio can play (works on desktop
  //    browsers with high Media Engagement or when opened via user-activated nav).
  startMusicWithFade();
  if (bgAudio) {
    bgAudio.addEventListener("canplay", () => {
      if (!musicStarted) startMusicWithFade();
    }, { once: true });
  }

  // 2. Mobile & strict browsers block unmuted autoplay before a user gesture;
  //    unlock seamlessly on the very first tap/touchend/click/keypress anywhere.
  const unlockAudioOnce = () => {
    if (musicStarted) {
      ["pointerdown", "touchend", "click", "keydown"].forEach((evt) => {
        document.removeEventListener(evt, unlockAudioOnce, true);
      });
      return;
    }
    startMusicWithFade();
  };
  ["pointerdown", "touchend", "click", "keydown"].forEach((evt) => {
    document.addEventListener(evt, unlockAudioOnce, { capture: true, passive: true });
  });

  /* --- Intro Gate API --- */
  window.WeddingApp = {
    startMusicWithFade,
    revealScene1,
  };
})();
