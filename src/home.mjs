import { site, besplatno, utisci, pitanja, kursevi, fotke } from './data.mjs';
import { put, klip, pitanjaHtml, kupiLink, kupiTekst, logo } from './layout.mjs';
import { hero, mapa, poklon, pecat } from './scene.mjs';
import { readFileSync } from 'node:fs';
const skica = readFileSync(new URL('./skica.svg', import.meta.url), 'utf8');

// problem, klip, opis klipa, turski odgovor, prevod
const mamci = [
  ['Ideš u Istanbul, a ne znaš da se cenkaš?', 'cenkanje', 'Prodavac na bazaru spušta cenu šala', 'Biraz indirim olur mu?', 'Može mali popust?'],
  ['Gledaš serije, a oči su ti stalno na titlu?', 'serija', 'Devojka i mačka gledaju seriju', 'Yok artık!', 'Ma nemoj!'],
  ['Želiš život u Istanbulu, a ne znaš odakle da počneš?', 'mapa', 'Devojka sa mapom traži put po gradu', 'Hadi, başlayalım!', 'Ajde, krećemo!'],
  ['Hoćeš čaj, a konobar ti odgovara na engleskom?', 'kafic', 'Konobar donosi čaj pored mora', 'Bir çay alabilir miyim?', 'Može jedan čaj?'],
  ['Pevaš turske pesme, a pojma nemaš o čemu su?', 'pesma', 'Devojka peva u četku ispred ogledala', 'Bu şarkıya bayılıyorum!', 'Obožavam ovu pesmu!'],
  ['Taksista priča, a ti samo klimaš glavom?', 'taksi', 'Žuti taksi u istanbulskoj gužvi', 'Burada inebilir miyim?', 'Mogu ovde da izađem?'],
];
const umeces = [
  ['lokanta', 'Kuvar sipa jelo u lokanti', 'Naručuješ ručak i znaš šta ti stiže na sto.', 'a'],
  ['dolmus', 'Putnici u dolmušu dodaju novac', 'Platiš dolmuš i siđeš baš gde treba.', 'b'],
  ['komsinice', 'Komšinice ćaskaju sa prozora', 'Pričaš o sebi, porodici i svom danu.', 'c'],
  ['drama', 'Scena iz serije: on stiže sa ružama usred grmljavine', 'Prepoznaješ fraze iz serija pre titla.', 'd'],
  ['bazar', 'Šarene lampe na Kapali čaršiji', 'Cenkaš se na čaršiji, i to na turskom.', 'f'],
  ['karte', 'Društvo slavi karte za put', 'Praviš planove za vikend i sledeće leto.', 'e'],
];
const strelica = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6l-6 6"/></svg>';

export const home = `
<section class="hero">
  <div class="zraci" aria-hidden="true"></div>
  <div class="hero-tekst">
    <h1><span class="red1">Nauči</span> <span class="red2">turski.</span> <span class="red3">Onaj pravi.</span></h1>
    <p class="uvod"><strong>Online kurs turskog, ceo na srpskom.</strong> Od prve reči do serija bez titla, kroz rečenice koje se stvarno čuju u Istanbulu.</p>
    <div class="dugmad"><a class="dugme" href="#besplatno">Probaj besplatno</a><a class="dugme prazno" href="#clan">Postani član</a></div>
  </div>
  <div class="hero-slika">${hero}
    <button class="rec r1" type="button" data-prevod="Ajde!"><span lang="tr">Hadi!</span></button>
    <button class="rec r2" type="button" data-prevod="Jedan čaj?"><span lang="tr">Bir çay?</span></button>
    <button class="rec r3" type="button" data-prevod="Polako"><span lang="tr">Yavaş yavaş</span></button>
    <p class="klikni"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5a1.8 1.8 0 0 1 3.6 0v5l5 1.2q2 .6 1.6 2.8l-.9 4.4q-.5 2.6-3 2.6h-3.2q-1.5 0-2.5-1.2L5.5 15q-.8-1.300.4-2.100t2.200.3L9 14z"/></svg>Dodirni reči i saznaj šta znače</p>
  </div>
</section>

<section class="o-meni krem" id="o-meni">
  <div class="om-gore">
    <div class="portret">${skica}</div>
    <div class="prica">
      <h2>Selam! Ja sam Atanasija.</h2>
      <p class="krupno">Turski nisam naučila iz udžbenika. Naučila sam ga u Istanbulu.</p>
      <p>Tamo sam živela, išla u letnju školu turskog i vraćala se više puta nego što mogu da izbrojim. Ostalo su uradile serije i muzika. Danas ga govorim tečno, a u Turskoj me zbog izgovora često zamene za svoju.</p>
      <p>Sad ti prenosim baš to: šta kažeš konobaru, kako se javiš komšinici i šta znači ono što u serijama viču na svake dve minute.</p>
    </div>
  </div>
  <div class="fotke"><ul tabindex="0" aria-label="Moje fotke iz Istanbula">${fotke.map(([f, alt, tr, sr]) => `
    <li><button type="button" class="foto"><span class="foto-luk"><img src="assets/img/f-${f}.webp" alt="${alt}" width="560" height="700" loading="lazy"></span><span class="foto-rec"><b lang="tr">${tr}</b><em>${sr}</em></span></button></li>`).join('')}
  </ul></div>
  <p class="rukom fotke-pod">moje fotke, moj Istanbul</p>
</section>

<section class="mamci roze" id="zvuci-poznato">
  <h2>Zvuči poznato?</h2>
  <ul class="mamci-lista">${mamci.map(([q, v, alt, tr, sr], i) => `
    <li${i ? '' : ' class="on"'}><button type="button" aria-expanded="${!i}" aria-controls="m${i}"><span>${q}</span></button>
      <div class="mamac" id="m${i}"><div class="okvir">${klip(v, alt, 'aktivan')}</div><p class="oblacic"><b lang="tr">${tr}</b><span>${sr}</span></p></div></li>`).join('')}
  </ul>
</section>

<section class="umeces crvena">
  <h2>A evo tebe posle kursa</h2>
  <div class="bento">${umeces.map(([v, alt, t, k]) => `
    <figure class="plocica ${k}" data-hover>${klip(v, alt)}<figcaption>${t}</figcaption></figure>`).join('')}
  </div>
</section>

<section class="besplatno krem" id="besplatno">
  <div class="naslov-red"><h2>Prve tri lekcije su moj poklon</h2><p>Bez prijave i bez kartice. Pusti ih redom i na kraju treće već čitaš turski naglas.</p></div>
  <div class="lekcije">${besplatno.map(l => `
    <article class="lekcija" data-hover>
      <div class="ekran">${klip(l.klip, 'Animacija iz lekcije ' + l.naslov)}<img class="cover" src="assets/covers/${l.br}-big.webp" alt="Lekcija ${l.br}: ${l.naslov}" width="1280" height="720" loading="lazy">
      ${l.video ? `<button class="pusti" type="button" data-video="${l.video}" aria-label="Pusti lekciju ${l.naslov}"><svg viewBox="0 0 24 24"><path d="M7 4l13 8l-13 8z"/></svg></button>` : '<span class="uskoro">Uskoro</span>'}</div>
      <h3>${l.naslov}</h3><p>${l.opis}</p>
    </article>`).join('')}
  </div>
</section>

<section class="clan crvena" id="clan">
  <div class="clan-glava"><h2>Postani član</h2><ol class="tri"><li>Izaberi kurs</li><li>Plati jednom</li><li>Uči kad god hoćeš</li></ol></div>
  <div class="karta"><div class="karta-levo">
      <p class="relacija"><span><b>BEG</b>Beograd</span><svg viewBox="0 0 120 40" aria-hidden="true"><path d="M4 30Q60 -12 116 30" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/></svg><span><b>IST</b>Istanbul</span></p>
      <h3>Osnovni nivo: tvoja karta za Istanbul</h3>
      <ul class="stavke"><li>45 kratkih video lekcija</li><li>Pitanja posle svake lekcije</li><li>Test posle svakog modula</li><li>Priručnik u PDF-u</li><li>Sertifikat sa tvojim imenom</li><li>Nagrada iznenađenja na kraju</li></ul>
      <a class="veza" href="${put.kurs}">Pogledaj sve lekcije ${strelica}</a>
    </div><div class="karta-desno"><p class="cena"><span>${site.cena ? 'Plaćaš jednom' : 'Upis se otvara'}</span><b>${site.cena || 'uskoro'}</b></p><a class="dugme" href="${kupiLink}"${site.kupi ? '' : ' rel="noopener"'}>${kupiTekst}</a><p class="sitno">${site.kupi ? 'Bez mesečne pretplate.' : 'Cenu i početak upisa prvo objavljujem na Instagramu. Plaćaš jednom, bez pretplate.'}</p></div></div>
  <div class="polasci"><p class="polasci-naslov">Sledeći polasci</p><ul>${kursevi.filter(k => !k.spreman).map(k => `<li><b>${k.ime}</b><span>${k.opis}</span><em>u pripremi</em></li>`).join('')}</ul></div>
</section>

<section class="dobijas roze">
  <h2>Na kraju te čekaju dve stvari</h2>
  <div class="dobijas-mreza">
    <div class="dobijas-deo"><div class="sertifikat" data-nagib><div class="papir">${logo()}<p class="s-naslov">Sertifikat</p><p class="s-ime rukom">Tvoje ime</p><p>ima završen osnovni nivo turskog jezika</p>${pecat}<p class="s-potpis rukom">Atanasija</p></div></div>
    <h3>Sertifikat sa tvojim imenom</h3><p>Odštampaj ga, zakači na frižider ili pošalji mami.</p></div>
    <div class="dobijas-deo"><button type="button" class="poklon" aria-label="Otvori kutiju sa nagradom iznenađenja">${poklon}</button>
    <h3>Nagrada iznenađenja</h3><p>Šta je unutra? Ne govorim. Stigni do kraja pa ćeš videti.</p></div>
  </div>
</section>

<section class="utisci nar" id="utisci">
  <h2>Razglednice članova</h2>
  <p class="pod">${utisci.some(u => u.primer) ? 'Ovde stižu razglednice prvih članova. Ove su primeri, sledeća može biti tvoja.' : 'Okreni razglednicu i pročitaj kako im je bilo.'}</p>
  <div class="razglednice">${utisci.map((u, i) => `
    <button class="razglednica k${i}" type="button" aria-pressed="false">
      <span class="okret">
        <span class="lice"><img src="assets/img/${u.slika}.webp" alt="${u.alt}" width="960" height="540" loading="lazy"><em>${u.pozdrav}</em></span>
        <span class="naledje"><span class="tekst">${u.tekst}</span><span class="adresa"><span class="marka"><img src="assets/img/${u.slika}.webp" alt="" width="96" height="54" loading="lazy"></span>${u.primer ? '<span class="zig">primer</span>' : ''}<span class="ime">${u.ime}</span></span></span>
      </span>
    </button>`).join('')}
  </div>
</section>

<section class="let" aria-labelledby="let-h">
  <div class="let-lepljivo">${mapa}
    <div class="let-tekst">
      <h2 id="let-h" class="korak on">Od Beograda do Istanbula. Uči usput.</h2>
      <p class="korak">Komšija, čarapa, jastuk, sat, kašika. Ove turske reči već govoriš, samo ih malo drugačije izgovaraš.</p>
      <div class="korak"><p>Stigli smo. Početak već znaš, a ostatak puta prelaziš sa mnom.</p><a class="dugme" href="#clan">Postani član</a></div>
    </div>
  </div>
</section>

<section class="pitaj krem" id="pitaj">
  <form class="pitaj-polje" data-poruka="${site.poruka}"><h2><label for="pitanje">Pitaj me šta god te zanima</label></h2>
    <textarea id="pitanje" rows="4" maxlength="600" placeholder="Atanasija, zanima me…" required></textarea>
    <button class="dugme tamno" type="submit">Pošalji na Instagram</button>
    <p class="sitno" role="status">Pitanje se kopira, otvore se poruke, a ti ga samo nalepiš i pošalješ.</p></form>
  <div class="mreze"><h2>Turski učimo i ovde</h2>
    <a class="mreza ig" href="${site.instagram}" rel="me noopener"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="7" width="34" height="34" rx="10"/><circle cx="24" cy="24" r="8"/><path d="M34 14h.01"/></svg><span><b>Instagram</b>fraze koje Istanbul stvarno koristi</span>${strelica}</a>
    <a class="mreza tt" href="${site.tiktok}" rel="me noopener"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M26 7v24a8 8 0 1 1-8-8M26 7q1 9 11 10"/></svg><span><b>TikTok</b>kratki videi uz koje učiš usput</span>${strelica}</a></div>
</section>

<section class="faq roze" id="pitanja">
  <h2>Česta pitanja</h2>
  ${pitanjaHtml(pitanja)}
</section>
<dialog class="plejer" aria-label="Video lekcija"><form method="dialog"><button aria-label="Zatvori">Zatvori</button></form><video controls playsinline></video></dialog>`;
