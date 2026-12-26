/* Avaekraani mäng „segadusest kord“: värvilised ruudud on laiali ja viltu.
   Kursori raam lahendab need: ruut, mis jääb raami alla, pöördub otseks ja läheb oma kohale värvitabelis.
   Kui kõik on paigas, lendavad ruudud uuesti laiali. Ilma hiireta (telefon) või kui hiir on mujal,
   lahendab leht end ise aeglaselt. Näitab, mida Mariann teeb: visuaalne probleemilahendus. */

(() => {
  const box = document.querySelector('.play');
  if (!box) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['#212529', '#1F4A3D', '#3F7765', '#9A3A2D', '#E07866', '#EFA596', '#FDEBE6', '#FFFFFF'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  let cols = 7, rows = 8, size = 0, W = 0, H = 0, tiles = [];

  function build() {
    const b = box.getBoundingClientRect();
    W = b.width; H = b.height;
    const wide = W > H * 1.2;
    cols = wide ? 8 : 7; rows = wide ? 4 : 8;
    size = Math.min(W / (cols + 2.4), H / (rows + 2.6));
    const gap = size * 0.14;
    const gw = cols * size + (cols - 1) * gap, gh = rows * size + (rows - 1) * gap;
    const ox = wide ? (W - gw) / 2 : W - gw - size * 0.9, oy = (H - gh) / 2 + (wide ? 0 : size * 0.3);
    box.innerHTML = '';
    tiles = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const el = document.createElement('i');
      const color = COLORS[c % COLORS.length];
      /* Iga veeru üks ruut on ainult raam, nagu kursor */
      if ((r * 3 + c * 5) % 7 === 0) { el.style.border = `${Math.max(2, size * 0.07)}px solid ${color}`; }
      else el.style.background = color;
      el.style.width = el.style.height = size + 'px';
      box.append(el);
      const t = { el, gx: ox + c * (size + gap), gy: oy + r * (size + gap), k: reduce ? 1 : 0, to: reduce ? 1 : 0 };
      scatter(t); tiles.push(t);
    }
    paint();
  }
  function scatter(t) {
    /* Ruut jääb pööratuna ja suurendatuna karbi sisse, muidu lõikab telefoni serv selle ära */
    t.sr = rnd(-75, 75); t.ss = rnd(0.45, W < 600 ? 1.15 : 1.5);
    const m = size * (t.ss * 0.71 - 0.5) + 4;
    t.sx = rnd(Math.max(m, size * 0.2), W - size - Math.max(m, size * 0.2)); t.sy = rnd(Math.max(m, size * 0.3), H - size - Math.max(m, size * 0.3));
  }
  const ease = k => k * k * (3 - 2 * k);
  function paint() {
    tiles.forEach(t => {
      const e = ease(t.k);
      t.x = t.sx + (t.gx - t.sx) * e; t.y = t.sy + (t.gy - t.sy) * e;
      t.el.style.transform = `translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px) rotate(${((1 - e) * t.sr).toFixed(1)}deg) scale(${(t.ss + (1 - t.ss) * e).toFixed(3)})`;
    });
  }

  /* Hiir */
  let px = -1e4, py = -1e4, inside = false, lastIn = 0;
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const b = box.getBoundingClientRect();
    px = e.clientX - b.left; py = e.clientY - b.top;
    inside = px > 0 && py > 0 && px < b.width && py < b.height;
    if (inside) lastIn = performance.now();
  }, { passive: true });

  let visible = true, running = false, doneAt = 0, lastAuto = 0;
  function frame(now) {
    if (!visible) { running = false; return; }
    const R = size * 1.9;
    let open = 0;
    tiles.forEach(t => {
      if (t.to < 1 && inside && Math.hypot(t.x + size / 2 - px, t.y + size / 2 - py) < R) t.to = 1;
      if (t.to < 1) open++;
      t.k += (t.to - t.k) * 0.085;
    });
    /* Kui hiir ei ole mängus, lahendab leht end ise, üks ruut korraga */
    if (open && now - lastIn > 3500 && now - lastAuto > 260) {
      const left = tiles.filter(t => t.to < 1);
      left[Math.floor(Math.random() * left.length)].to = 1; lastAuto = now;
    }
    if (!open) {
      if (!doneAt) doneAt = now;
      else if (now - doneAt > 3200) { tiles.forEach(t => { scatter(t); t.to = 0; }); doneAt = 0; lastAuto = now + 1200; }
    }
    paint();
    requestAnimationFrame(frame);
  }
  function start() { if (!running && visible && !reduce) { running = true; requestAnimationFrame(frame); } }
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; start(); }).observe(box);
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; start(); });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 150); });
  build(); start();
})();
