/* mariannliimal.com v3
   1. Keel: eesti keel on HTML-is, inglise keel siin sõnastikus.
   2. Kandev joon tõmmatakse välja, kui see jõuab ekraanile.
   3. Sõna muutub pildiks, kui see on ekraani keskel, ja pilt liigub kerimisega kaasa. */

const EN = {
  'skip': 'Skip to work',
  'hero.h1': 'Mariann Liimal - service design, UX/UI and branding. Kandev sõna, the word that carries.',
  'hero.role': 'Service design, UX/UI and branding',
  'hero.lead': 'I find the one word in a client\'s story that carries everything else, and turn it into a brand and a working website.',
  'hero.scroll': 'Scroll for work',
  'filter.label': 'Category', 'filter.all': 'All', 'steer.back': 'Previous', 'steer.next': 'Next',
  'nav.label': 'Main menu',
  'nav.work': 'Work', 'nav.method': 'How I work', 'nav.about': 'About', 'nav.contact': 'Contact',
  'cat.ux': 'UX/UI', 'cat.brand': 'Branding', 'cat.idee': 'Idea and copy', 'cat.korval': 'Side projects',
  'cat.ux.desc': 'Web and mobile apps and public sector services. Research, journey, prototype and user testing.',
  'cat.brand.desc': 'Name, mark, type and colour from one carrying idea.',
  'cat.idee.desc': 'Campaign ideas and copy, employer branding and social media.',
  'cat.korval.desc': 'Paintings, drawings, packaging and product photography.',
  'w.saaristo.meta': 'Kilokode OY, Finland', 'w.saaristo.alt': 'Saaristo.online app screens on a phone',
  'w.eramaa.meta': 'Website, 2026', 'w.eramaa.alt': 'Eramaa Äripark website start screen',
  'w.tikirent.meta': 'Bestnet Group, Swedish market', 'w.tikirent.alt': 'Tikirent app screens on a phone',
  'w.little-family-hub.meta': 'Web and mobile, Spain', 'w.little-family-hub.alt': 'Little Family Hub website start screen',
  'w.kaksteist.meta': 'Brand, design system and website, 2026', 'w.kaksteist.alt': 'Stuudio Kaksteist website start screen with a line drawing',
  'w.ela-gla.meta': 'Packaging design', 'w.ela-gla.alt': 'Colourful Ela Gla packaging',
  'w.pro-space.meta': 'Visual identity', 'w.pro-space.alt': 'Pro Space logo on building windows',
  'w.bolt.meta': 'Employer brand campaign', 'w.bolt.alt': 'Bolt campaign reading “We have 1780 Super Moms”',
  'w.tele2.meta': 'Talverevolutsioon 2024', 'w.tele2.alt': 'Tele2 Talverevolutsioon design with a crowd',
  'w.finest.meta': 'Tour de Finest, winter days 2024', 'w.finest.alt': 'Finest Media winter days design with a bus',
  'w.maalid.meta': 'Abstract landscapes', 'w.maalid.alt': 'Abstract landscape painting in an interior',
  'w.joonistused.meta': 'Charcoal and pastel', 'w.joonistused.alt': 'Charcoal and pastel drawings on a table',
  'w.themo.meta': 'Product photography and packaging', 'w.themo.alt': 'Themo thermostat on a wooden table',
  'w.maalid.title': 'Paintings', 'w.joonistused.title': 'Drawings',
  'method.statement': 'In every client\'s story there is one word that carries everything else. I find it and turn it into an image.',
  'm1.title': 'I listen', 'm1.text': 'The questions go to the client in writing. The most valuable part is what the client writes without being asked.',
  'm2.title': 'I find the word', 'm2.text': 'I look for one word in the client\'s story that means more than it says.',
  'm3.title': 'I make the image', 'm3.text': 'The word becomes a brand, a design system and a working website the client can manage on their own.',
  'foot.title': 'Let\'s talk about your product',
  'hero.sub': 'UX/UI design, design systems and branding',
  'hero.art': 'Living drawing: orange and black striped cloth that falls into folds and moves',
  'skip.too': 'Skip to content',
  'menu.open': 'Menu', 'teema': 'Dark mode', 'blocks.title': 'Featured work', 'all.title': 'More work', 'how.title': 'How I work', 'nav.services': 'Services', 'svc.title': 'Services',
  'quote.title': 'Client feedback', 'quote.who': 'interior architecture studio',
  'quote.text': '“I liked that it started with questions, to understand the work and our expectations, rather than going straight to a price quote. The option to split the work into stages. And how precisely the result matched the brief. The whole design is thought through, justified and logical.”',
  'svc.brand': 'Brand strategy and visual identity', 'svc.web': 'Web design and development', 'svc.ux': 'UX/UI and digital product design',
  'svc.graafika': 'Graphic and packaging design', 'svc.foto': 'Photography and retouching', 'svc.loov': 'Creative direction',
  'hero.work': 'View work', 'hero.talk': 'Get in touch', 'about.more': 'Read more', 'foot.note': 'Tallinn and Málaga, 2027',
  'hero.title': 'Visual problem solver', 'mq.ux': 'UX/UI', 'mq.brand': 'Branding', 'mq.idee': 'Idea and copy',
  'about.title': 'About',
  'about.p1': 'I am Mariann, a UX/UI designer based in Tallinn and Málaga. Before that I spent over 15 years in marketing and branding, including advertising and media agencies.',
  'about.p2': 'I studied at the Estonian Academy of Arts, then marketing and advertising at Tallinn University. I have worked in UX/UI design since 2022.',
  'about.p3': 'The marketing background is my advantage: I understand the target audience, the client\'s needs and what the project is for.',
  'copy.lead': 'I design digital services where every decision has a <b>reason</b> behind it.',
  'copy.m1': '<b>I analyse</b><span>Testing with real people</span>',
  'copy.m5': '<b>I weigh</b><span>Audience, personas, business goals</span>',
  'copy.m2': '<b>I decide</b><span>Every change has a reason</span>',
  'copy.m4': '<b>I find the concept</b><span>A visual concept and the brand</span>',
  'copy.m3': '<b>I build the system</b><span>A design system in Figma, a prototype in code</span>'
};

const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* privaatne aken */ } }
};

/* Keel */
const ET = { title: document.title };
$$('[data-i18n]').forEach(el => { ET[el.dataset.i18n] = el.textContent; });
$$('[data-i18n-html]').forEach(el => { ET[el.dataset.i18nHtml] = el.innerHTML; });
$$('[data-i18n-alt]').forEach(el => { ET[el.dataset.i18nAlt] = el.alt; });
$$('[data-i18n-aria]').forEach(el => { ET[el.dataset.i18nAria] = el.getAttribute('aria-label'); });

function setLang(next) {
  const lang = next === 'en' ? 'en' : 'et';
  const t = k => (lang === 'en' && EN[k] != null) ? EN[k] : ET[k];
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$('[data-i18n-alt]').forEach(el => { el.alt = t(el.dataset.i18nAlt); });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  document.documentElement.lang = lang;
  if (document.body.dataset.page !== 'too') document.title = lang === 'en' ? 'Mariann Liimal - UX/UI design and branding' : ET.title;
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  store.set('lang', lang);
}
/* Keele valik. Kohalikus ja parooliga versioonis vahetab lüliti teksti kohapeal (vaikimisi inglise keel, ?lang=et või varasem valik).
   Avalikus versioonis on kummalgi keelel oma staatiline leht (/ ja /et/): ehitaja paneb window.KEELED aadressid ja lüliti viib teisele lehele. */
const KEELED = window.KEELED;
$$('.lang button').forEach(b => b.addEventListener('click', () => {
  if (KEELED) { if (b.getAttribute('aria-pressed') !== 'true') location.href = new URL(KEELED[b.dataset.lang], document.baseURI).href + location.hash; }
  else setLang(b.dataset.lang);
}));
const startLang = new URLSearchParams(location.search).get('lang') || store.get('lang');
setLang(KEELED ? document.documentElement.lang : (startLang === 'et' ? 'et' : 'en'));

/* Kandev joon */
const rules = $$('.rule');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.5 });
  rules.forEach(r => io.observe(r));
} else {
  rules.forEach(r => r.classList.add('is-in'));
}

/* Sõna muutub pildiks */
const words = $$('.word');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let ticking = false;
function updateWords() {
  ticking = false;
  const vh = innerHeight;
  words.forEach(w => {
    const r = w.getBoundingClientRect();
    const mid = r.top + r.height / 2;
    /* Pilt on sees, kui sõna on ekraani keskmises kolmandikus. */
    w.classList.toggle('is-on', !reduce && mid > vh * 0.3 && mid < vh * 0.62);
    /* Pilt liigub tähtede taga: 0 % kui sõna on all, 100 % kui üleval. */
    const p = Math.min(1, Math.max(0, 1 - mid / vh));
    w.style.setProperty('--py', (p * 100).toFixed(1) + '%');
  });
}
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(updateWords); } }
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
updateWords();
