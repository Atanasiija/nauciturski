# nauciturski.com

Prodajni sajt za online kurs turskog. Statičan je, bez biblioteka, i hostuje se na Cloudflare-u.

Repozitorijum je javan: ovde ne idu plaćeni videi, slajdovi, priručnik, odgovori na testove ni lozinke.

## Šta gde menjam

| Šta | Fajl |
| --- | --- |
| Da li je sajt objavljen (`objavljen`), cena, link za kupovinu, besplatni videi, utisci, pitanja, moduli i lekcije | `src/data.mjs` |
| Tekst početne strane | `src/home.mjs` |
| Tekst strane „Plan i program“ | `src/course.mjs` |
| Ilustracije (prozor, mapa, poklon) | `src/scene.mjs` |
| Boje i izgled | `public/assets/stil.css` |
| Animacije | `public/assets/skripta.js` |

Podaci za Google i AI pretragu (`sitemap.xml`, `robots.txt`, `llms.txt`, JSON-LD) prave se sami iz `src/data.mjs`.

Utisci sa `primer: true` nose pečat „primer“ i ne ulaze u podatke za pretraživače. Zameni ih pravim utiscima.

## Pokretanje

```
npm install
npm run dev      # pregled na računaru
npm run deploy   # objava na Cloudflare
```

Obris mape je iz Natural Earth (javno vlasništvo).

## Objava

Svaka izmena u grani `main` ide sama na Cloudflare (Worker `nauciturski`, grana `main`). Da bi to radilo, aplikacija „Cloudflare Workers and Pages“ na GitHubu mora da ima pristup ovom repozitorijumu.
