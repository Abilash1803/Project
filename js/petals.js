/**
 * Shared Canvas Petal Particle System
 * Single small canvas, max 40 particles, single requestAnimationFrame loop.
 * Supports burst spawns + continuous ambient floral fall loop.
 * Automatically pauses when idle or when tab is hidden, and respects prefers-reduced-motion.
 */
(function () {
  "use strict";

  const MAX_PARTICLES = 40;
  const AMBIENT_CAP = 18;
  const COLORS = ["#F4A300", "#FBC02D", "#FFFDF5", "#F5E6C4", "#D97706"];

  const canvas = document.getElementById("petals-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const particles = [];
  let rafId = null;
  let lastTime = 0;
  let resizeTimerId = null;
  let ambientTimerId = null;
  let ambientActive = false;
  let viewWidth = 390;
  let viewHeight = 844;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewWidth = rect.width || 390;
    viewHeight = rect.height || 844;
    canvas.width = Math.max(1, Math.floor(viewWidth * dpr));
    canvas.height = Math.max(1, Math.floor(viewHeight * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function ensureLoop() {
    if (!rafId && particles.length > 0 && !document.hidden && !reducedMotion.matches) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  function spawn(count, originXRatio, originYRatio) {
    if (reducedMotion.matches || document.hidden) return;
    if (particles.length === 0) resize();

    const ox = (originXRatio ?? 0.5) * viewWidth;
    const oy = (originYRatio ?? 0.25) * viewHeight;

    const toAdd = Math.min(count, MAX_PARTICLES - particles.length);
    for (let i = 0; i < toAdd; i += 1) {
      particles.push({
        x: ox + (Math.random() - 0.5) * viewWidth * 0.65,
        y: oy + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 48,
        vy: 55 + Math.random() * 85,
        size: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 3.2,
        swayPhase: Math.random() * Math.PI * 2,
        color: COLORS[i % COLORS.length],
        alpha: 0.9,
      });
    }

    ensureLoop();
  }

  function spawnAmbientPetal() {
    if (!ambientActive || reducedMotion.matches || document.hidden) return;
    if (particles.length >= AMBIENT_CAP) return;
    if (particles.length === 0) resize();

    particles.push({
      x: Math.random() * viewWidth,
      y: -14,
      vx: (Math.random() - 0.5) * 18,
      vy: 42 + Math.random() * 48,
      size: 4.5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 2.2,
      swayPhase: Math.random() * Math.PI * 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: 0.85,
    });

    ensureLoop();
  }

  function startAmbientLoop() {
    if (reducedMotion.matches || ambientActive) return;
    ambientActive = true;
    resize();
    for (let i = 0; i < 6; i += 1) spawnAmbientPetal();
    ambientTimerId = setInterval(spawnAmbientPetal, 420);
  }

  function tick(now) {
    if (document.hidden || reducedMotion.matches) {
      rafId = null;
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    ctx.clearRect(0, 0, viewWidth, viewHeight);

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.swayPhase += dt * 3;
      p.x += (p.vx + Math.sin(p.swayPhase) * 26) * dt;
      p.y += p.vy * dt;
      p.rot += p.vRot * dt;

      if (p.y > viewHeight * 0.85) {
        p.alpha -= dt * 1.4;
      }

      if (p.y > viewHeight + 20 || p.alpha <= 0.02) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.55, p.size, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, viewWidth, viewHeight);
      rafId = null;
    }
  }

  window.addEventListener("resize", () => {
    if (particles.length === 0 && !ambientActive) return;
    if (resizeTimerId) clearTimeout(resizeTimerId);
    resizeTimerId = setTimeout(resize, 150);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (ambientTimerId) {
        clearInterval(ambientTimerId);
        ambientTimerId = null;
      }
    } else {
      if (ambientActive && !ambientTimerId) {
        ambientTimerId = setInterval(spawnAmbientPetal, 420);
      }
      ensureLoop();
    }
  });

  window.PetalCanvas = { spawn, startAmbientLoop };
})();
