import { site, besplatno, utisci, pitanja, kursevi, album } from './data.mjs';
import { put, klip, pitanjaHtml, kupiLink, kupiTekst, logo } from './layout.mjs';
import { readFileSync } from 'node:fs';
import { hero, mapa, poklon, pecat, koverta } from './scene.mjs';
// email_off: da Cloudflare ne menja adresu u kodu strane
const mejlLink = `<p class="mejl">ili na mejl<br><!--email_off--><a href="mailto:${site.mejl}">${site.mejl}</a><!--/email_off--></p>`;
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
    <ul class="dobitak"><li><a href="#besplatno"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM10 9l5 3l-5 3z"/></svg>3 lekcije na poklon</a></li><li><a href="#dobijas"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3l5 3l-1.5-8"/></svg>Sertifikat</a></li><li><a href="#dobijas"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7c-7 0-5-6 0 0c5-6 7 0 0 0"/></svg>Nagrada iznenađenja</a></li></ul>
  </div>
  <div class="hero-slika">${hero}
    <button class="rec r1" type="button" data-prevod="Ajde!"><span lang="tr">Hadi!</span></button>
    <button class="rec r2" type="button" data-prevod="Jedan čaj?"><span lang="tr">Bir çay?</span></button>
    <button class="rec r3" type="button" data-prevod="Polako"><span lang="tr">Yavaş yavaş</span></button>
    <p class="klikni"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5a1.8 1.8 0 0 1 3.6 0v5l5 1.2q2 .6 1.6 2.8l-.9 4.4q-.5 2.6-3 2.6h-3.2q-1.5 0-2.5-1.2L5.5 15q-.8-1.3.4-2.1t2.2.3L9 14z"/></svg>Dodirni reči i saznaj šta znače</p>
  </div>
</section>

<section class="besplatno krem" id="besplatno">
  <div class="naslov-red"><h2>Prve tri lekcije su moj poklon</h2><p>Bez prijave i bez kartice. Pusti ih redom i na kraju treće već čitaš turski naglas.</p></div>
  <div class="lekcije">${besplatno.map((l, i) => `
    <article class="lekcija" data-hover>
      <div class="ekran">${klip(l.klip, 'Animacija iz lekcije ' + l.naslov)}<img class="cover" src="assets/covers/${l.br}-big.webp" alt="Lekcija ${l.br}: ${l.naslov}" width="1280" height="720" loading="lazy">
      ${l.video ? `<button class="pusti" type="button" data-video="${l.video}" aria-label="Pusti lekciju ${l.naslov}"><svg viewBox="0 0 24 24"><path d="M7 4l13 8l-13 8z"/></svg></button>` : '<span class="uskoro">Uskoro</span>'}</div>
      <div class="l-tekst"><p class="l-br">${i + 1}. poklon lekcija</p><h3>${l.naslov}</h3><p>${l.opis}</p></div>
    </article>`).join('')}
  </div>
</section>

<section class="dobijas roze" id="dobijas">
  <h2>A na kraju kursa te čeka i ovo</h2>
  <div class="dobijas-mreza">
    <div class="dobijas-deo"><div class="sertifikat" data-nagib><div class="papir">${logo()}<p class="s-naslov">Sertifikat</p><p class="s-ime rukom">Tvoje ime</p><p>ima završen osnovni nivo turskog jezika</p>${pecat}<p class="s-potpis rukom">Atanasija</p></div></div>
    <h3>Sertifikat sa tvojim imenom</h3><p>Položiš završni test i sertifikat je tvoj. Zakači ga na frižider ili pošalji mami.</p></div>
    <div class="dobijas-deo"><button type="button" class="poklon" aria-label="Otvori kutiju sa nagradom iznenađenja">${poklon}</button>
    <h3>Nagrada iznenađenja</h3><p>Šta je unutra? Ne govorim. Stigni do kraja pa ćeš videti.</p></div>
  </div>
</section>

<section class="o-meni krem" id="o-meni">
  <div class="prica">
    <div class="selam"><span class="lik">${skica}</span><h2>Selam! Ja sam Atanasija i naučiću te turski.</h2></div>
    <p class="krupno">Turski nisam naučila iz udžbenika.<br>Naučila sam ga u Istanbulu.</p>
    <p>Tamo sam živela, išla u letnju školu turskog i vraćala se više puta nego što mogu da izbrojim. Zato ti prenosim ono što se stvarno priča: šta kažeš konobaru, kako se javiš komšinici i šta znači ono što u serijama viču na svake dve minute.</p>
    <div class="diploma">${pecat}<p><b>Napredni sertifikat turskog jezika</b>stečen u školi, dok sam bila u Turskoj</p></div>
    <p class="naglas">Kad progovorim turski, ljudi u Turskoj često pomisle da sam baš odatle.</p>
  </div>
  <button type="button" class="spil" aria-haspopup="dialog" aria-label="Otvori album iz letnje škole">${album.slice(0, 3).reverse().map(([f, alt, w, h]) => `<span class="sl"><img src="assets/img/${f}.webp" alt="" width="${w}" height="${h}" loading="lazy"></span>`).join('')}<span class="spil-rec"><b>Moja letnja škola u Istanbulu</b>otvori album</span></button>
</section>
<dialog class="album" aria-label="Album iz letnje škole"><form method="dialog"><p class="rukom">Letnja škola turskog, Istanbul</p><button aria-label="Zatvori album"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></form>
  <ul tabindex="0">${album.map(([f, alt, w, h]) => `<li><img src="assets/img/${f}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy"></li>`).join('')}</ul>
  <div class="album-dugmad"><button type="button" data-smer="-1" aria-label="Prethodna fotka"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6l6 6"/></svg></button><button type="button" data-smer="1" aria-label="Sledeća fotka">${strelica}</button></div></dialog>

<section class="clan crvena" id="clan">
  <h2>Izaberi nivo i postani član</h2>
  <ul class="nivoi">${kursevi.map(k => `<li${k.spreman ? ' class="tu"' : ''}><b>${k.ime}</b><span>${k.opis}</span><em>${k.spreman ? 'Izabrano' : 'Stiže kasnije'}</em></li>`).join('')}</ul>
  <div class="karta"><div class="karta-levo">
      <p class="relacija"><span><b>BEG</b>Beograd</span><svg viewBox="0 0 120 40" aria-hidden="true"><path d="M4 30Q60 -12 116 30" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/></svg><span><b>IST</b>Istanbul</span></p>
      <h3>Osnovni nivo turskog</h3><p class="u-karti">U karti je sve ovo:</p>
      <ul class="stavke"><li>45 kratkih video lekcija</li><li>Pitanja posle svake lekcije</li><li>Test posle svakog modula</li><li>Priručnik u PDF-u</li><li>Sertifikat sa tvojim imenom</li><li>Nagrada iznenađenja na kraju</li></ul>
      <a class="veza" href="${put.kurs}">Pogledaj sve lekcije ${strelica}</a>
    </div><div class="karta-desno"><dl class="sediste"><div><dt>Sedište</dt><dd>1A</dd></div><div><dt>Klasa</dt><dd>Osnovni nivo</dd></div></dl>${site.cena ? `<p><b class="iznos">${site.cena}</b>Plaćaš jednom.</p>` : '<p><b>Budi među prvima</b></p>'}<a class="dugme tamno" href="${kupiLink}"${site.kupi ? '' : ' rel="noopener"'}>${kupiTekst}</a><svg class="barkod" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h3v40h-3zM7 0h3v40h-3zM14 0h2v40h-2zM19 0h2v40h-2zM25 0h2v40h-2zM29 0h2v40h-2zM34 0h5v40h-5zM41 0h5v40h-5zM50 0h2v40h-2zM56 0h2v40h-2zM60 0h2v40h-2zM65 0h3v40h-3zM70 0h5v40h-5zM77 0h2v40h-2zM81 0h5v40h-5zM88 0h2v40h-2zM92 0h2v40h-2zM96 0h2v40h-2zM100 0h2v40h-2zM105 0h3v40h-3zM110 0h2v40h-2zM114 0h2v40h-2zM119 0h3v40h-3zM124 0h3v40h-3zM130 0h2v40h-2zM134 0h3v40h-3zM139 0h3v40h-3zM145 0h2v40h-2zM151 0h3v40h-3zM156 0h3v40h-3zM162 0h3v40h-3zM168 0h3v40h-3zM173 0h5v40h-5zM181 0h2v40h-2zM185 0h3v40h-3zM190 0h3v40h-3z"/></svg></div></div>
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

<section class="utisci roze2" id="utisci">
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

<section class="let" aria-label="Let od Beograda do Istanbula">
  <div class="let-lepljivo">${mapa}<p class="sr">Komšija, čarapa, jastuk, sat i kašika su turske reči koje već govoriš: komşu, çorap, yastık, saat i kaşık.</p></div>
</section>

<section class="pisma crvena" id="zajednica">
  <div><h2>Želiš da budeš deo naše zajednice?</h2>
  <p class="krupno">Pridruži se potpuno besplatno. Šaljem ti turski koji se stvarno priča i sve novosti, da ništa ne propustiš.</p>
  ${site.newsletter ? `<form class="pisma-polje" data-forma="${site.newsletter}"><label for="pisma-mejl">Tvoj mejl</label>
    <div class="red"><input id="pisma-mejl" type="email" name="email_address" autocomplete="email" placeholder="ime@gmail.com" required><button class="dugme" type="submit">Pridruži se</button></div>
    <p class="sitno" role="status"></p></form>` : `<!--email_off--><a class="dugme" href="mailto:${site.mejl}?subject=${encodeURIComponent('Želim u zajednicu')}&amp;body=${encodeURIComponent('Merhaba Atanasija! Želim da budem deo nauciturski zajednice i da mi šalješ novosti na ovaj mejl.')}">Pridruži se besplatno</a><!--/email_off-->
  <p class="sitno">Otvoriće ti se već napisan mejl. Samo ga pošalji i tu si.</p>`}</div>
  ${koverta}
</section>

<section class="pitaj krem" id="pitaj">
  ${site.forma ? `<form class="pitaj-polje" data-kljuc="${site.forma}"><h2><label for="pitanje">Pitaj me šta god te zanima</label></h2>
    <textarea id="pitanje" name="message" rows="4" maxlength="1000" placeholder="Atanasija, zanima me…" required></textarea>
    <label class="polje">Tvoj mejl, da mogu da ti odgovorim<input type="email" name="email" autocomplete="email" required></label>
    <input class="sr" type="checkbox" name="botcheck" tabindex="-1" aria-hidden="true">
    <button class="dugme tamno" type="submit">Pošalji pitanje</button>
    <p class="sitno" role="status"></p>${mejlLink}</form>` : `<div class="pitaj-polje"><h2>Pitaj me šta god te zanima</h2>
    <p class="krupno">Zanima te kako kurs izgleda, odakle da kreneš ili šta znači ona reč iz serije? Piši mi, odgovaram ja lično.</p>
    <a class="dugme tamno" href="${site.poruka}" rel="noopener">Piši mi na Instagramu</a>${mejlLink}</div>`}
  <div class="mreze"><h2>Turski učimo i ovde</h2>
    <a class="mreza ig" href="${site.instagram}" rel="me noopener"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="7" width="34" height="34" rx="10"/><circle cx="24" cy="24" r="8"/><path d="M34 14h.01"/></svg><span><b>Instagram</b>fraze koje Istanbul stvarno koristi</span>${strelica}</a>
    <a class="mreza tt" href="${site.tiktok}" rel="me noopener"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M26 7v24a8 8 0 1 1-8-8M26 7q1 9 11 10"/></svg><span><b>TikTok</b>kratki videi uz koje učiš usput</span>${strelica}</a></div>
</section>

<section class="faq roze" id="pitanja">
  <h2>Česta pitanja</h2>
  ${pitanjaHtml(pitanja)}
</section>
<aside class="posta" aria-label="Poziv u zajednicu"><a href="#zajednica"><svg viewBox="0 0 64 52" aria-hidden="true"><path d="M5 10H53V46H5Z" fill="#FFE4E0"/><path d="M5 10L29 31L53 10" fill="none"/><circle cx="53" cy="11" r="9" fill="#E30A17"/></svg><span><b>Imaš poštu!</b>Pridruži se zajednici, besplatno je.</span></a><button type="button" aria-label="Zatvori"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></aside>
<dialog class="plejer" aria-label="Video lekcija"><form method="dialog"><button aria-label="Zatvori">Zatvori</button></form><video controls playsinline></video></dialog>`;
