/* Vinska kuća Matić – rano pokretanje (prije prvog iscrtavanja).
   Postavlja klase na <html>: js, intro-on i intro-lock (uvodna animacija), pt-in (prijelaz stranica), cookie-open (kartica kolačića).
   Botovi i pretraživači ne dobivaju intro (radi SEO-a). Sve je funkcionalno nužna pohrana. */
(function () {
  var d = document.documentElement, c = d.classList;
  c.add('js');
  var bot = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|whatsapp|telegram|linkedin|pinterest/i.test(navigator.userAgent);
  try {
    var ls = localStorage, ss = sessionStorage, base = d.getAttribute('data-base') || '/';
    // Vraćanje na odabrani jezik pri dolasku izvana na početnu
    var lang = ls.getItem('mv_lang');
    if (lang && /^(en|de|it)$/.test(lang) && location.pathname === base && (!document.referrer || document.referrer.indexOf(location.origin) !== 0)) {
      location.replace(base + lang + '/');
      return;
    }
    if (ls.getItem('mv_cursor') !== 'off') c.add('cursor-on');
    if (bot) return;
    // Nema valjane privole → pojavit će se kartica kolačića: unaprijed rezerviraj mjesto (bez skakanja sadržaja)
    var ok = false;
    try { var k = JSON.parse(ls.getItem('mv_consent') || 'null'); ok = !!k && k.v === 1 && Date.now() - k.ts < 183 * 864e5; } catch (e2) {}
    if (!ok) c.add('cookie-open');
    var pt = ss.getItem('mv_pt');
    if (pt) {
      ss.removeItem('mv_pt');
      if (/^#[0-9a-f]{6}$/i.test(pt)) d.style.setProperty('--pt-c', pt);
      c.add('pt-in');
    } else if (!ss.getItem('mv_intro') && !d.hasAttribute('data-no-intro')) {
      c.add('intro-on', 'intro-lock');
      // osigurač: ako se glavna skripta ne učita, stranica se ipak može skrolati
      setTimeout(function () { c.remove('intro-lock'); }, 9000);
    }
  } catch (e) {}
})();
