/* Projektileht: too.html?t=<img>. Andmed failist andmed.js, keel html-i lang-atribuudist.
   Tundmatu aadress viib tagasi avalehe tööde juurde. */

(() => {
  const WORKS = window.WORKS || [];
  const slug = (window.TOO_SLUG || new URLSearchParams(location.search).get('t'));
  const i = WORKS.findIndex(w => w.img === slug);
  if (i < 0) { location.replace('./#tood'); return; }
  const w = WORKS[i], next = WORKS[(i + 1) % WORKS.length];
  const main = document.querySelector('main');
  const L = () => document.documentElement.lang === 'en' ? 1 : 0;
  const pick = v => Array.isArray(v) ? v[L()] : v;
  const T = {
    back: ['Kõik tööd', 'All work'], home: ['Avaleht', 'Home'], what: ['Töö', 'Work'], who: ['Projekt', 'Client and time'],
    role: ['Minu roll', 'My role'], call: ['Võta ühendust', 'Get in touch'], next: ['Järgmine töö', 'Next project'],
    pic: ['pilt', 'image'], found: ['Mida nägin', 'What I saw'], did: ['Mida muutsin', 'What I changed']
  };
  const t = k => T[k][L()];

  function gallery() {
    const m = w.more || [];
    let out = '';
    for (let k = 0; k < m.length; k++) {
      const img = (n, cls = '') => `<img class="${cls}"${cls ? ` onload="this.style.maxWidth=this.naturalWidth/2+'px'"` : ''} src="images/work/${m[n][0]}.jpg" alt="${pick(w.title)}, ${t('pic')} ${n + 2}" loading="lazy">`;
      if (m[k][1] && m[k + 1] && m[k + 1][1]) { out += `<div class="g-pair">${img(k)}${img(k + 1)}</div>`; k++; }
      else out += img(k, m[k][1] ? 'g-one' : '');
    }
    return out ? `<section class="p-gal">${out}</section>` : '';
  }

  /* Lugu: story = [{ h, p, img?, cap? }], pairs = [{ f, d }] (leid ja otsus), facts = [[silt, väärtus]].
     Kõik tekstid [eesti, inglise]. Paarid tulevad selle jaotise alla, millel on pairs: 1. */
  function story() {
    if (!w.story) return '';
    const pairs = () => `<ol class="p-pairs">${(w.pairs || []).map(x => `<li><div><small>${(w.pl ? w.pl[0] : T.found)[L()]}</small><p>${x.f[L()]}</p></div><div><small>${(w.pl ? w.pl[1] : T.did)[L()]}</small><p>${x.d[L()]}</p></div></li>`).join('')}</ol>`;
    return w.story.map(s => `
      <section class="p-part">
        <h2>${s.h[L()]}</h2>
        <div class="p-body">
          ${(Array.isArray(s.p[0]) ? s.p : [s.p]).map(x => `<p>${x[L()]}</p>`).join('')}
          ${s.pairs ? pairs() : ''}
        </div>
        ${s.vid ? `<figure class="p-fig"><video src="images/work/${s.vid[0]}.mp4" poster="images/work/${s.vid[1]}.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="${s.vid[2][L()]}"></video><figcaption>${s.vid[2][L()]}</figcaption></figure>` : ''}
        ${(s.imgs || (s.img ? [[s.img[0], s.img[1], s.cap]] : [])).map(g => `<figure class="p-fig${g[1] ? ' is-tall' : ''}"><img src="images/work/${g[0]}.jpg" alt="${g[2] ? g[2][L()] : ''}" loading="lazy">${g[2] ? `<figcaption>${g[2][L()]}</figcaption>` : ''}</figure>`).join('')}
      </section>`).join('');
  }

  function draw() {
    const title = pick(w.title);
    document.title = `${title} - Mariann Liimal`;
    const call = `<span>${t('call')}</span>`.repeat(8);
    main.innerHTML = `
      <section class="p-head" data-side="${T.what[0]}" data-side-en="${T.what[1]}">
        <a class="p-back" href="${KP || './'}#tood">${t('back')}</a>
        <h1>${title}</h1>
        <p class="p-tags">${w.tags[L()]}</p>
      </section>
      <div class="p-hero" style="--bg:${w.bg}"><img src="images/work/${w.img}.jpg" alt="${title}"></div>
      <section class="p-info">
        <dl class="p-facts">
          <div><dt>${t('who')}</dt><dd>${w.meta[L()]}</dd></div>
          <div><dt>${t('role')}</dt><dd>${(w.role || w.tags)[L()]}</dd></div>
          ${(w.facts || []).map(f => `<div><dt>${f[0][L()]}</dt><dd>${f[1][L()]}</dd></div>`).join('')}
        </dl>
        <div class="p-lead">
          ${w.text && w.text[L()] ? `<p class="p-text">${w.text[L()]}</p>` : ''}
          ${w.link ? `<a class="p-link" href="${w.link[0]}" target="_blank" rel="noopener">${w.link[1][L()]}</a>` : ''}
        </div>
      </section>
      ${story()}
      ${gallery()}
      <nav class="p-end"><a class="p-back" href="${KP || './'}#tood">${t('back')}</a><a class="p-home" href="${KP || './'}">${t('home')}</a></nav>
      <a class="p-call marquee" href="${KP || './'}#kontakt" aria-label="${t('call')}"><div class="marquee-track" aria-hidden="true">${call}</div></a>
      <a class="p-next"${next.fg === '#121212' ? '' : ' data-inv'} href="${KP}too/${next.img}/" style="--bg:${next.bg};--fg:${next.fg}">
        <small>${t('next')}</small><b>${pick(next.title)}</b><span>${next.tags[L()]}</span>
        <img src="images/work/${next.img}.jpg" alt="" loading="lazy">
      </a>
      <div class="p-end"></div>`;
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', draw));
  if (!main.hasAttribute('data-valmis')) draw();
})();
