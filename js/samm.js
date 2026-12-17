/* Jaotise „Kuidas ma töötan“ joonis: 25 ruutu seavad end iga märksõna järgi ümber.
   Jaotis on üks ekraan: ekraanile jõudes mängib joonis sammud ühe korra läbi ja jääb seisma,
   rea puudutamine või hiir rea peal näitab selle sammu kohe.
   segadus -> tulbad (analüüsin) -> kaks hunnikut (kaalun) -> raam ja üks ruut (otsustan)
   -> kujund (leian kontseptsiooni) -> värvitabel (ehitan süsteemi). Ühikud on protsendid kasti laiusest. */
(function () {
  const box = document.querySelector('.copy-box');
  if (!box) return;
  const N = 25;
  // Lõppseis on brändi värviskaala: heledad toonid, korall, tellis, roheline, süsi (viis astet igaüht)
  const SKAALA = ['#FFFFFF', '#FFF6F3', '#FDEBE6', '#FBDDD6', '#F9D0C7', '#EFA596', '#E88F7E', '#E07866', '#D2604D', '#C24F3D',
    '#B04434', '#9A3A2D', '#843026', '#6C271F', '#561F19', '#8FB5A6', '#5F9482', '#3F7765', '#2B5F4E', '#1F4A3D',
    '#8A8F94', '#666B70', '#464B50', '#2E3338', '#212529'];
  let seed = 20261213; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const S = [];
  // 0 segadus
  S.push(Array.from({ length: N }, () => [4 + rnd() * 82, 4 + rnd() * 82, rnd() * 140 - 70, 1]));
  // 1 tulbad 3, 5, 7, 6, 4
  let a = []; [3, 5, 7, 6, 4].forEach((h, c) => { for (let r = 0; r < h; r++) a.push([14 + c * 15.5, 78 - r * 11, 0, 1]); }); S.push(a);
  // 2 kaks hunnikut, vasak madalamal
  a = []; for (let i = 0; i < 12; i++) a.push([6 + (i % 3) * 11, 78 - Math.floor(i / 3) * 11, 0, 1]);
  for (let i = 0; i < 13; i++) a.push([61 + (i % 3) * 11, 58 - Math.floor(i / 3) * 11, 0, 1]); S.push(a);
  // 3 raam (7 x 7 äär) ja üks suur ruut keskel
  a = []; for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if (r === 0 || r === 6 || c === 0 || c === 6) a.push([6 + c * 13, 6 + r * 13, 0, 0.6]);
  a.splice(12, 0, [45, 45, 0, 3]); S.push(a);
  // 4 kujund: teemant 1, 3, 5, 7, 5, 3, 1
  a = []; [1, 3, 5, 7, 5, 3, 1].forEach((n, r) => { for (let j = 0; j < n; j++) a.push([45 + (j - (n - 1) / 2) * 12, 45 + (r - 3) * 12, 45, 0.8]); }); S.push(a);
  // 5 värvitabel 5 x 5
  a = []; for (let i = 0; i < N; i++) a.push([13 + (i % 5) * 16, 13 + Math.floor(i / 5) * 16, 0, 1.9]); S.push(a);

  const els = Array.from({ length: N }, (_, i) => { const e = document.createElement('i'); e.style.setProperty('--i', i); box.appendChild(e); return e; });
  let cur = -1;
  function set(k) {
    if (k === cur) return; cur = k;
    els.forEach((e, i) => {
      const [x, y, r, s] = S[k][i];
      e.style.setProperty('--x', x.toFixed(2)); e.style.setProperty('--y', y.toFixed(2));
      e.style.setProperty('--r', r.toFixed(1) + 'deg'); e.style.setProperty('--s', s);
      if (k === 5) e.style.setProperty('--c', SKAALA[i]); else if (k === 3 && i === 12) e.style.setProperty('--c', '#1F4A3D'); else e.style.removeProperty('--c');
    });
  }
  const how = document.querySelector('.how'), rows = [...document.querySelectorAll('.how-list li')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, STEP = 1700;
  let timer = 0, played = false;
  how.style.setProperty('--samm', STEP + 'ms');
  function show(i, auto) {
    set(i + 1);
    rows.forEach((r, j) => r.classList.toggle('is-now', j === i));
    how.classList.toggle('is-auto', !!auto);
  }
  function play(i) {
    show(i, true);
    if (i < rows.length - 1) timer = setTimeout(() => play(i + 1), STEP);
  }
  function choose(i) { clearTimeout(timer); played = true; if (!rows[i].classList.contains('is-now') || how.classList.contains('is-auto')) show(i); }
  rows.forEach((r, i) => {
    r.addEventListener('click', () => choose(i));
    r.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') choose(i); });
  });
  if (reduce || !('IntersectionObserver' in window)) { show(rows.length - 1); return; }
  set(0);
  const io = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    io.disconnect();
    if (!played) timer = setTimeout(() => play(0), 350);
  }, { threshold: 0.6 });
  io.observe(box);
})();
