/* Küpsiste nõusolek ja Meta Pixel, ainult avalikus versioonis (koduleht/ehita.mjs lisab selle, kui PIXEL ei ole tühi).
   Pixel laetakse alles pärast nõusolekut. Valik: localStorage 'nousolek' = 'jah' | 'ei'.
   Sündmused: PageView igal lehel, ViewContent töölehel /too/<slug>/ (window.TOO_SLUG). */
(function () {
  const ID = window.PIXEL_ID;
  if (!ID) return;
  const KEY = 'nousolek';
  const loe = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const salvesta = v => { try { localStorage.setItem(KEY, v); } catch (e) { /* privaatne aken */ } };
  let laetud = false;

  function lae() {
    if (laetud) return;
    laetud = true;
    /* Meta Pixeli ametlik laadija */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('consent', 'grant');
    fbq('init', ID);
    fbq('track', 'PageView');
    if (window.TOO_SLUG) {
      const h = document.querySelector('.p-title, main h1');
      fbq('track', 'ViewContent', { content_ids: [window.TOO_SLUG], content_name: h ? h.textContent.trim() : window.TOO_SLUG, content_type: 'product' });
    }
  }

  function kustutaKupsised() {
    for (const n of ['_fbp', '_fbc']) {
      document.cookie = `${n}=; Max-Age=0; path=/`;
      document.cookie = `${n}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, '')}`;
    }
  }

  let riba;
  function naita() {
    if (riba) { riba.hidden = false; riba.querySelector('button').focus(); return; }
    riba = document.createElement('section');
    riba.className = 'nous';
    riba.setAttribute('data-inv', '');
    const et = document.documentElement.lang === 'et';
    riba.setAttribute('aria-label', et ? 'Küpsiste nõusolek' : 'Cookie consent');
    riba.innerHTML = et ? `
      <p class="nous-txt">Soovin kasutada Meta Pixeli küpsiseid, et näha, millised tööd külastajaid huvitavad, ja näidata oma töid uuesti Facebookis ja Instagramis. Enne sinu valikut ei salvestata midagi. <a href="privacy/">Privaatsusteade (inglise keeles)</a></p>
      <div class="nous-btns">
        <button type="button" data-v="jah">Nõustun</button>
        <button type="button" data-v="ei">Keeldun</button>
      </div>` : `
      <p class="nous-txt">I would like to use Meta Pixel cookies to see which work interests visitors and to show my work again on Facebook and Instagram. Nothing is set until you choose. <a href="privacy/">Privacy notice</a></p>
      <div class="nous-btns">
        <button type="button" data-v="jah">Accept</button>
        <button type="button" data-v="ei">Decline</button>
      </div>`;
    riba.addEventListener('click', e => {
      const b = e.target.closest('button[data-v]');
      if (!b) return;
      vali(b.dataset.v);
    });
    document.body.appendChild(riba);
  }

  function vali(v) {
    const enne = loe();
    salvesta(v);
    if (riba) riba.hidden = true;
    if (v === 'jah') lae();
    else {
      if (window.fbq) fbq('consent', 'revoke');
      kustutaKupsised();
      if (enne === 'jah' && laetud) location.reload();
    }
  }

  /* jaluse link „Cookie settings“ avab riba uuesti */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-nousolek]');
    if (!a) return;
    e.preventDefault();
    naita();
  });

  const algus = () => {
    const v = loe();
    if (v === 'jah') lae();
    else if (v !== 'ei') naita();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', algus); else algus();
})();
