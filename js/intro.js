/**
 * Peacock & Mandala Wedding Intro (~9s paced sequence)
 * Runs mandala, door-parting, peacock shimmer & Tamil grapheme reveal,
 * then hands off cleanly to Scene 1.
 */
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const tpl = document.getElementById("intro-tpl");
  const langGate = document.getElementById("lang-gate");
  const storyShell = document.getElementById("story-shell");
  const s1Heading = document.getElementById("s1-heading");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!tpl) return;

  let intro = null;
  let timers = [];
  let done = true;

  /** Preload intro gate, peacock art & Scene 1 cover image */
  function preloadImages() {
    [
      "assets/images/intro-gate.webp",
      "assets/images/intro-peacock-art.webp",
      "assets/images/scene-1-cover.webp",
    ].forEach((src) => {
      const img = new Image();
      img.src = src;
      if (typeof img.decode === "function") img.decode().catch(() => {});
    });
  }

  function play() {
    if (intro) intro.remove();
    timers.forEach(clearTimeout);
    timers = [];
    done = false;

    document.body.classList.add("is-intro-locked");
    if (storyShell) {
      storyShell.setAttribute("inert", "");
      storyShell.setAttribute("aria-hidden", "true");
    }

    intro = tpl.content.firstElementChild.cloneNode(true);
    document.body.appendChild(intro);

    const q = (s) => intro.querySelector(s);
    const txt = q(".txt");

    // Tamil title grapheme reveal (grouped by word so spacing & descenders stay clean)
    const words = "திருமண அழைப்பிதழ்".split(" ");
    let charIdx = 0;
    words.forEach((word) => {
      const wordSpan = document.createElement("span");
      wordSpan.className = "ta-word";
      let parts;
      try {
        parts = Array.from(new Intl.Segmenter("ta", { granularity: "grapheme" }).segment(word), (x) => x.segment);
      } catch (_) {
        parts = [word];
      }
      parts.forEach((c) => {
        const w = document.createElement("s");
        w.innerHTML = `<b style="--i:${charIdx}">${c}</b>`;
        wordSpan.appendChild(w);
        charIdx += 1;
      });
      q("#ta").appendChild(wordSpan);
    });

    // Jasmine garlands
    function strand(left, x, n, sz, dl) {
      const w = document.createElement("div");
      w.className = "gw";
      w.style.cssText = `${left ? "left:" : "right:"}${x}%;animation-delay:${dl}s`;
      const d = document.createElement("div");
      d.className = "gar";
      d.style.animationDelay = `${dl * 0.5}s`;
      for (let k = 0; k < n; k += 1) {
        const o = document.createElement("span");
        o.style.width = `${sz}px`;
        o.style.height = `${sz}px`;
        d.appendChild(o);
      }
      w.appendChild(d);
      intro.insertBefore(w, txt);
    }
    strand(1, 3, 16, 9, 1.4);
    strand(1, 9, 9, 7, 1.7);
    strand(1, 15, 5, 6, 2.0);
    strand(0, 3, 13, 9, 1.5);
    strand(0, 9, 7, 7, 1.8);
    strand(0, 15, 11, 6, 2.1);

    // Falling petals, feather-eye shimmer, golden dust
    if (!reducedMotion.matches) {
      for (let p = 0; p < 30; p += 1) {
        const e = document.createElement("span");
        e.className = "pt";
        const z = 7 + Math.random() * 8;
        const rose = p % 3 === 0;
        e.style.cssText = `left:${Math.random() * 100}%;width:${z}px;height:${z * 1.35}px;border-radius:${rose ? "60% 0 60% 0" : "50%"};background:${rose ? "#8a1a2c" : "#fffdf8"};box-shadow:0 0 0 1px ${rose ? "#5a0c18" : "#e3cfa5"};--dx:${Math.random() * 140 - 70}px;--r:${Math.random() * 720 - 360}deg;animation-duration:${5 + Math.random() * 3.5}s;animation-delay:${2.4 + Math.random() * 5}s`;
        intro.insertBefore(e, txt);
      }

      const fx = q("#fx");
      [
        [635, 790, 70],
        [632, 1365, 62],
        [782, 1402, 58],
        [727, 1492, 56],
        [603, 1495, 56],
        [410, 1405, 60],
        [487, 1527, 52],
        [620, 1618, 54],
        [368, 1538, 50],
        [700, 1230, 80],
      ].forEach((e, i) => {
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("class", "eg");
        c.setAttribute("cx", e[0]);
        c.setAttribute("cy", e[1]);
        c.setAttribute("r", e[2]);
        c.style.animationDelay = `${3.5 + i * 0.35 + Math.random() * 0.3}s`;
        c.style.animationDuration = `${2.2 + Math.random() * 1.2}s`;
        fx.appendChild(c);
      });

      for (let d = 0; d < 34; d += 1) {
        const e2 = document.createElement("span");
        e2.className = "dust";
        const z = 3 + Math.random() * 5;
        e2.style.cssText = `left:${8 + Math.random() * 84}%;width:${z}px;height:${z}px;--dx:${Math.random() * 80 - 40}px;animation-duration:${4.5 + Math.random() * 4}s;animation-delay:${2.8 + Math.random() * 4.5}s`;
        intro.insertBefore(e2, txt);
      }
    }

    // Sparkles
    [
      [16, 10],
      [84, 14],
      [10, 38],
      [90, 42],
      [20, 70],
      [82, 72],
      [50, 4],
    ].forEach((c, i) => {
      const e = document.createElement("span");
      e.className = "sp";
      e.style.cssText = `left:${c[0]}%;top:${c[1]}%;animation-delay:${5.2 + i * 0.3}s`;
      intro.insertBefore(e, txt);
    });

    const spBtn = q("#gate-sp-btn");
    const openGate = () => {
      if (intro.classList.contains("is-opened")) return;
      if (spBtn) spBtn.disabled = true;

      // Start music synchronously inside user tap so mobile & desktop allow it
      if (window.WeddingApp?.startMusicWithFade) {
        window.WeddingApp.startMusicWithFade();
      }

      intro.classList.add("is-opened");
      timers.push(setTimeout(() => q("#intro-scene").classList.add("up"), 5000));

      if (reducedMotion.matches) {
        timers.push(setTimeout(end, 450));
      } else {
        timers.push(setTimeout(end, 8800));
      }
    };

    if (spBtn) {
      spBtn.addEventListener("click", openGate);
    }
  }

  function end() {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    timers = [];

    if (intro) {
      intro.style.transition = "opacity .55s";
      intro.style.opacity = "0";
      const cur = intro;
      setTimeout(() => {
        cur.remove();
        document.body.classList.remove("is-intro-locked");
        if (storyShell) {
          storyShell.removeAttribute("inert");
          storyShell.removeAttribute("aria-hidden");
        }
        if (window.WeddingApp?.revealScene1) {
          window.WeddingApp.revealScene1();
        }
        if (s1Heading) {
          s1Heading.focus({ preventScroll: true });
        }
      }, 560);
    }
  }

  /** Wire the opening Tamil / English language chooser before the SP gate */
  function setupLangGate() {
    if (!langGate) return;
    const buttons = langGate.querySelectorAll("[data-choose-lang]");
    if (!buttons.length) return;

    let chosen = false;
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (chosen) return;
        chosen = true;

        const lang = btn.getAttribute("data-choose-lang") === "en" ? "en" : "ta";
        document.documentElement.dataset.lang = lang;
        document.documentElement.lang = lang;

        buttons.forEach((b) => {
          b.disabled = true;
        });

        // Unlock & fade in music on the user's very first tap
        if (window.WeddingApp?.startMusicWithFade) {
          window.WeddingApp.startMusicWithFade();
        }

        langGate.classList.add("is-leaving");
        const delay = reducedMotion.matches ? 40 : 380;
        setTimeout(() => {
          langGate.remove();
        }, delay);
      });
    });
  }

  preloadImages();
  setupLangGate();
  play();
})();
