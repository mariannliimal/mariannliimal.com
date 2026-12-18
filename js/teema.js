/* Hele ja tume režiim (Mariann 18.12.2026): vaikimisi soe hele hall, ülariba lüliti teeb lehe tumedaks.
   Laetakse päises, et leht ei vilguks. Valik jääb brauserisse meelde. Värvid: Alias-tokenid failis css/leht.css. */
(() => {
  const root = document.documentElement, VARV = { hele: '#EAE7E1', tume: '#1C1E20' };
  const loe = () => { try { return localStorage.getItem('teema'); } catch (e) { return null; } };
  function sea(tume, salvesta) {
    if (tume) root.dataset.teema = 'tume'; else root.removeAttribute('data-teema');
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = VARV[tume ? 'tume' : 'hele'];
    document.querySelectorAll('.teema').forEach(b => b.setAttribute('aria-pressed', String(tume)));
    if (salvesta) { try { localStorage.setItem('teema', tume ? 'tume' : 'hele'); } catch (e) { /* privaatne aken */ } }
  }
  sea(loe() === 'tume');
  addEventListener('DOMContentLoaded', () => {
    sea(root.dataset.teema === 'tume');
    document.querySelectorAll('.teema').forEach(b => b.addEventListener('click', () => sea(root.dataset.teema !== 'tume', true)));
  });
})();
