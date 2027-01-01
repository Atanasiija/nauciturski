import { moduli, pitanja, besplatno } from './data.mjs';
import { put, pitanjaHtml, klip, kupiLink, kupiTekst } from './layout.mjs';
import { site } from './data.mjs';
import { trajekt } from './scene.mjs';
const BOJE = ['crvena', 'roze2', 'nar', 'krem'];
const slobodni = new Set(besplatno.map(l => l.br));
const koraci = [
  ['Situacija', 'Svaka lekcija kreće iz života: kafić, taksi, komšinica na prozoru.'],
  ['Jedna nova stvar', 'Jedno pravilo ili jedna grupa reči, na srpskom i sa puno primera.'],
  ['Pričaj kao lokalac', 'Izraz koji se stvarno čuje na ulici, a retko piše u udžbeniku.'],
  ['Ponovi naglas', 'Ja izgovorim, ti ponoviš. Tako izgovor ulazi u uho.'],
  ['Tri pitanja', 'Kratka provera, pa odmah vidiš tačan odgovor i zašto je tačan.'],
];
export const course = `
<section class="k-hero roze">
  <div><h1>Plan i program kursa turskog za početnike</h1>
  <p class="uvod">45 kratkih videa u 10 modula, ukupno oko četiri i po sata. Krećeš od slova, a na kraju sam ili sama prolaziš kroz ceo dan u Istanbulu: od jutarnjeg čaja do večere.</p>
  <div class="dugmad"><a class="dugme" href="${put.dom}#besplatno">Probaj besplatno</a><a class="dugme prazno" href="#modul-0">Pogledaj lekcije</a></div></div>
  <div class="k-slika okvir">${klip('avion', 'Avion leti od kuće do mosta u Istanbulu', 'aktivan')}</div>
</section>

<section class="ukratko krem">
  <h2>Kurs ukratko</h2>
  <dl><div><dt>Za koga</dt><dd>Za potpune početnike koji govore srpski, hrvatski, bosanski ili crnogorski</dd></div>
  <div><dt>Nivo</dt><dd>Osnovni, kreće od nule</dd></div>
  <div><dt>Trajanje</dt><dd>45 videa od po 4 do 8 minuta</dd></div>
  <div><dt>Jezik predavanja</dt><dd>Srpski</dd></div>
  <div><dt>Vežbe</dt><dd>Tri pitanja posle lekcije, test posle modula, veliki završni test</dd></div>
  <div><dt>Na kraju</dt><dd>Sertifikat sa tvojim imenom i nagrada iznenađenja</dd></div></dl>
</section>

<section class="koraci roze2">
  <h2>Kako izgleda jedna lekcija</h2>
  <ol>${koraci.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</section>

<nav class="stanice" aria-label="Moduli"><div class="stanice-in"><svg class="brodic" viewBox="-165 -140 340 200" aria-hidden="true">${trajekt}</svg>${moduli.map(m => `<a href="#modul-${m.br}" aria-label="Modul ${m.br}: ${m.ime}">${m.br}</a>`).join('')}</div></nav>

${moduli.map(m => `<section class="modul ${BOJE[m.br % 4]}" id="modul-${m.br}">
  <div class="m-glava"><span class="m-br" aria-hidden="true">${m.br}</span><div><h2>${m.ime}</h2><p>Na kraju modula ${m.umes}.</p></div></div>
  <ol class="m-lekcije" style="--n:${{ 5: 5, 6: 3 }[m.lekcije.length] || 4}">${m.lekcije.map(([br, n, o]) => `<li><img src="assets/covers/${br}.webp" alt="" width="560" height="315" loading="lazy"><h3><span>${br}</span> ${n}</h3><p>${o}</p>${slobodni.has(br) ? '<span class="znak slob">Besplatno</span>' : '<span class="znak zak"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3"/><path d="M5 11h14v9H5z"/></svg><span class="sr">Otključava se kupovinom</span></span>'}</li>`).join('')}</ol>
</section>`).join('\n')}

<section class="kome krem">
  <div><h2>Kurs je za tebe ako…</h2><ul><li>gledaš turske serije i hoćeš da ih razumeš</li><li>putuješ u Tursku i želiš da se snađeš bez engleskog</li><li>maštaš o životu u Istanbulu</li><li>imaš 15 minuta dnevno, a ne dva sata</li></ul></div>
  <div><h2>Nije za tebe ako…</h2><ul><li>već vodiš razgovore na turskom</li><li>spremaš zvaničan ispit iz turskog</li><li>tražiš kurs pun gramatičkih tabela</li></ul></div>
</section>

<section class="faq roze"><h2>Još nešto te zanima?</h2>${pitanjaHtml([pitanja[2], pitanja[5], pitanja[6], pitanja[8]])}</section>

<section class="k-kraj crvena"><h2>Hadi, başlayalım!</h2><p>Ajde, krećemo. Prve tri lekcije su besplatne.</p><div class="dugmad"><a class="dugme" href="${put.dom}#besplatno">Probaj besplatno</a><a class="dugme prazno" href="${kupiLink}"${site.kupi ? '' : ' rel="noopener"'}>${kupiTekst}</a></div></section>`;
