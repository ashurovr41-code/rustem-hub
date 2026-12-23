/* Bosh ekran: oltin zarrachalar («AI» effekti).
   Zarrachalar sokin suzadi, vaqti-vaqti bilan sakkiz qirrali girih yulduziga yig'ilib, yana tarqaladi.
   Telefonda zarrachalar kam, ekrandan chiqqanda va «harakatni kamaytirish» yoqilganda to'xtaydi. */
(function () {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const hero = canvas.parentElement;
  const glow = document.getElementById("heroGlow");
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = matchMedia("(max-width: 700px)").matches;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const N = reduce ? 0 : small ? 70 : 150;
  let W = 0, H = 0, parts = [], running = false, visible = true, t0 = performance.now();
  let mouse = { x: -9999, y: -9999 };

  function resize() {
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  /* Sakkiz qirrali yulduz (ikki kvadratning ustma-ust qo'yilishi) konturidagi nuqtalar */
  function starPoints(n, cx, cy, R) {
    const pts = [];
    const corners = [];
    for (let k = 0; k < 16; k++) {
      const a = (Math.PI / 8) * k - Math.PI / 2;
      const r = k % 2 === 0 ? R : R * 0.62;
      corners.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    for (let i = 0; i < n; i++) {
      const f = (i / n) * 16, k = Math.floor(f), u = f - k;
      const p = corners[k], q = corners[(k + 1) % 16];
      pts.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]);
    }
    return pts;
  }

  function init() {
    parts = [];
    for (let i = 0; i < N; i++) {
      parts.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.15, vy: -0.08 - Math.random() * 0.25,
        r: 0.6 + Math.random() * 1.8, a: 0.25 + Math.random() * 0.6,
        tw: Math.random() * Math.PI * 2, tx: 0, ty: 0
      });
    }
  }

  function frame(now) {
    if (!running) return;
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    // 14 soniyalik sikl: 0–7 erkin, 7–10 yulduzga yig'ilish, 10–11.5 ushlab turish, keyin tarqalish
    const cyc = t % 14;
    const form = cyc > 7 && cyc < 11.5 ? Math.min(1, (cyc - 7) / 3) : 0;
    const cx = W > 900 ? W * 0.74 : W * 0.5, cy = W > 900 ? H * 0.36 : H * 0.2;
    const R = Math.min(W, H) * (W > 900 ? 0.16 : 0.13);
    if (form > 0 && !parts.targets) {
      const pts = starPoints(parts.length, cx, cy, R);
      parts.forEach((p, i) => { p.tx = pts[i][0]; p.ty = pts[i][1]; });
      parts.targets = true;
    }
    if (form === 0) parts.targets = false;

    for (const p of parts) {
      if (form > 0) {
        const e = form * form * (3 - 2 * form);
        p.x += (p.tx - p.x) * 0.06 * e;
        p.y += (p.ty - p.y) * 0.06 * e;
      } else {
        p.x += p.vx; p.y += p.vy;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { p.x += dx * 0.012; p.y += dy * 0.012; }
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
      }
      const tw = 0.6 + 0.4 * Math.sin(t * 2 + p.tw);
      const alpha = p.a * tw * (form > 0 ? 0.7 + 0.3 * form : 1);
      ctx.beginPath();
      ctx.fillStyle = `rgba(232,200,128,${alpha})`;
      ctx.shadowColor = "rgba(227,194,122,.9)";
      ctx.shadowBlur = 8;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    // yulduz shakllanganda nozik bog'lovchi chiziqlar
    if (form > 0.6) {
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(227,194,122,${(form - 0.6) * 0.5})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      for (let i = 0; i < parts.length; i += 3) {
        const p = parts[i], q = parts[(i + 3) % parts.length];
        ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
      }
      ctx.stroke();
    }
    requestAnimationFrame(frame);
  }

  function start() { if (!running && visible && N) { running = true; requestAnimationFrame(frame); } }
  function stop() { running = false; }

  resize(); init();
  addEventListener("resize", () => { resize(); init(); }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(hero);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());

  const move = (x, y) => {
    const r = hero.getBoundingClientRect();
    mouse.x = x - r.left; mouse.y = y - r.top;
    if (glow) { glow.style.setProperty("--mx", mouse.x + "px"); glow.style.setProperty("--my", mouse.y + "px"); }
  };
  hero.addEventListener("pointermove", e => move(e.clientX, e.clientY), { passive: true });
  hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
  start();
})();
