import { site } from './data.mjs';

// PREVIEW=1 pravi linkove sa .html, za pregled bez servera.
const P = process.env.PREVIEW === '1';
export const put = { dom: process.env.DOM || (P ? 'index.html' : './'), kurs: process.env.KURS || (P ? 'kurs-turskog.html' : 'kurs-turskog') };
export const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const kupiLink = site.kupi || site.instagram;
export const kupiTekst = site.kupi ? 'Kupi kurs' : 'Zaprati i saznaj prvi';

export const logo = (cls = '') => `<span class="logo ${cls}">nauči<b>turski</b></span>`;

// Prozor sa turskim lukom, isti oblik kao na coverima videa.
export const arch = (x, y, w, h) => {
  const X = v => (x + v * w).toFixed(1), Y = v => (y + v * w).toFixed(1), b = y + h;
  return `M${X(0)} ${b}V${Y(.43)}C${X(0)} ${Y(.25)} ${X(.15)} ${Y(.17)} ${X(.3)} ${Y(.125)}C${X(.4)} ${Y(.095)} ${X(.455)} ${Y(.06)} ${X(.5)} ${Y(0)}C${X(.545)} ${Y(.06)} ${X(.6)} ${Y(.095)} ${X(.7)} ${Y(.125)}C${X(.85)} ${Y(.17)} ${X(1)} ${Y(.25)} ${X(1)} ${Y(.43)}V${b}Z`;
};

// Kratka animacija koja se pusti tek kad je na ekranu ili ispod miša.
export const klip = (ime, alt, mod = 'hover') =>
  `<video class="klip" data-klip="${mod}" muted loop playsinline preload="none" poster="assets/img/${ime}.webp" src="assets/video/${ime}.mp4" width="800" height="450" aria-label="${esc(alt)}"></video>`;

export const pitanjaHtml = lista => `<div class="pitanja">${lista.map(([q, a]) =>
  `<details name="faq"><summary><h3>${q}</h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary><p>${a}</p></details>`).join('')}</div>`;

const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

export const stranica = ({ putanja, naslov, opis, graf, telo, klasa = '', robots = 'index, follow, max-image-preview:large', koren = '' }) => {
  const url = site.url + putanja;
  return `<!DOCTYPE html>
<html lang="sr-Latn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(naslov)}</title>
${P ? `<meta name="claude:search" content="Pregled prodajnog sajta za online kurs turskog nauciturski: početna strana i strana sa planom i programom, crveno, roze i krem, sa animiranim ilustracijama i mapom leta od Beograda do Istanbula.">\n` : ''}<meta name="description" content="${esc(opis)}">
<meta name="robots" content="${site.objavljen ? robots : 'noindex, nofollow'}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#E30A17">
<meta property="og:type" content="website">
<meta property="og:site_name" content="nauciturski">
<meta property="og:locale" content="sr_RS">
<meta property="og:title" content="${esc(naslov)}">
<meta property="og:description" content="${esc(opis)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/assets/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Nauči turski. Onaj pravi. Online kurs turskog za početnike.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${koren}assets/img/ikona.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${koren}assets/img/ikona-180.png">
<link rel="preload" href="${koren}assets/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${koren}assets/stil.css">
${graf ? ld({ '@context': 'https://schema.org', '@graph': graf }) : ''}
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="${klasa}">
<a class="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
<header class="vrh">
  <a href="${koren || put.dom}" aria-label="nauciturski, početna">${logo()}</a>
  <nav aria-label="Glavni meni">
    <a href="${koren}${put.kurs}">Plan kursa</a>
    <a href="${koren || put.dom}#o-meni">O meni</a>
    <a href="${koren || put.dom}#utisci">Utisci</a>
    <a href="${koren || put.dom}#pitanja">Pitanja</a>
  </nav>
  <a class="dugme malo" href="${koren || put.dom}#upis">Upiši se</a>
</header>
<main id="sadrzaj">
${telo}
</main>
<footer class="dno">
  <p class="pozdrav" lang="tr">Görüşürüz!</p>
  <div class="dno-red">
    <p>${logo('svetli')}<br>Online kurs turskog jezika za početnike, na srpskom.</p>
    <nav aria-label="Linkovi na dnu">
      <a href="${koren}${put.kurs}">Plan i program</a>
      <a href="${koren || put.dom}#besplatno">Besplatne lekcije</a>
      <a href="${koren || put.dom}#pitanja">Česta pitanja</a>
      <a href="${site.instagram}" rel="me noopener">Instagram</a>
      <a href="${site.tiktok}" rel="me noopener">TikTok</a>
    </nav>
  </div>
</footer>
<script src="${koren}assets/skripta.js" defer></script>
</body>
</html>
`;
};
