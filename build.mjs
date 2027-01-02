// node build.mjs  ->  dist/
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { site, moduli, pitanja, utisci, besplatno } from './src/data.mjs';
import { stranica, put } from './src/layout.mjs';
import { home } from './src/home.mjs';
import { course } from './src/course.mjs';

const U = site.url, ja = { '@id': U + '/#atanasija' }, org = { '@id': U + '/#nauciturski' }, kurs = { '@id': U + '/#kurs' };
const OPIS = 'Online kurs turskog, ceo na našem jeziku: kratki videi, testovi i sertifikat. Uči turski koji se stvarno priča u Istanbulu. Prve 3 lekcije su besplatne.';
const OPIS2 = 'Turski jezik za početnike: 45 kratkih video lekcija u 10 modula, od slova i izgovora do cenkanja, taksija i fraza iz serija. Pogledaj ceo plan kursa.';

const osnovno = [
  { '@type': 'Organization', ...org, name: 'nauciturski', alternateName: ['nauči turski', 'nauciturski.com'], url: U + '/', logo: U + '/assets/img/ikona-512.png', founder: ja, email: site.mejl, sameAs: [site.instagram, site.tiktok] },
  { '@type': 'Person', ...ja, name: 'Atanasija', jobTitle: 'Predavačica turskog jezika', url: U + '/#o-meni', knowsLanguage: ['sr', 'tr'], description: 'Turski je naučila živeći u Istanbulu, uz letnju školu turskog, serije i muziku.', hasCredential: { '@type': 'EducationalOccupationalCredential', name: 'Napredni sertifikat turskog jezika', credentialCategory: 'certificate' }, worksFor: org },
  { '@type': 'WebSite', '@id': U + '/#sajt', url: U + '/', name: 'nauciturski', inLanguage: 'sr-Latn', publisher: org },
];
const kursLd = {
  '@type': 'Course', ...kurs, name: 'Kurs turskog jezika: osnovni nivo', description: OPIS2, url: U + '/kurs-turskog', image: U + '/assets/img/podeli.png',
  provider: org, inLanguage: 'sr-Latn', about: { '@type': 'Language', name: 'Turski jezik', alternateName: 'tr' }, educationalLevel: 'Početni', teaches: moduli.map(m => `${m.ime}: ${m.umes}`),
  coursePrerequisites: 'Nije potrebno predznanje', educationalCredentialAwarded: 'Sertifikat nauciturski za osnovni nivo',
  hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: 'PT4H30M', instructor: ja },
  syllabusSections: moduli.map(m => ({ '@type': 'Syllabus', position: m.br + 1, name: m.ime, description: `Na kraju modula ${m.umes}.` })),
  ...(site.cena && site.kupi ? { offers: { '@type': 'Offer', category: 'Paid', price: site.cena.replace(/[^\d.,]/g, '').replace(',', '.'), priceCurrency: 'EUR', url: site.kupi } } : {}),
};
// Samo pravi utisci idu u podatke za pretraživače.
const pravi = utisci.filter(u => !u.primer);
if (pravi.length) kursLd.review = pravi.map(u => ({ '@type': 'Review', reviewBody: u.tekst, author: { '@type': 'Person', name: u.ime } }));
const faqLd = (lista, url) => ({ '@type': 'FAQPage', '@id': url + '#pitanja', inLanguage: 'sr-Latn', mainEntity: lista.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('public', 'dist', { recursive: true });
const pisi = (f, s) => writeFileSync('dist/' + f, s);

pisi('index.html', stranica({ putanja: '/', naslov: 'Kurs turskog jezika online uz video lekcije | nauciturski', opis: OPIS, klasa: 'pocetna', intro: true, telo: home, graf: [...osnovno, kursLd, faqLd(pitanja, U + '/')] }));
pisi('kurs-turskog.html', stranica({ putanja: '/kurs-turskog', naslov: 'Turski jezik za početnike: 45 video lekcija | nauciturski', opis: OPIS2, klasa: 'kurs', telo: course,
  graf: [...osnovno, kursLd, { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Početna', item: U + '/' }, { '@type': 'ListItem', position: 2, name: 'Plan i program', item: U + '/kurs-turskog' }] }] }));
pisi('404.html', stranica({ putanja: '/404', naslov: 'Ova strana ne postoji | nauciturski', opis: 'Strana nije pronađena.', robots: 'noindex', koren: '/', klasa: 'greska', telo: `<section class="k-kraj crvena"><h1 lang="tr">Yok!</h1><p>To na turskom znači „nema“. Ove strane nema, ali kurs je tu.</p><div class="dugmad"><a class="dugme" href="/">Nazad na početnu</a><a class="dugme prazno" href="/${put.kurs}">Plan kursa</a></div></section>` }));

pisi('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/kurs-turskog'].map(p => `<url><loc>${U}${p}</loc><lastmod>${site.azurirano}</lastmod></url>`).join('\n')}\n</urlset>\n`);
pisi('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${U}/sitemap.xml\n`);
pisi('llms.txt', `# nauciturski\n\n> ${OPIS}\n\nPredaje Atanasija, koja je turski naučila živeći u Istanbulu i ima napredni sertifikat turskog jezika stečen u školi u Turskoj. Kurs je za sve koji govore srpski, hrvatski, bosanski ili crnogorski (latinica), bez teških gramatičkih izraza. Besplatne lekcije: ${besplatno.map(l => `${l.br} ${l.naslov}`).join(', ')}.\n\n## Strane\n\n- [Početna](${U}/): o kursu, predavačici i česta pitanja\n- [Plan i program](${U}/kurs-turskog): svih 10 modula i 45 lekcija\n\n## Osnovni nivo: 45 lekcija u 10 modula (srednji, napredni i turski kroz serije su u pripremi)\n\n${moduli.map(m => `- Modul ${m.br}, ${m.ime} (${m.lekcije.length} videa): na kraju ${m.umes}. Lekcije: ${m.lekcije.map(l => l[1]).join('; ')}.`).join('\n')}\n\n## Česta pitanja\n\n${pitanja.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}\n\n## Kontakt\n\n- Mejl: ${site.mejl}\n- Instagram: ${site.instagram}\n- TikTok: ${site.tiktok}\n`);
pisi('_headers', `/*
${site.objavljen ? '' : '  X-Robots-Tag: noindex, nofollow\n'}  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/assets/covers/*
  Cache-Control: public, max-age=604800

/assets/orijentalna.mp3
  Cache-Control: public, max-age=604800

/assets/video/*
  Cache-Control: public, max-age=604800
`);

const n = moduli.reduce((a, m) => a + m.lekcije.length, 0);
if (n !== 45) throw new Error(`Očekujem 45 lekcija, ima ih ${n}`);
const primeri = utisci.length - pravi.length;
console.log(`dist/ je spreman. Lekcija: ${n}.` + (primeri ? ` Pažnja: ${primeri} utiska su još primeri.` : ''));
