// Sve što se često menja je na vrhu ovog fajla.
export const site = {
  url: 'https://nauciturski.com',
  ime: 'nauciturski',
  instagram: 'https://www.instagram.com/nauciturski/',
  tiktok: 'https://www.tiktok.com/@nauciturski',
  mejl: 'atanasija@nauciturski.com',
  cena: '',        // npr. '15 €'. Dok je prazno, na karti piše "objavljujem uskoro".
  kupi: '',        // link ka plaćanju. Dok je prazno, dugme vodi na Instagram.
  poruka: 'https://ig.me/m/nauciturski', // otvara poruke na Instagramu
  forma: '',       // ključ sa web3forms.com. Kad ga upišeš, pitanja sa sajta stižu pravo na tvoj mejl.
  newsletter: '10428281', // broj forme sa kit.com. Dok je prazno, dugme u odeljku za zajednicu otvara gotov mejl za prijavu.
  objavljen: true, // false sakriva sajt od Google-a i AI pretrage
  azurirano: '2027-01-02',
};

// Nivoi. `spreman: true` tek kad kurs stvarno postoji.
export const kursevi = [
  { ime: 'Osnovni', opis: 'Za početak. Od prvog slova do prvog pravog razgovora.', spreman: true },
  { ime: 'Srednji', opis: 'Duže priče i brži sagovornici.' },
  { ime: 'Napredni', opis: 'Opušteno, o bilo čemu.' },
  { ime: 'Kroz serije', opis: 'Scena po scena, bez titla.' },
];

// Album iz letnje škole.
export const album = [
  ['skola-1', 'Drugarice u hodniku škole turskog, pored oglasne table', 900, 1200],
  ['skola-2', 'Društvo iz letnje škole za ručkom', 900, 1200],
  ['skola-3', 'Društvo iz letnje škole na drvenom mostu među palmama', 900, 1200],
  ['skola-4', 'Društvo iz letnje škole u restoranu', 1200, 675],
];

// Besplatne lekcije. Kad snimci budu gotovi, upiši adresu videa u `video` i dugme samo proradi.
export const besplatno = [
  { br: '0.1', naslov: 'Šta te čeka u kursu', opis: 'Kako kurs izgleda i kako da učiš po 15 minuta dnevno.', video: '' },
  { br: '0.2', naslov: 'Već znaš turski', opis: 'Trideset turskih reči koje već koristiš, a da to ne znaš.', video: '' },
  { br: '1.1', naslov: 'Slova koja već znaš', opis: 'Prava lekcija. Na kraju čitaš turski naglas.', video: '' },
];

// Utisci. `primer: true` stavlja pečat PRIMER i drži utisak van podataka za Google.
// Kad stignu pravi, zameni tekst i ime i obriši `primer`.
export const utisci = [
  { slika: 'vapur', alt: 'Trajekt na Bosforu', pozdrav: 'Selam iz Istanbula', tekst: 'Naručila sam čaj na turskom i konobar mi je odgovorio na turskom. Nisam prešla na engleski!', ime: 'Tvoje ime, tvoj grad', primer: true },
  { slika: 'balat', alt: 'Šarene kuće u Balatu', pozdrav: 'Pozdrav iz Balata', tekst: 'Prvi put sam uhvatila šalu u seriji pre nego što je stigao titl.', ime: 'Tvoje ime, tvoj grad', primer: true },
  { slika: 'bazar', alt: 'Lampe na Kapali čaršiji', pozdrav: 'Sa Kapali čaršije', tekst: 'Lekcije su kratke, pa jednu pogledam uz jutarnju kafu. Cenkala sam se i uspela!', ime: 'Tvoje ime, tvoj grad', primer: true },
];

export const pitanja = [
  ['Šta je nauciturski?', 'nauciturski je mesto gde se turski uči online, ceo na našem jeziku. Kursevi idu po nivoima: prvi je osnovni nivo, a srednji, napredni i turski kroz serije su u pripremi. Predaje Atanasija, koja je turski naučila živeći u Istanbulu i ima napredni sertifikat turskog jezika iz škole u Turskoj.'],
  ['Od kog nivoa da krenem?', 'Ako turski tek počinješ, kreni od osnovnog nivoa. Vodi te od slova i izgovora do razgovora o tome šta radiš, šta je bilo juče i šta planiraš. Predznanje ti ne treba: već sad znaš na desetine turskih reči, kao što su čarapa, jastuk, komšija i kašika.'],
  ['Kako da naučim turski od kuće i koliko vremena mi treba?', 'Dovoljno ti je 15 minuta dnevno. Osnovni nivo ima 45 lekcija od po 4 do 8 minuta, pa uz jednu lekciju dnevno ceo nivo prelaziš za oko mesec i po dana. Učiš kad ti odgovara, svojim tempom.'],
  ['Po čemu se razlikuje od udžbenika i aplikacija?', 'Učiš turski koji se stvarno priča. Rečenice su iz kafića, taksija, sa pijace i iz serija. Sve je objašnjeno na našem jeziku, kroz reči koje već delimo sa turskim, i bez teških gramatičkih izraza.'],
  ['Da li je turski jezik težak za učenje?', 'Lakši je nego što izgleda. Turski se čita kako se piše, nema muški, ženski i srednji rod, a kod nas već postoji mnogo reči iz turskog. Za nastavke, koji traže najviše vežbe, kurs ima najviše primera.'],
  ['Da li dobijam sertifikat?', 'Da, sa tvojim imenom. Posle završnog testa dobijaš sertifikat nauciturski, kao potvrdu da si prešao ili prešla nivo. Sertifikat izdaje nauciturski i nije državna diploma.'],
  ['Mogu li da probam pre kupovine?', 'Naravno, prve tri lekcije su besplatne. To su pregled kursa, „Već znaš turski“ i „Slova koja već znaš“ iz osnovnog nivoa. Sve ostale se otključavaju kad postaneš član.'],
  ['Govorim hrvatski, bosanski ili crnogorski. Da li je kurs i za mene?', 'Jeste, bez problema ga pratiš, svejedno da li tražiš kurs ili tečaj turskog. Sve je objašnjeno na našem jeziku, latinicom, a turske reči na koje se kurs oslanja poznate su i u Hrvatskoj, Bosni i Hercegovini i Crnoj Gori.'],
  ['Kako da postanem član i koliko košta?', 'Izabereš nivo, platiš jednom i učiš svojim tempom. Nema mesečne pretplate. Cenu i početak upisa prvo objavljujem na Instagramu @nauciturski.'],
];

// boja: 0 crvena, 1 roze, 2 nar, 3 krem (isto kao na coverima)
export const moduli = [
  { br: 0, ime: 'Uvod', umes: 'znaš kako da koristiš kurs i vidiš koliko turskog već znaš', lekcije: [
    ['0.1', 'Šta te čeka u kursu', 'Kako kurs izgleda i kako da učiš'], ['0.2', 'Već znaš turski', 'čarapa, kašika, komšija, bakšiš']] },
  { br: 1, ime: 'Slova i izgovor', umes: 'pročitaš naglas bilo koju tursku reč', lekcije: [
    ['1.1', 'Slova koja već znaš', 'ç je č, ş je š, c je dž'], ['1.2', 'Nova slova', 'ı, ö, ü i nečujno ğ'], ['1.3', 'Zašto turski rimuje', 'kako se samoglasnici slažu, bez tabela'], ['1.4', 'Prvo čitanje', 'natpisi sa ulica Istanbula']] },
  { br: 2, ime: 'Prvi razgovori', umes: 'pozdraviš, predstaviš se, zahvališ i kažeš broj telefona', lekcije: [
    ['2.1', 'Pozdravi', 'merhaba, günaydın, görüşürüz'], ['2.2', 'Kako si?', 'nasılsın, iyiyim'], ['2.3', 'Predstavljanje', 'benim adım, memnun oldum'], ['2.4', 'Čarobne fraze', 'kolay gelsin, afiyet olsun'], ['2.5', 'Brojevi 0–100', 'telefon, godine, sitne cene']] },
  { br: 3, ime: 'Osnova rečenice', umes: 'kažeš ko si i šta je šta, pitaš i kažeš „nisam“', lekcije: [
    ['3.1', 'Ja sam, ti si', 'yorgunum, öğrenciyim'], ['3.2', 'Bez roda i člana', 'on i ona su ista reč'], ['3.3', 'Množina', 'nastavci -ler i -lar'], ['3.4', 'Pitanja', 'jedno malo mi pravi pitanje'], ['3.5', 'Nisam', 'sve što ti treba je değil'], ['3.6', 'Ovo, ono, ko, šta', 'bu, şu, ne, kim, nerede']] },
  { br: 4, ime: 'Moj svet', umes: 'pričaš o porodici i stvarima i pitaš koliko šta košta', lekcije: [
    ['4.1', 'Ima i nema', 'var i yok'], ['4.2', 'Moje, tvoje', 'evim, evin'], ['4.3', 'Porodica', 'anne, baba, abla, abi'], ['4.4', 'Opisi i boje', 'kakvo je, koje je boje'], ['4.5', 'Brojevi i cene', 'kaç lira?']] },
  { br: 5, ime: 'Gde, kuda, odakle', umes: 'pitaš za put, razumeš odgovor i snađeš se u gradu', lekcije: [
    ['5.1', 'Gde si?', 'evdeyim, İstanbul’dayım'], ['5.2', 'Kuda ideš?', 'eve, İstanbul’a'], ['5.3', 'Odakle si?', 'Belgrad’dan geliyorum'], ['5.4', 'Kako da stignem?', 'sağ, sol, düz'], ['5.5', 'Prevoz u Istanbulu', 'vapur, metro, dolmuş']] },
  { br: 6, ime: 'Šta radiš?', umes: 'pričaš o svom danu, kažeš koliko je sati i šta voliš', lekcije: [
    ['6.1', 'Glagoli', 'najčešći glagoli, kroz scene'], ['6.2', 'Sadašnje vreme', 'geliyorum, yapıyorsun'], ['6.3', 'Ne radim, da li radiš?', '„ne“ i pitanje u sadašnjem'], ['6.4', 'Dani i sati', 'saat kaç?'], ['6.5', 'Moj dan', 'od budilnika do serije'], ['6.6', 'Volim i hoću', 'seviyorum, istiyorum']] },
  { br: 7, ime: 'Juče i sutra', umes: 'ispričaš šta je bilo i šta planiraš', lekcije: [
    ['7.1', 'Prošlo vreme', 'gittim, yaptım, gördüm'], ['7.2', 'Nisam i da li si?', '„ne“ i pitanje u prošlom'], ['7.3', 'Budućnost', 'gideceğim, yapacağım'], ['7.4', 'Planovi', 'vikend, meseci, godišnja doba']] },
  { br: 8, ime: 'Turski u životu', umes: 'naručuješ, cenkaš se, uzimaš taksi i razumeš fraze iz serija', lekcije: [
    ['8.1', 'U kafiću', 'čaj, kafa, račun'], ['8.2', 'U restoranu', 'šta ima danas i ruke ti se pozlatile'], ['8.3', 'Na pijaci i u čaršiji', 'kako da se cenkaš'], ['8.4', 'Taksi i aerodrom', 'adresa, prtljag, pasoš'], ['8.5', 'Kad ti nije dobro', 'apoteka i „šta te boli“'], ['8.6', 'Turski iz serija', 'canım, hadi, vallahi, of ya']] },
  { br: 9, ime: 'Završetak', umes: 'povežeš sve u jedan dan u Istanbulu i znaš kako dalje', lekcije: [
    ['9.1', 'Jedan dan u Istanbulu', 'od jutra do večeri, sve naučeno'], ['9.2', 'Šta dalje?', 'kako da nastaviš uz serije i muziku']] },
];
