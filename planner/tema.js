// Tema chiaro, scuro o da sistema (2026-12-01, chiesto dal titolare). La scelta sta nelle preferenze di questo computer
// (Impostazioni → Aspetto, chiave planning-vista-v1); qui si applica prima che la pagina si disegni, così non c'è il lampo
// chiaro. Il tabellone dell'officina resta com'è: lo esclude il CSS (body.vista-tabellone).
(function () {
  var temaQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function temaScelto() { try { return JSON.parse(localStorage.getItem('planning-vista-v1') || '{}').tema || 'chiaro'; } catch (e) { return 'chiaro'; } }
  function temaApplica() {
    var t = temaScelto(), scuro = t === 'scuro' || (t === 'sistema' && !!temaQuery && temaQuery.matches);
    document.documentElement.setAttribute('data-tema', scuro ? 'scuro' : 'chiaro');
  }
  temaApplica();
  if (temaQuery && temaQuery.addEventListener) temaQuery.addEventListener('change', temaApplica);
  window.addEventListener('storage', temaApplica); // un'altra scheda ha cambiato la scelta
  window.addEventListener('preferenze', temaApplica); // il guscio ha appena salvato le preferenze mandate dal server
})();
