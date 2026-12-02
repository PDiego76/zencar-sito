// Tema chiaro, scuro o da sistema (2026-12-01, chiesto dal titolare). La scelta sta nelle preferenze di questo computer
// (Impostazioni → Aspetto, chiave planning-vista-v1); qui si applica prima che la pagina si disegni, così non c'è il lampo
// chiaro. Il tabellone dell'officina resta com'è: lo esclude il CSS (body.vista-tabellone).
(function () {
  var temaQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function temaScelto() { try { return JSON.parse(localStorage.getItem('planning-vista-v1') || '{}').tema || 'chiaro'; } catch (e) { return 'chiaro'; } }
  function temaApplica() {
    var t = temaScelto(), scuro = t === 'scuro' || (t === 'sistema' && !!temaQuery && temaQuery.matches);
    document.documentElement.setAttribute('data-tema', scuro ? 'scuro' : 'chiaro');
    barra();
  }
  // barra di stato del telefono dello stesso colore dell'intestazione (2026-12-02): bianca, blu scuro nel tema scuro,
  // blu notte sul tabellone dell'officina
  function barra() {
    var m = document.querySelector('meta[name="theme-color"]'); if (!m) return;
    var tab = document.body && document.body.classList.contains('vista-tabellone');
    m.setAttribute('content', tab ? '#0d1a2a' : document.documentElement.getAttribute('data-tema') === 'scuro' ? '#16222f' : '#ffffff');
  }
  document.addEventListener('DOMContentLoaded', function () {
    barra();
    if (window.MutationObserver) new MutationObserver(barra).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  });
  temaApplica();
  if (temaQuery && temaQuery.addEventListener) temaQuery.addEventListener('change', temaApplica);
  window.addEventListener('storage', temaApplica); // un'altra scheda ha cambiato la scelta
  window.addEventListener('preferenze', temaApplica); // il guscio ha appena salvato le preferenze mandate dal server
})();
