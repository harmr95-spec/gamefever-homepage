/**
 * Welches Supabase-Projekt sprechen die Seiten an? Standard: Live. Links aus dem Staging-Projekt (Test-Apps „Game Fever
 * Dev“/„Game Fever Test“) tragen `?umgebung=test` – das setzen die E-Mail-Vorlagen im Staging-Projekt. Dann: Staging-
 * Projekt, Captcha mit dem Cloudflare-Test-Schlüssel und ein Hinweis „Testumgebung“ oben auf der Seite.
 * Genutzt von: confirm/, reset-password/, konto-loeschen/ (admin/ bleibt fest auf Live).
 * Öffentliche Werte (Publishable Keys); Schutz durch Row Level Security.
 */
(function () {
  var test = new URLSearchParams(location.search).get('umgebung') === 'test';
  window.GF_PROJEKT = test
    ? { test: true, url: 'https://yyvdzxoflblitsofxzik.supabase.co', key: 'sb_publishable_gct5vDhmdXnIi4KjSAoPuQ__uQ95a7-' }
    : { test: false, url: 'https://ytouhihzxqyyyfsakgym.supabase.co', key: 'sb_publishable_Dd1WBx9H8M5DwidvoP5-Iw__dSaBz3P' };

  if (test) {
    document.addEventListener('DOMContentLoaded', function () {
      var hinweis = document.createElement('div');
      hinweis.textContent = 'Testumgebung (Staging)';
      hinweis.setAttribute('role', 'note');
      hinweis.style.cssText =
        'position:fixed;top:0;left:0;right:0;z-index:1000;padding:6px;text-align:center;font:700 13px/1.3 sans-serif;' +
        'background:#E9B949;color:#1C2A21';
      document.body.appendChild(hinweis);
    });
  }
})();
