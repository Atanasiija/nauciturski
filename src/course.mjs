import { moduli, pitanja, besplatno } from './data.mjs';
import { put, pitanjaHtml, klip } from './layout.mjs';
import { trajekt } from './scene.mjs';
const BOJE = ['crvena', 'roze2', 'nar', 'krem'];
const slobodni = new Set(besplatno.map(l => l.br));
const katanac = '<span class="znak zak"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3"/><path d="M5 11h14v9H5z"/></svg><span class="sr">Otključava se kad postaneš član</span></span>';
export const course = `
<section class="k-hero crvena">
  <div><p class="nivo">Osnovni nivo</p><h1>Od „merhaba“ do celog dana na turskom</h1>
  <p class="uvod">Turski za početnike u 45 kratkih videa i 10 modula. Petnaest minuta dnevno, i za mesec i po dana pričaš o sebi, naručuješ, cenkaš se i hvataš fraze iz serija.</p>
  <div class="dugmad"><a class="dugme" href="${put.dom}#clan">Postani član</a><a class="dugme prazno" href="${put.dom}#besplatno">Probaj besplatno</a></div></div>
  <div class="k-slika okvir">${klip('avion', 'Avion leti od kuće do mosta u Istanbulu', 'aktivan')}</div>
</section>

<nav class="stanice" aria-label="Moduli"><div class="stanice-in"><svg class="brodic" viewBox="-165 -140 340 200" aria-hidden="true">${trajekt}</svg>${moduli.map(m => `<a href="#modul-${m.br}" aria-label="Modul ${m.br}: ${m.ime}">${m.br}</a>`).join('')}</div></nav>

<div class="moduli">${moduli.map(m => `<section class="modul" id="modul-${m.br}">
  <div class="m-glava ${BOJE[m.br % 4]}"><span class="m-br" aria-hidden="true">${m.br}</span><h2>${m.ime}</h2><p>Na kraju ${m.umes}.</p></div>
  <ol class="m-lekcije">${m.lekcije.map(([br, n, o]) => `<li><img src="assets/covers/${br}.webp" alt="" width="560" height="315" loading="lazy"><div><h3><span>${br}</span> ${n}</h3><p>${o}</p></div>${slobodni.has(br) ? '<span class="znak slob">Besplatno</span>' : katanac}</li>`).join('')}</ol>
</section>`).join('\n')}</div>

<section class="faq roze"><h2>Još nešto te zanima?</h2>${pitanjaHtml([pitanja[2], pitanja[5], pitanja[6], pitanja[8]])}</section>

<section class="k-kraj crvena"><h2 lang="tr">Hadi, başlayalım!</h2><p>Ajde, krećemo. Istanbul te čeka.</p><div class="dugmad"><a class="dugme" href="${put.dom}#clan">Postani član</a><a class="dugme prazno" href="${put.dom}#pitaj">Pitaj me nešto</a></div></section>`;
