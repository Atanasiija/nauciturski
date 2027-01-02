import { site } from './data.mjs';
import { lukovi } from './scene.mjs';

// PREVIEW=1 pravi linkove sa .html, za pregled bez servera.
const P = process.env.PREVIEW === '1';
export const put = { dom: process.env.DOM || (P ? 'index.html' : './'), kurs: process.env.KURS || (P ? 'kurs-turskog.html' : 'kurs-turskog') };
export const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const kupiLink = site.kupi || site.instagram;
export const kupiTekst = site.kupi ? 'Kupi kurs i postani član' : 'Zaprati me na Instagramu';

export const logo = (cls = '') => `<span class="logo ${cls}">nauči<b>turski</b></span>`;

// Kratka animacija koja se pusti tek kad je na ekranu ili ispod miša.
export const klip = (ime, alt, mod = 'hover') =>
  `<video class="klip" data-klip="${mod}" muted loop playsinline preload="none" poster="assets/img/${ime}.webp" src="assets/video/${ime}.mp4" width="800" height="450" aria-label="${esc(alt)}"></video>`;

export const pitanjaHtml = lista => `<div class="pitanja">${lista.map(([q, a]) => [q, ...a.split(/(?<=[.!]) (.*)/s)]).map(([q, kratko, ostalo]) =>
  `<details name="faq"><summary><h3>${q}</h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary><div class="odgovor"><p class="kratko">${kratko}</p><p>${ostalo}</p></div></details>`).join('')}</div>`;

const kucica = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7l8 7v9h-5v-6H9v6H4z"/></svg>';
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

export const stranica = ({ putanja, naslov, opis, graf, telo, klasa = '', robots = 'index, follow, max-image-preview:large', koren = '', intro = false }) => {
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
<meta property="og:image" content="${site.url}/assets/img/podeli.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Nauči turski. Onaj pravi. Turski online, na našem jeziku.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${koren}assets/img/ikona.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${koren}assets/img/ikona-180.png">
<link rel="preload" href="${koren}assets/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${koren}assets/fonts/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${koren}assets/stil.css">
${graf ? ld({ '@context': 'https://schema.org', '@graph': graf }) : ''}
<script>document.documentElement.classList.add('js');${intro ? "try{if(sessionStorage.intro||location.hash)document.documentElement.classList.add('bez-intro');sessionStorage.intro=1}catch(e){}" : ''}</script>
</head>
<body class="${klasa}" id="vrh">
${lukovi}
<a class="preskoci" href="#sadrzaj">Preskoči na sadržaj</a>
${intro ? `<div class="intro" aria-hidden="true"><i class="krilo levo"></i><i class="krilo desno"></i><div class="intro-rec"><span class="wm">${'nauciturski'.split('').map((c, i) => `<b style="--i:${i}">${c}</b>`).join('')}<i></i></span><span class="intro-selam">Selam!</span></div></div>` : ''}
<header class="vrh">
  <a class="vrh-logo" href="${koren || put.dom}#vrh" aria-label="nauciturski, početna">${logo()}</a>
  <nav id="meni" aria-label="Glavni meni">
    <a href="${koren || put.dom}#vrh" data-sek="vrh">${kucica}Početna</a>
    <a href="${koren}${put.kurs}"${klasa === 'kurs' ? ' aria-current="page"' : ''}>Plan kursa</a>
    <a href="${koren || put.dom}#o-meni" data-sek="o-meni">O meni</a>
    <a href="${koren || put.dom}#utisci" data-sek="utisci">Utisci</a>
    <a href="${koren || put.dom}#zajednica" data-sek="zajednica">Zajednica</a>
    <a href="${koren || put.dom}#pitanja" data-sek="pitanja">Pitanja</a>
  </nav>
  <a class="dugme malo" href="${koren || put.dom}#clan">Postani član</a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="meni" aria-label="Meni"><i></i><i></i></button>
</header>
<button class="krug muzika" type="button" aria-pressed="false" aria-label="Muzika" data-pesma="${koren}assets/orijentalna.mp3"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="nota" d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.6"/><circle cx="16.5" cy="16" r="2.6"/><path class="precrtaj" d="M3 3l18 18"/></svg></button>
<a class="krug gore" href="#vrh" aria-label="Nazad na vrh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7l7 7"/></svg></a>
<main id="sadrzaj">
${telo}
</main>
<footer class="dno">
  <div class="kraj"><p class="wm">nauciturski<i></i></p><p class="pozdrav" lang="tr">Görüşürüz!</p><a href="${koren || put.dom}#besplatno">sledeće: tvoja prva lekcija</a></div>
  <div class="dno-red"><a href="${site.instagram}" rel="me noopener" aria-label="Instagram"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="8" width="32" height="32" rx="9"/><circle cx="24" cy="24" r="7.5"/><path d="M33 15h.01"/></svg></a><a href="${site.tiktok}" rel="me noopener" aria-label="TikTok"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M26 8v23a7.5 7.5 0 1 1-7.5-7.5M26 8q1 8.5 10.5 9.5"/></svg></a><!--email_off--><a href="mailto:${site.mejl}" aria-label="Mejl"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="12" width="34" height="25" rx="5"/><path d="M9 16l15 12l15 -12"/></svg></a><!--/email_off--></div>
  <details class="autor"><summary>Muzika</summary><p>„Desert City“, <a href="https://incompetech.com" rel="noopener">Kevin MacLeod</a>, <a href="https://creativecommons.org/licenses/by/4.0/" rel="license noopener">CC BY 4.0</a></p></details>
</footer>
<script src="${koren}assets/skripta.js" defer></script>
</body>
</html>
`;
};
