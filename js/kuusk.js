/* Avaekraani jõulukuusk (detsember 2026, Marianni soov): sama mäng mis jõulukaardil mariannliimal.com/joulud.
   Kuuse kolmnurgad (Marianni varasem kujundus, Figma nHsEMmkpSBfTTPAGg4sFjJ, sõlm 24:16432) on laiali ja viltu,
   kursori raam paneb need kuuseks. Ilma hiireta paneb kuusk end ise kokku. Siis konfetid, lumi, sädemed ja tervitus.
   Pärast jõule pane index.html-is tagasi js/kord.js (segadusest kord). */

(() => {
  const box = document.querySelector('.play');
  if (!box) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Telefonis ja puutega ei ole kursorit, mis kuuse kokku paneks, ja inimene kerib kohe edasi.
     Seepärast on kuusk seal algusest peale kuusk: tükid on ainult veidi paigast ära ja lukustuvad alt üles umbes sekundiga. */
  const kiire = matchMedia('(hover: none), (max-width: 900px)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  /* Toon: t tume, r roheline, o oliiv, h hele, e ere. Koordinaadid Figma raamis 1754 × 2480 */
  const TRI = [
    ['h',845,532,806,814,618,707], ['h',826,369,1109,642,900,742], ['o',794,486,1173,929,921,1051],
    ['r',950,1082,542,837,849,599], ['t',871,262,1069,744,676,803], ['r',759,1011,925,1436,391,1582],
    ['r',902,1262,663,1548,1220,1836], ['r',1194,1173,888,864,1043,729], ['h',1126,1115,519,1024,949,682],
    ['r',1341,1159,517,1405,764,789], ['h',870,590,1234,864,920,1069], ['t',699,865,1482,1374,1060,1478],
    ['e',970,993,1477,1526,1036,1650], ['e',843,939,472,1150,735,1398], ['t',808,934,734,1367,383,1330],
    ['r',1257,1207,1003,1532,734,1289], ['r',1118,1165,1221,1845,673,1282], ['t',986,1443,678,1860,563,1512],
    ['r',1333,1842,570,1712,1087,1498], ['t',1214,1923,1121,1350,1517,1739], ['t',1625,1984,416,1893,1363,1783],
    ['t',1349,1958,129,1958,903,1576], ['e',568,1915,230,1755,763,1480], ['t',1017,2014,708,2023,878,1649],
    ['r',589,1259,575,1759,301,1551], ['r',411,1424,817,1347,667,1679]
  ];
  const EHE = [[771,635,1],[1339,1873,1],[1062,922,1],[462,1873,1],[640,1615,1],[687,1157,1],[992,1445,1],
               [734,875,0],[1133,1248,0],[1299,1575,0],[548,1445,0],[911,1693,0],[864,445,0],[930,700,0],[840,1290,0],[1180,1760,0],[980,1130,0],[760,1790,0],[871,262,2]];
  /* Palett 13.12.2026: üks jahe sügav roheline (roosa vastasvärv) viies heleduses, mitte erksad laimirohelised */
  const TOON = { t: ['#1F4A3D', 0.9], r: ['#2B5F4E', 0.86], o: ['#3F7765', 0.8], h: ['#5F9482', 0.8], e: ['#8FB5A6', 0.78] };
  /* 18.12.2026: sama mis meili jõulukaardil, heledad ehted ja ümarad otsad */
  const VARV = ['#FFFFFF', '#FDEBE6', '#F7BFB4', '#8FB5A6', '#1F4A3D', '#FFFFFF'];
  const EHE_V = ['#F7BFB4', '#FDEBE6', '#8FB5A6', '#FDEBE6'];
  const BX = 129, BY = 262, BW = 1496, BH = 1761;
  const rnd = (a, b) => a + Math.random() * (b - a);

  box.innerHTML = '<svg></svg><canvas></canvas><p class="play-greet"></p>';
  const svg = box.querySelector('svg'), cv = box.querySelector('canvas'), cx = cv.getContext('2d'), greet = box.querySelector('.play-greet');
  const TEKST = { et: 'Soovin teile rahulikku jõuluaega', en: 'Wishing you a peaceful Christmas season' };
  const kirjuta = () => { greet.textContent = TEKST[document.documentElement.lang === 'et' ? 'et' : 'en']; };
  kirjuta();
  new MutationObserver(kirjuta).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  let W = 0, H = 0, s = 1, ox = 0, oy = 0, pieces = [], bits = [], snow = [], snowK = 0;

  function build() {
    const b = box.getBoundingClientRect();
    W = b.width; H = b.height;
    /* Tipu täht ulatub kuusest 120 ühikut kõrgemale, sellele jääb ruum üles */
    const TAHT = 120, all = greet.getBoundingClientRect().height + 32, boxH = Math.max(120, H - 16 - all);
    s = Math.min(W * 0.98 / BW, boxH / (BH + TAHT));
    ox = W / 2 - (BX + BW / 2) * s; oy = 16 + (boxH - (BH + TAHT) * s) / 2 + TAHT * s - BY * s;
    greet.style.top = (oy + (BY + BH) * s + 16).toFixed(0) + 'px';
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<defs><radialGradient id="kuusk-valgus"><stop offset="0" stop-color="#fff" stop-opacity="0.6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><ellipse class="play-valgus" cx="${W / 2}" cy="${oy + (BY + BH * 0.52) * s}" rx="${BW * s * 0.64}" ry="${BH * s * 0.56}" fill="url(#kuusk-valgus)"/>`;
    const old = pieces; pieces = [];
    TRI.forEach((t, i) => {
      const p = t.slice(1), mx = (p[0] + p[2] + p[4]) / 3, my = (p[1] + p[3] + p[5]) / 3;
      const el = document.createElementNS(NS, 'path'); el.setAttribute('class', 'tykk');
      /* ümarad otsad: iga tipp lõigatakse ära ja asendatakse kaarega */
      const q3 = [0, 1, 2].map(j => [(p[j * 2] - mx) * s, (p[j * 2 + 1] - my) * s]), R = 26 * s;
      el.setAttribute('d', q3.map((v, j) => {
        const a = q3[(j + 2) % 3], b = q3[(j + 1) % 3], da = Math.hypot(a[0] - v[0], a[1] - v[1]), db = Math.hypot(b[0] - v[0], b[1] - v[1]);
        const ra = Math.min(R, da * 0.3) / da, rb = Math.min(R, db * 0.3) / db;
        return `${j ? 'L' : 'M'}${(v[0] + (a[0] - v[0]) * ra).toFixed(1)} ${(v[1] + (a[1] - v[1]) * ra).toFixed(1)}Q${v[0].toFixed(1)} ${v[1].toFixed(1)} ${(v[0] + (b[0] - v[0]) * rb).toFixed(1)} ${(v[1] + (b[1] - v[1]) * rb).toFixed(1)}`;
      }).join('') + 'Z');
      el.setAttribute('fill', TOON[t[0]][0]); el.setAttribute('fill-opacity', TOON[t[0]][1]);
      svg.append(el);
      const k0 = reduce ? 1 : old[i] ? old[i].k : 0, to0 = reduce ? 1 : old[i] ? old[i].to : 0;
      const pc = { el, gx: ox + mx * s, gy: oy + my * s, k: k0, to: to0 };
      scatter(pc); pieces.push(pc);
    });
    EHE.forEach((e, i) => {
      const x = ox + e[0] * s, y = oy + e[1] * s, el = document.createElementNS(NS, 'path');
      if (e[2]) {
        const r = (e[2] === 2 ? 110 : 62) * s, n = r * 0.2;
        el.setAttribute('d', `M${x} ${y - r}L${x + n} ${y - n}L${x + r} ${y}L${x + n} ${y + n}L${x} ${y + r}L${x - n} ${y + n}L${x - r} ${y}L${x - n} ${y - n}Z`);
        el.setAttribute('class', 'play-ehe is-sara'); el.setAttribute('fill', '#FFFFFF');
      } else {
        const r = 36 * s, c = r * 0.45, g = 2 * r - 2 * c;   /* ümarate nurkadega ruut */
        el.setAttribute('d', `M${x - r + c} ${y - r}h${g}q${c} 0 ${c} ${c}v${g}q0 ${c} ${-c} ${c}h${-g}q${-c} 0 ${-c} ${-c}v${-g}q0 ${-c} ${c} ${-c}Z`);
        el.setAttribute('class', 'play-ehe'); el.setAttribute('fill', EHE_V[i % 4]);
      }
      el.style.setProperty('--i', i); el.style.setProperty('--d', (1.6 + ((i * 7) % 5) * 0.35).toFixed(2) + 's');
      svg.append(el);
    });
    const d = Math.min(2, devicePixelRatio || 1);
    cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    snow = Array.from({ length: 0 }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(1.5, 4), v: rnd(12, 34), w: rnd(0, 6.28), a: rnd(0.5, 1) }));
    paint();
    if (reduce) { box.classList.add('is-done'); snowK = 1; drawBits(0); }
  }
  function scatter(pc) {
    if (kiire) {
      pc.sx = pc.gx + (pc.gx - W / 2) * 0.22; pc.sy = pc.gy - H * 0.07;
      pc.sr = rnd(-16, 16); pc.ss = 0.86; pc.wait = (1 - (pc.gy - oy - BY * s) / (BH * s)) * 650;
      return;
    }
    pc.sx = rnd(W * 0.06, W * 0.94); pc.sy = rnd(H * 0.06, H * 0.9);
    pc.sr = rnd(-140, 140); pc.ss = rnd(0.45, 1);
  }
  const ease = k => k * k * (3 - 2 * k);
  function paint() {
    pieces.forEach(pc => {
      const e = ease(pc.k);
      pc.x = pc.sx + (pc.gx - pc.sx) * e; pc.y = pc.sy + (pc.gy - pc.sy) * e;
      pc.el.setAttribute('transform', `translate(${pc.x.toFixed(1)} ${pc.y.toFixed(1)}) rotate(${((1 - e) * pc.sr).toFixed(1)}) scale(${(pc.ss + (1 - pc.ss) * e).toFixed(3)})`);
    });
  }
  function burst(x, y, n, force) {
    for (let i = 0; i < n; i++) {
      const a = rnd(-Math.PI, 0) * 1.15 + 0.24, v = rnd(0.35, 1) * force;
      bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - force * 0.25, r: rnd(3, 9), rot: rnd(0, 6.28), vr: rnd(-7, 7), c: VARV[Math.floor(Math.random() * VARV.length)], tri: Math.random() < 0.45, life: rnd(1.8, 3.2), t: 0 });
    }
  }
  function party() {
    const tx = W / 2, top = oy + BY * s, f = Math.min(W, H) * 1.05;
    if (kiire) { burst(tx, top + BH * s * 0.2, 26, f * 0.8); return; }
    burst(tx, top + BH * s * 0.35, 60, f); burst(tx - BW * s * 0.3, top + BH * s * 0.8, 25, f * 0.8); burst(tx + BW * s * 0.3, top + BH * s * 0.8, 25, f * 0.8);
  }
  function drawBits(dt) {
    cx.clearRect(0, 0, W, H);
    if (snowK > 0.01) {
      cx.fillStyle = document.documentElement.dataset.teema === 'tume' ? '#FFFFFF' : '#F2C9BF';
      snow.forEach(p => {
        p.y += p.v * dt; p.w += dt; if (p.y > H + 8) { p.y = -8; p.x = rnd(0, W); }
        cx.globalAlpha = p.a * snowK; cx.beginPath(); cx.arc(p.x + Math.sin(p.w) * 10, p.y, p.r, 0, 6.283); cx.fill();
      });
    }
    bits = bits.filter(b => b.t < b.life);
    bits.forEach(b => {
      b.t += dt; b.vy += 900 * dt; b.vx *= 1 - 1.4 * dt; b.vy *= 1 - 1.4 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt;
      cx.globalAlpha = Math.min(1, (b.life - b.t) * 2.5); cx.fillStyle = b.c;
      cx.save(); cx.translate(b.x, b.y); cx.rotate(b.rot); cx.scale(1, Math.cos(b.t * 6 + b.rot));
      if (b.tri) { cx.beginPath(); cx.moveTo(0, -b.r * 1.2); cx.lineTo(b.r, b.r * 0.8); cx.lineTo(-b.r, b.r * 0.8); cx.fill(); } else cx.fillRect(-b.r, -b.r, b.r * 2, b.r * 2);
      cx.restore();
    });
    cx.globalAlpha = 1;
  }

  /* Hiir. Puutega seadmes leht kerib, seal paneb kuusk end ise kokku */
  let px = -1e4, py = -1e4, inside = false;
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const b = box.getBoundingClientRect();
    px = e.clientX - b.left; py = e.clientY - b.top;
    inside = px > 0 && py > 0 && px < b.width && py < b.height;
  }, { passive: true });
  box.addEventListener('click', e => {
    if (!box.classList.contains('is-done') || reduce) return;
    const b = box.getBoundingClientRect();
    burst(e.clientX - b.left, e.clientY - b.top, 24, Math.min(W, H) * 0.7);
  });

  let visible = true, running = false, prev = 0, lastHit = 0, lastAuto = 0, lastLit = 0, t0 = 0;
  function frame(now) {
    if (!visible) { running = false; return; }
    if (!t0) t0 = now;
    if (!prev) { prev = now - 16.7; lastHit = now - 1500; }
    const ms = Math.min(100, now - prev), f = 1 - Math.pow(0.93, ms / 16.7), dt = ms / 1000; prev = now;
    const R = Math.max(64, Math.min(W, H) * 0.16);
    let open = 0;
    pieces.forEach(pc => {
      if (pc.to < 1 && inside && Math.hypot(pc.x - px, pc.y - py) < R) { pc.to = 1; lastHit = now; }
      if (kiire && pc.to < 1 && now - t0 > 250 + pc.wait) pc.to = 1;
      if (pc.to < 1) open++;
      pc.k += (pc.to - pc.k) * f;
    });
    if (!kiire && open && now - lastHit > 2600 && now - lastAuto > 90) {
      const left = pieces.filter(pc => pc.to < 1);
      left[Math.floor(Math.random() * left.length)].to = 1; lastAuto = now;
    }
    const isDone = box.classList.contains('is-done');
    if (!open && !isDone && pieces.every(pc => pc.k > 0.9)) { box.classList.add('is-done'); party(); }
    snowK += ((isDone ? 1 : 0) - snowK) * Math.min(1, dt * 1.5);
    if (isDone && now - lastLit > 320) { const pc = pieces[Math.floor(Math.random() * pieces.length)]; pc.el.classList.add('is-lit'); setTimeout(() => pc.el.classList.remove('is-lit'), 260); lastLit = now; }
    drawBits(dt); paint();
    requestAnimationFrame(frame);
  }
  function start() { if (!running && visible && !reduce) { running = true; prev = 0; requestAnimationFrame(frame); } }
  let seen = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { seen = es[0].isIntersecting; visible = seen && !document.hidden; start(); }).observe(box);
  document.addEventListener('visibilitychange', () => { visible = seen && !document.hidden; start(); });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 150); });
  build(); start();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
})();

/* Lumi üle kogu lehe (Marianni soov 11.12.2026): valged ruudud sajavad akna peal, klõpse ei sega */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas');
  cv.className = 'lumi'; cv.setAttribute('aria-hidden', 'true');
  document.body.append(cv);
  const cx = cv.getContext('2d'), rnd = (a, b) => a + Math.random() * (b - a);
  let W = 0, H = 0, snow = [], prev = 0, running = false, alpha = 1;
  /* Alla kerides hajub lumi ära, et see tööde vaatamist ei segaks */
  const fade = () => { alpha = Math.max(0, 1 - scrollY / (innerHeight * 0.7)); cv.style.opacity = alpha.toFixed(2); start(); };
  function size() {
    const d = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    snow = Array.from({ length: Math.round(Math.min(90, W * H / 13000)) }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(1.5, 4.5), v: rnd(14, 40), w: rnd(0, 6.28), a: rnd(0.55, 1) }));
  }
  function frame(now) {
    if (document.hidden || alpha <= 0) { running = false; return; }
    const dt = Math.min(0.05, (now - (prev || now)) / 1000); prev = now;
    cx.clearRect(0, 0, W, H);
    /* Heledal pinnal on lumi õrnroosad täpid nagu meili jõulukaardil, tumedal valged */
    const lumi = document.documentElement.dataset.teema === 'tume' ? '#FFFFFF' : '#F2C9BF';
    snow.forEach(p => {
      p.y += p.v * dt; p.w += dt; if (p.y > H + 8) { p.y = -8; p.x = rnd(0, W); }
      const x = p.x + Math.sin(p.w) * 10 - p.r, y = p.y - p.r;
      cx.globalAlpha = p.a; cx.fillStyle = lumi; cx.beginPath(); cx.arc(x + p.r, y + p.r, p.r, 0, 6.283); cx.fill();
    });
    requestAnimationFrame(frame);
  }
  function start() { if (!running && !document.hidden && alpha > 0) { running = true; prev = 0; requestAnimationFrame(frame); } }
  document.addEventListener('visibilitychange', start);
  addEventListener('scroll', fade, { passive: true });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 150); });
  size(); fade();
})();
