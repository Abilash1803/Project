/**
 * Scene 6: Welcome Finale (Floral Mirror Zoom & Shimmer)
 * Adapted from Surya & Priya – Welcome.html to run seamlessly inside #scene-6
 * when the user scrolls past Scene 5.
 */
(function () {
  "use strict";

  const IW = 736;
  const IH = 1008;
  const scene = document.getElementById("scene-6");
  const cam = document.getElementById("s6-cam");
  const fx = document.getElementById("s6-fx");

  if (!scene || !cam || !fx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let zoomAnim = null;
  let hasPlayed = false;

  // Preload Scene 6 welcome image
  const preload = new Image();
  preload.src = "assets/images/scene-6-welcome.jpg";

  function pc(pts) {
    return pts
      .map((q) => `${((q[0] / IW) * 100).toFixed(2)}% ${((q[1] / IH) * 100).toFixed(2)}%`)
      .join(",");
  }

  function addLayer(poly, ox, oy, cls, delay) {
    const c = document.createElement("div");
    c.className = "s6-cl";
    c.style.clipPath = `polygon(${pc(poly)})`;

    const m = document.createElement("div");
    m.className = `s6-mv ${cls}`;
    m.style.transformOrigin = `${(ox / IW) * 100}% ${(oy / IH) * 100}%`;
    m.style.animationDelay = `${delay}s`;

    c.appendChild(m);
    fx.appendChild(c);
  }

  function buildEffects() {
    if (fx.childElementCount > 0) return;

    // Swaying floral clusters & palm leaf
    addLayer(
      [[25, 150], [370, 150], [372, 292], [300, 306], [215, 300], [135, 322], [128, 520], [30, 530]],
      300,
      292,
      "s6-fl",
      -1
    );
    addLayer([[170, 768], [560, 768], [560, 992], [170, 992]], 365, 790, "s6-fl", -2.5);
    addLayer(
      [[95, 728], [130, 705], [180, 688], [218, 684], [218, 840], [190, 832], [150, 803], [108, 756]],
      218,
      720,
      "s6-pl",
      0
    );

    // Swaying hanging tassels
    [
      [245, 378, 418, 382],
      [332, 378, 418, 382],
      [192, 398, 452, 402],
      [384, 398, 452, 402],
    ].forEach((t, i) => {
      addLayer(
        [[t[0] - 13, t[1]], [t[0] + 13, t[1]], [t[0] + 13, t[2]], [t[0] - 13, t[2]]],
        t[0],
        t[3],
        "s6-ts",
        -i * 0.8
      );
    });

    // Sparkles
    [
      [245, 396], [332, 396], [191, 436], [384, 436], [300, 300], [405, 303],
      [117, 513], [453, 508], [140, 262], [190, 250], [238, 296], [385, 842],
      [470, 828], [330, 818], [425, 800], [457, 430], [118, 742], [60, 240],
    ].forEach((s, i) => {
      const e = document.createElement("i");
      e.className = "s6-sp";
      e.style.left = `${(s[0] / IW) * 100}%`;
      e.style.top = `${(s[1] / IH) * 100}%`;
      e.style.animationDelay = `${((i * 0.37) % 2.6) + 0.5}s`;
      fx.appendChild(e);
    });

    // Glints across the mirror
    for (let i = 0; i < 16; i += 1) {
      const g = document.createElement("i");
      g.className = "s6-gl";
      g.style.left = `${Math.random() * 90}%`;
      g.style.top = `${35 + Math.random() * 19}%`;
      g.style.width = `${2 + Math.random() * 3}%`;
      g.style.animationDelay = `${Math.random() * 3}s`;
      fx.appendChild(g);
    }
  }

  function layoutCam() {
    const vw = scene.clientWidth || window.innerWidth;
    const vh = scene.clientHeight || window.innerHeight;
    // Use cover scaling (against 94% height so the bottom 6% watermark stays off-screen)
    const scaleCover = Math.max(vw / IW, vh / (IH * 0.94));
    const W = IW * scaleCover;
    const H = IH * scaleCover;
    // Focus horizontally around the easel (x ~ 39% of image) so it's centered on mobile
    const cx = Math.min(0, Math.max(vw - W, vw * 0.5 - W * 0.39));
    const cy = 0;

    cam.style.left = `${cx}px`;
    cam.style.top = `${cy}px`;
    cam.style.width = `${W}px`;
    cam.style.height = `${H}px`;

    const Z = Math.max(1.18, Math.min((0.96 * vw) / (0.52 * W), (0.88 * vh) / (0.58 * H), 2.15));
    const px = 0.392 * W * Z;
    const py = 0.54 * H * Z;
    const tx = vw / 2 - cx - px;
    const ty = vh * 0.48 - cy - py;
    return `translate(${tx}px,${ty}px) scale(${Z})`;
  }

  function playZoom() {
    const endTransform = layoutCam();
    if (zoomAnim) {
      zoomAnim.cancel();
      zoomAnim = null;
    }

    if (reducedMotion.matches || typeof cam.animate !== "function") {
      cam.style.transform = endTransform;
      return;
    }

    cam.style.transform = "translate(0px,0px) scale(1)";
    zoomAnim = cam.animate(
      [
        { transform: "translate(0,0) scale(1)" },
        { transform: "translate(0,0) scale(1)", offset: 0.05 },
        { transform: endTransform },
      ],
      {
        duration: 7200,
        delay: 400,
        easing: "cubic-bezier(.45,.05,.2,1)",
        fill: "both",
      }
    );
  }

  function startIfRevealed() {
    if (!hasPlayed && scene.classList.contains("is-revealed")) {
      hasPlayed = true;
      buildEffects();
      playZoom();
    }
  }

  buildEffects();
  layoutCam();
  startIfRevealed();

  // Trigger zoom & text reveal the moment Scene 6 enters view
  const observer = new MutationObserver(() => {
    startIfRevealed();
  });
  observer.observe(scene, { attributes: true, attributeFilter: ["class"] });

  window.addEventListener("resize", () => {
    const endTransform = layoutCam();
    if (hasPlayed && (reducedMotion.matches || !zoomAnim)) {
      cam.style.transform = endTransform;
    }
  });
})();
