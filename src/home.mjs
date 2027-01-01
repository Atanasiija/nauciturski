import { site, besplatno, utisci, pitanja, moduli } from './data.mjs';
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
  ['karte', 'Društvo slavi karte za put', 'Praviš planove za vikend i sledeće leto.', 'e'],
];

export const home = `
<section class="hero">
  <div class="zraci" aria-hidden="true"></div>
  <div class="hero-tekst">
    <h1><span class="red1">Nauči</span> <span class="red2">turski.</span> <span class="red3">Onaj pravi.</span></h1>
    <p class="uvod"><strong>Online kurs turskog za početnike, ceo na srpskom.</strong> Kratki videi i rečenice koje se stvarno čuju u Istanbulu, a ne u udžbeniku.</p>
    <div class="dugmad"><a class="dugme" href="#besplatno">Probaj besplatno</a><a class="dugme prazno" href="${put.kurs}">Vidi plan kursa</a></div>
    <ul class="brojke"><li><b>45</b> kratkih videa</li><li><b>10</b> modula</li><li><b>3</b> lekcije besplatno</li></ul>
  </div>
  <div class="hero-slika">${hero}
    <button class="rec r1" type="button" data-prevod="Ajde!"><span lang="tr">Hadi!</span></button>
    <button class="rec r2" type="button" data-prevod="Jedan čaj?"><span lang="tr">Bir çay?</span></button>
    <button class="rec r3" type="button" data-prevod="Polako"><span lang="tr">Yavaş yavaş</span></button>
    <p class="rukom klikni">klikni na reč</p>
  </div>
</section>

<section class="mamci krem" id="zvuci-poznato">
  <h2>Zvuči poznato?</h2>
  <ul class="mamci-lista">${mamci.map(([q, v, alt, tr, sr], i) => `
    <li${i ? '' : ' class="on"'}><button type="button" aria-expanded="${!i}" aria-controls="m${i}"><span>${q}</span></button>
      <div class="mamac" id="m${i}"><div class="okvir">${klip(v, alt, 'aktivan')}</div><p class="oblacic"><b lang="tr">${tr}</b><span>${sr}</span></p></div></li>`).join('')}
  </ul>
</section>

<section class="let" aria-labelledby="let-h">
  <div class="let-lepljivo">${mapa}
    <div class="let-tekst">
      <h2 id="let-h" class="korak on">Od Beograda do Istanbula. Uči usput.</h2>
      <p class="korak">Komšija, čarapa, jastuk, sat, kašika. Ove turske reči već govoriš, samo ih malo drugačije izgovaraš.</p>
      <p class="korak">Stigli smo. Početak već znaš, a ostatak puta prelaziš sa mnom.</p>
    </div>
  </div>
</section>

<section class="umeces crvena">
  <h2>Šta ćeš znati posle kursa</h2>
  <div class="bento">${umeces.map(([v, alt, t, k]) => `
    <figure class="plocica ${k}" data-hover>${klip(v, alt)}<figcaption>${t}</figcaption></figure>`).join('')}
    <div class="plocica f"><p lang="tr" class="velika-rec">teşekkür ederim</p><p>I da, ovo ćeš pročitati naglas bez zastajkivanja.</p></div>
  </div>
</section>

<section class="besplatno krem" id="besplatno">
  <div class="naslov-red"><h2>Prvo probaj.<br>Tri lekcije su besplatne.</h2><p>Bez prijave i bez kartice. Ako ti se svidi kako objašnjavam, nastavljamo zajedno.</p></div>
  <div class="lekcije">${besplatno.map(l => `
    <article class="lekcija" data-hover>
      <div class="ekran">${klip(l.klip, 'Animacija iz lekcije ' + l.naslov)}<img class="cover" src="assets/covers/${l.br}-big.webp" alt="Lekcija ${l.br}: ${l.naslov}" width="1280" height="720" loading="lazy">
      ${l.video ? `<button class="pusti" type="button" data-video="${l.video}" aria-label="Pusti lekciju ${l.naslov}"><svg viewBox="0 0 24 24"><path d="M7 4l13 8l-13 8z"/></svg></button>` : '<span class="uskoro">Uskoro</span>'}</div>
      <h3>${l.naslov}</h3><p>${l.opis}</p>
    </article>`).join('')}
  </div>
</section>

<section class="o-meni roze" id="o-meni">
  <div class="portret">${skica}<p class="rukom">ovo sam ja, 22</p></div>
  <div class="prica">
    <h2>Selam!<br>Ja sam Atanasija.</h2>
    <p>Turski nisam naučila iz udžbenika. Naučila sam ga u Istanbulu: tamo sam živela, išla u letnju školu turskog i vraćala se više puta nego što mogu da izbrojim. Ostalo su uradile serije i muzika.</p>
    <p>Danas ga govorim tečno, a u Turskoj me zbog izgovora često zamene za svoju.</p>
    <p>Zato te ne učim pravila napamet. Učim te kako se stvarno priča: šta kažeš konobaru, kako se javiš komšinici i šta znači ono što u serijama viču na svake dve minute.</p>
  </div>
  <div class="polaroidi">
    <figure><img src="assets/img/foto-2.webp" alt="Kaldrmisana ulica u Istanbulu sa starim crvenim autom" width="640" height="800" loading="lazy"></figure>
    <figure><img src="assets/img/foto-1.webp" alt="Turska kafa u šarenoj šoljici" width="640" height="800" loading="lazy"></figure>
    <figure><img src="assets/img/foto-3.webp" alt="Galebovi iznad krovova Istanbula" width="640" height="800" loading="lazy"></figure>
    <p class="rukom">moje fotke, moj Istanbul</p>
  </div>
</section>

<section class="utisci nar" id="utisci">
  <h2>Razglednice polaznika</h2>
  <p class="pod">${utisci.some(u => u.primer) ? 'Kurs tek kreće, pa su ovo primeri. Prve prave razglednice pišu prvi polaznici. Okreni ih.' : 'Okreni razglednicu i pročitaj kako im je bilo.'}</p>
  <div class="razglednice">${utisci.map((u, i) => `
    <button class="razglednica k${i}" type="button" aria-pressed="false">
      <span class="okret">
        <span class="lice"><img src="assets/img/${u.slika}.webp" alt="${u.alt}" width="960" height="540" loading="lazy"><em>${u.pozdrav}</em></span>
        <span class="naledje"><span class="tekst">${u.tekst}</span><span class="adresa"><span class="marka"><img src="assets/img/${u.slika}.webp" alt="" width="96" height="54" loading="lazy"></span>${u.primer ? '<span class="zig">primer</span>' : ''}<span class="ime">${u.ime}</span></span></span>
      </span>
    </button>`).join('')}
  </div>
</section>

<section class="plan krem">
  <div class="naslov-red"><h2>Deset stanica do prvog pravog razgovora</h2><p>Svaki modul je jedna stanica. Kreneš od slova, a završiš jednim celim danom u Istanbulu.</p></div>
  <ol class="linija">${moduli.map(m => `<li><span class="tacka">${m.br}</span><b>${m.ime}</b><span class="n">${m.lekcije.length} videa</span></li>`).join('')}</ol>
  <a class="dugme tamno" href="${put.kurs}">Otvori ceo plan i program</a>
</section>

<section class="dobijas roze">
  <h2>Uz videe te čeka i ovo</h2>
  <div class="dobijas-mreza">
    <div class="sertifikat" data-nagib><div class="papir">${logo()}<p class="s-naslov">Sertifikat</p><p class="s-ime rukom">Tvoje ime</p><p>ima završen osnovni nivo turskog jezika</p>${pecat}<p class="s-potpis rukom">Atanasija</p></div></div>
    <div class="dobijas-tekst"><h3>Sertifikat sa tvojim imenom</h3><p>Stiže posle završnog testa. Možeš da ga odštampaš, zakačiš na frižider ili pošalješ mami.</p></div>
    <button type="button" class="poklon" aria-label="Otvori kutiju sa nagradom iznenađenja">${poklon}</button>
    <div class="dobijas-tekst"><h3>Nagrada iznenađenja</h3><p>Čeka te na samom kraju kursa. Šta je unutra? Ne govorim, moraš da stigneš do kraja.</p></div>
  </div>
  <ul class="jos"><li><h3>Tri pitanja posle lekcije</h3><p>Odmah vidiš šta je ostalo u glavi, a šta treba da pogledaš ponovo.</p></li><li><h3>Test posle modula</h3><p>Možeš da ga ponavljaš koliko hoćeš.</p></li><li><h3>Priručnik u PDF-u</h3><p>Najvažnije reči i nastavci na jednom mestu.</p></li></ul>
</section>

<section class="upis crvena" id="upis">
  <h2>Tvoja karta za Istanbul</h2>
  <div class="karta"><div class="karta-levo">
      <p class="relacija"><span><b>BEG</b>Beograd</span><svg viewBox="0 0 120 40" aria-hidden="true"><path d="M4 30Q60 -12 116 30" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/></svg><span><b>IST</b>Istanbul</span></p>
      <dl><div><dt>Kurs</dt><dd>nauciturski, osnovni nivo</dd></div><div><dt>Sadržaj</dt><dd>45 videa, testovi, priručnik, sertifikat</dd></div><div><dt>Plaćanje</dt><dd>jednom, bez pretplate</dd></div></dl>
    </div><div class="karta-desno"><p class="cena"><span>Cena</span><b>${site.cena || 'objavljujem uskoro'}</b></p><a class="dugme" href="${kupiLink}"${site.kupi ? '' : ' rel="noopener"'}>${kupiTekst}</a>${site.kupi ? '' : '<p class="sitno">Početak upisa objavljujem prvo na Instagramu.</p>'}</div></div>
</section>

<section class="faq krem" id="pitanja">
  <h2>Česta pitanja</h2>
  ${pitanjaHtml(pitanja)}
</section>
<dialog class="plejer" aria-label="Video lekcija"><form method="dialog"><button aria-label="Zatvori">Zatvori</button></form><video controls playsinline></video></dialog>`;
