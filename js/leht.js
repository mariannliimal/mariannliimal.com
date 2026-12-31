/* Avaleht bunkercreative.co.uk eeskujul.
   1. Tööd: kuus esimest värviliste plokkidena, ülejäänud nimekirjana (WORKS).
   2. Kerimine: logo läheb suurest väikeseks (--p), külgsilt näitab jaotist, ülariba läheb tumeda pinna peal roosaks.
   3. Menüü avaneb täisekraanile. */

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = () => document.documentElement.lang === 'en' ? 1 : 0;
  const pick = v => Array.isArray(v) ? v[L()] : v;

  const WORKS = window.WORKS || [];
  const sub = document.body.dataset.page === 'too';

  /* 1. Tööd */
  const blocks = $('.blocks-list'), list = $('.all-list'), side = $('.side');
  function draw() {
    if (blocks) blocks.innerHTML = WORKS.filter(w => w.esil).map((w, i) => `
      <a class="blk"${w.fg === '#FFFFFF' ? ' data-inv' : ''} href="${KP}too/${w.img}/" style="--i:${i};--bg:${w.bg};--fg:${w.fg}">
        <h3 class="blk-title">${pick(w.title)}</h3>
        <p class="blk-tags">${w.tags[L()]}</p>
        <div class="blk-img${w.pikk ? ' is-scroll' : ''}"><img src="images/work/${w.pikk || w.img}.jpg" alt="" loading="lazy"></div>
        <i class="blk-arrow" aria-hidden="true"></i>
      </a>`).join('');
    if (list) list.innerHTML = WORKS.filter(w => !w.esil).map(w => `<li data-img="${w.img}"><a href="${KP}too/${w.img}/"><span class="all-name">${pick(w.title)}</span><span class="all-tags">${w.tags[L()]}</span></a></li>`).join('');
    /* Teenuse rea näited: lingid töödele, mis andmefailis olemas on */
    $$('.svc-ex').forEach(el => { el.innerHTML = el.dataset.tood.split(' ').map(k => WORKS.find(w => w.img === k)).filter(Boolean).map(w => `<a href="${KP}too/${w.img}/">${pick(w.title)}</a>`).join(', '); });
    more();
    onScroll();
  }
  /* Telefonis on nimekirjast näha kuus tööd, ülejäänud avab nupp (kitsas vaade failis leht.css) */
  const moreBtn = $('.all-more'), FIRST = 6;
  function more() {
    if (!moreBtn) return;
    const n = list.children.length - FIRST;
    moreBtn.hidden = n <= 0 || list.classList.contains('is-open');
    moreBtn.textContent = L() ? `Show ${n} more` : `Näita veel ${n}`;
  }
  if (moreBtn) moreBtn.addEventListener('click', () => {
    list.classList.add('is-open'); moreBtn.hidden = true;
    const next = $('a', list.children[FIRST]); if (next) next.focus({ preventScroll: true });
    onScroll();
  });
  $$('.lang button').forEach(b => b.addEventListener('click', draw));

  /* Teenused: telefonis akordion (rida avab seotud tööd), laias vaates on tööd rea kõrval kogu aeg näha */
  const kitsas = matchMedia('(max-width: 900px)');
  const svcBtns = $$('.svc-btn');
  svcBtns.forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    svcBtns.forEach(x => { x.setAttribute('aria-expanded', String(x === b && open)); x.closest('li').classList.toggle('is-open', x === b && open); });
    onScroll();
  }));
  const svcTab = () => svcBtns.forEach(b => { if (kitsas.matches) b.removeAttribute('tabindex'); else b.tabIndex = -1; });
  kitsas.addEventListener('change', svcTab); svcTab();
  /* Minust: telefonis esimene lõik, ülejäänu avab nupp */
  const aboutBtn = $('.about-btn');
  if (aboutBtn) aboutBtn.addEventListener('click', () => { $('.about-more').classList.add('is-open'); aboutBtn.hidden = true; onScroll(); });

  /* Pilt hiire all nimekirjas */
  const peek = $('.all-peek'), peekImg = peek && $('img', peek);
  if (list) list.addEventListener('pointermove', e => {
    const li = e.target.closest('li');
    if (!li || e.pointerType !== 'mouse') return;
    const src = `images/work/${li.dataset.img}.jpg`;
    if (!peekImg.src.endsWith(src)) peekImg.src = src;
    peek.style.setProperty('--x', Math.min(innerWidth - 340, e.clientX + 24) + 'px');
    peek.style.setProperty('--y', Math.min(innerHeight - 220, e.clientY + 24) + 'px');
    peek.classList.add('is-on');
  });
  if (list) list.addEventListener('pointerleave', () => peek.classList.remove('is-on'));

  /* 2. Kerimine */
  const top = $('.top'), foot = $('.foot'), sections = $$('[data-side]');
  let ticking = false;
  function onScroll() {
    ticking = false;
    const vh = innerHeight;
    document.documentElement.style.setProperty('--p', sub ? '1' : Math.min(1, scrollY / (vh * 0.55)).toFixed(3));
    const ft = foot.getBoundingClientRect().top;
    top.classList.toggle('is-dark', ft < 60 || !menu.hidden);
    top.classList.toggle('is-hero', scrollY < 30 && menu.hidden);
    if (sub) { const hd = document.querySelector('.p-hero'); top.classList.toggle('is-over', !!hd && scrollY < 30 && hd.dataset.inv === '1' && menu.hidden); }
    side.classList.toggle('is-dark', ft < vh * 0.5);
    if (!sections.length) return;
    let cur = sections[0];
    sections.forEach(s => { if (s.getBoundingClientRect().top < vh * 0.5) cur = s; });
    const label = L() ? cur.dataset.sideEn : cur.dataset.side;
    if (side.textContent !== label) side.textContent = label;
    if (!reduce) $$('.blk-img').forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      el.style.setProperty('--y', (Math.max(0, Math.min(1, r.top / vh)) * 70).toFixed(1));
    });
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);

  /* 3. Menüü */
  const menu = $('.menu'), burger = $('.burger');
  function setMenu(open) {
    menu.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    onScroll();
  }
  burger.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });

  /* 4. Kandiline kursor, ainult hiirega */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const cur = document.createElement('div');
    cur.className = 'cur'; cur.setAttribute('aria-hidden', 'true'); cur.innerHTML = '<i></i><b></b>';
    document.body.append(cur);
    document.documentElement.classList.add('has-cur');
    let x = 0, y = 0, fx = 0, fy = 0, run = 0;
    function follow() {
      const k = reduce ? 1 : 0.2;
      fx += (x - fx) * k; fy += (y - fy) * k;
      cur.style.setProperty('--fx', fx.toFixed(1) + 'px'); cur.style.setProperty('--fy', fy.toFixed(1) + 'px');
      run = Math.abs(x - fx) + Math.abs(y - fy) > 0.2 ? requestAnimationFrame(follow) : 0;
    }
    function look(t) {
      const el = t && t.closest ? t : null;
      const work = !!(el && el.closest('.blk, .all-list li'));
      cur.classList.toggle('is-work', work);
      cur.classList.toggle('is-link', !work && !!(el && el.closest('a, button')));
      cur.classList.toggle('is-art', !!(el && el.closest('.play')));
      cur.classList.toggle('is-ink', !!(el && el.closest('.blk:not([data-inv]), .p-next:not([data-inv])')));
      cur.classList.toggle('is-inv', !!(el && el.closest('.foot, .menu, [data-inv], .top.is-dark')));
    }
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      if (!cur.classList.contains('is-on')) { fx = e.clientX; fy = e.clientY; cur.classList.add('is-on'); }
      x = e.clientX; y = e.clientY;
      cur.style.setProperty('--x', x + 'px'); cur.style.setProperty('--y', y + 'px');
      look(e.target);
      if (!run) run = requestAnimationFrame(follow);
    }, { passive: true });
    addEventListener('scroll', () => look(document.elementFromPoint(x, y)), { passive: true });
    addEventListener('pointerdown', () => cur.classList.add('is-down'));
    addEventListener('pointerup', () => cur.classList.remove('is-down'));
    document.addEventListener('mouseout', e => { if (!e.relatedTarget) cur.classList.remove('is-on'); });
  }

  draw();
  setTimeout(() => $('main').classList.add('is-in'), 60);
})();
