// Ilustracije nacrtane u kodu: hero prozor, mapa, poklon, sertifikat.
import { readFileSync } from 'node:fs';
// Prozor sa turskim lukom, isti oblik kao na coverima videa.
export const arch = (x, y, w, h) => {
  const X = v => (x + v * w).toFixed(1), Y = v => (y + v * w).toFixed(1), b = y + h;
  return `M${X(0)} ${b}V${Y(.43)}C${X(0)} ${Y(.25)} ${X(.15)} ${Y(.17)} ${X(.3)} ${Y(.125)}C${X(.4)} ${Y(.095)} ${X(.455)} ${Y(.06)} ${X(.5)} ${Y(0)}C${X(.545)} ${Y(.06)} ${X(.6)} ${Y(.095)} ${X(.7)} ${Y(.125)}C${X(.85)} ${Y(.17)} ${X(1)} ${Y(.25)} ${X(1)} ${Y(.43)}V${b}Z`;
};

const D = '#2B0A10', M = '#FFF8F3', L = '#FFE4E0', S = '#F5B700', R = '#E30A17', N = '#A30D22', C = '#0E8C8C';
const o = (w = 6) => `stroke="${D}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

const kuca = (x, y, w, h, boja, krov) => {
  let p = '';
  for (let i = 0; i < 2; i++) for (let j = 0; j < Math.floor(h / 78); j++)
    p += `<rect x="${x + 16 + i * (w / 2 - 8)}" y="${y + 24 + j * 74}" width="${w / 2 - 24}" height="42" rx="4" fill="${(i + j) % 3 ? M : S}" ${o(4)}/>`;
  return `<path d="M${x - 8} ${y}L${x + w / 2} ${y - 46}L${x + w + 8} ${y}Z" fill="${krov}" ${o()}/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${boja}" ${o()}/>${p}`;
};
// Galata kula po fotografijama: kamen, venac, arkade, terasa sa ogradom, olovni krov i zlatni vrh.
const galata = (x, y, s = 1) => {
  const K = '#EBD3AE', T = '#CFA97C', V = '#F6E6CB', P = '#3E6E8E', w = o(5);
  const luk = (x, y, w, h) => `M${x - w} ${y}v${-h}a${w} ${w} 0 0 1 ${2 * w} 0v${h}Z`;
  const prsten = (y, r, h) => `<path d="M${-r} ${y}Q0 ${y + 14} ${r} ${y}v${-h}Q0 ${y - h + 14} ${-r} ${y - h}Z" fill="${V}" ${w}/>`;
  const kamen = [[-54, -30], [-20, -18], [14, -38], [-38, -62], [-4, -76], [-56, -96], [20, -104], [-28, -122], [-52, -150], [2, -142], [-10, -172], [-56, -196], [16, -66], [-22, -226], [8, -250], [-50, -240]].map(([a, b]) => `M${a} ${b}h13`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-76 0L-68 -272H68L76 0Z" fill="${K}"/><path d="M34 0L30 -272H68L76 0Z" fill="${T}"/><path d="${kamen}" fill="none" stroke="#B98F63" stroke-width="5" stroke-linecap="round"/><path d="M-76 0L-68 -272H68L76 0Z" fill="none" ${w}/>
<path d="${luk(-34, -176, 10, 18)}${luk(36, -176, 9, 18)}${luk(-40, -226, 6, 9)}${luk(0, -222, 6, 9)}${luk(42, -226, 5, 9)}" fill="${P}" stroke="#A8573F" stroke-width="5"/><path d="M-5 -112h10v-20h-10ZM-44 -52h9v-18h-9Z" fill="${D}"/>
<path d="M-67 -278V-350H67V-278Q0 -264 -67 -278Z" fill="${K}"/><path d="M34 -272V-350H67V-278Z" fill="${T}"/><path d="M-67 -278V-350H67V-278" fill="none" ${w}/><path d="${luk(-54, -284, 7, 32)}${luk(-29, -280, 11, 33)}${luk(0, -278, 12, 34)}${luk(29, -280, 11, 33)}${luk(54, -284, 7, 32)}" fill="#7A4A35" ${o(4)}/><path d="${luk(-29, -281, 6, 9)}${luk(0, -279, 7, 9)}${luk(29, -281, 6, 9)}" fill="#8FC4E8"/>
${prsten(-270, 77, 13)}<path d="M-56 -358V-396H56V-358Z" fill="${K}" ${w}/><path d="${luk(-36, -360, 6, 16)}${luk(-12, -358, 6, 16)}${luk(12, -358, 6, 16)}${luk(36, -360, 6, 16)}" fill="${D}"/>
${prsten(-350, 75, 11)}<path d="M-73 -376Q0 -362 73 -376M-73 -362V-376M-49 -358V-372M-25 -355V-369M0 -354V-368M25 -355V-369M49 -358V-372M73 -362V-376" fill="none" ${o(3.5)}/>
<path d="M-54 -400L0 -482L54 -400Q0 -388 -54 -400Z" fill="#8FA6B5" ${w}/><path d="M0 -478L22 -396Q40 -397 52 -401Z" fill="#6B8496"/><path d="M0 -474L-28 -398M0 -474V-395" fill="none" stroke="#5B7485" stroke-width="3"/>${prsten(-394, 62, 8)}
<path d="M0 -480V-514" stroke="${D}" stroke-width="11" stroke-linecap="round"/><path d="M0 -482V-513" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cy="-490" r="7" fill="${S}" ${o(3.5)}/></g>`;
};
const dzamija = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><path d="M-190 0V-90H-150C-150 -130 -110 -150 -90 -150C-80 -220 -30 -245 0 -250C30 -245 80 -220 90 -150C110 -150 150 -130 150 -90H190V0Z"/><path d="M-3 -250V-285H3V-250Z"/><path d="M-226 0V-270L-217 -320L-208 -270V0ZM208 0V-270L217 -320L226 -270V0ZM-166 -80V-230L-159 -270L-152 -230V-80ZM152 -80V-230L159 -270L166 -230V-80Z"/></g>`;
const galeb = (x, y, s, k) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="galeb g${k}" d="M-34 -6Q-18 -24 0 0Q18 -24 34 -6" fill="none" ${o(6)}/></g>`;
export const avion = (s = 1) => `<g transform="scale(${s})"><path d="M-6 -4L-26 -46H-12L16 -5ZM-6 4L-26 46H-12L16 5Z" fill="${R}" ${o(3)}/><path d="M-34 -3L-44 -18H-36L-24 -3ZM-34 3L-44 18H-36L-24 3Z" fill="${S}" ${o(3)}/><path d="M-38 -5C-10 -9 20 -9 32 -6C42 -3 42 3 32 6C20 9 -10 9 -38 5C-42 3 -42 -3 -38 -5Z" fill="${M}" ${o(3)}/><path d="M27 -4.5Q31 0 27 4.5" fill="none" ${o(3)}/></g>`;
export const trajekt = `<g class="ferry-telo"><path d="M-150 0L-132 52H128L160 0Z" fill="${R}" ${o()}/><path d="M-128 0V-44H118V0Z" fill="${M}" ${o()}/><path d="M-96 -44V-82H84V-44Z" fill="${M}" ${o()}/><path d="M-10 -82V-130H28V-82Z" fill="${R}" ${o()}/><path d="M-10 -112H28" ${o(6)}/><path d="M-104 -30h22v16h-22ZM-64 -30h22v16h-22ZM-24 -30h22v16h-22ZM16 -30h22v16h-22ZM56 -30h22v16h-22ZM-74 -70h20v14h-20ZM-34 -70h20v14h-20ZM34 -70h20v14h-20Z" fill="#8CC7CE" ${o(4)}/></g>`;
const dim = [0, 1, 2].map(i => `<circle class="dim d${i}" cx="9" cy="-150" r="15" fill="${M}" ${o(4)}/>`).join('');
const caj = `<path d="M-74 92Q0 118 74 92Q70 78 0 78Q-70 78 -74 92Z" fill="${M}" ${o()}/><path d="M-36 -62C-36 -20 -18 -16 -20 10C-22 34 -40 40 -34 84H34C40 40 22 34 20 10C18 -16 36 -20 36 -62Z" fill="#DCEFF0" ${o()}/><path d="M-33 -38C-31 -16 -17 -12 -18 10C-20 34 -36 42 -31 80H31C36 42 20 34 18 10C17 -12 31 -16 33 -38Z" fill="#B5391B"/><path d="M-36 -62C-36 -20 -18 -16 -20 10C-22 34 -40 40 -34 84H34C40 40 22 34 20 10C18 -16 36 -20 36 -62Z" fill="none" ${o()}/><path d="M-36 -56H36" ${o(4)}/><path class="para p0" d="M-12 -84q-14 -18 0 -36t0 -36" fill="none" ${o(5)}/><path class="para p1" d="M14 -84q-14 -18 0 -36t0 -36" fill="none" ${o(5)}/>`;
const maca = `<path class="rep" d="M96 30C160 40 190 10 176 -30" fill="none" stroke="${D}" stroke-width="40" stroke-linecap="round"/><path class="rep" d="M96 30C160 40 190 10 176 -30" fill="none" stroke="#F2A03D" stroke-width="28" stroke-linecap="round"/><ellipse class="dise" cx="20" cy="8" rx="120" ry="56" fill="#F2A03D" ${o()}/><path d="M0 -44l-6 34M34 -46l-4 34M68 -38l-4 30" stroke="#C96F1C" stroke-width="8" stroke-linecap="round"/><path d="M-150 -12L-146 -66L-112 -42ZM-46 -12L-50 -66L-84 -42Z" fill="#F2A03D" ${o()}/><ellipse cx="-98" cy="4" rx="62" ry="50" fill="#F2A03D" ${o()}/><path d="M-130 2q12 12 24 0M-90 2q12 12 24 0M-104 18q6 8 12 0" fill="none" ${o(5)}/><path d="M-103 14h10l-5 6z" fill="${R}"/><path d="M-60 60q26 -12 52 0" fill="none" ${o()}/>`;

// Hero prozor: svaki deo koji se pomera je zaseban sloj, pa ga pomera grafička kartica i slika ne secka.
const AX = 36, AY = 30, AW = 888, AH = 1090, P = arch(AX, AY, AW, AH);
const sloj = (crtez, cls = '') => `<svg class="sloj ${cls}" viewBox="0 0 960 1120" aria-hidden="true" focusable="false">${crtez}</svg>`;
export const lukovi = `<svg class="lukovi" width="0" height="0" aria-hidden="true"><clipPath id="luk" clipPathUnits="objectBoundingBox"><path transform="scale(${1 / 960} ${1 / 1120})" d="${P}"/></clipPath><clipPath id="luk-foto" clipPathUnits="objectBoundingBox"><path transform="scale(.001 .0008)" d="${arch(0, 0, 1000, 1250)}"/></clipPath></svg>`;
export const hero = `<div class="prozor">${sloj(`<path d="${P}" transform="translate(20 20)" fill="${D}" stroke="${D}" stroke-width="44"/><path d="${P}" fill="${S}" stroke="${D}" stroke-width="58" stroke-linejoin="round"/><path d="${P}" fill="none" stroke="${S}" stroke-width="38" stroke-linejoin="round"/>`, 'ram')}
<div class="scena">
${sloj(`<defs><linearGradient id="nebo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A9A4"/><stop offset=".62" stop-color="#FFDCC4"/></linearGradient></defs><rect width="960" height="1120" fill="url(#nebo)"/><circle cx="600" cy="410" r="150" fill="${S}" ${o()}/>`)}
${sloj(`<path d="M110 330q0 -40 44 -40q16 -44 62 -34q46 -10 58 34q44 0 44 40Z" fill="${M}" ${o()}/>`, 's-oblak')}
${sloj(`<path d="M690 230q0 -30 34 -30q14 -34 48 -26q36 -8 46 26q34 0 34 30Z" fill="${M}" ${o()}/>`, 's-oblak o2')}
${sloj(`<path d="M-46 0H-420" stroke="${D}" stroke-width="5" stroke-dasharray="4 18" stroke-linecap="round"/>${avion(1.15)}`, 's-avion')}
${sloj(`${dzamija(330, 700, 1.05, '#EE8F8B')}<path d="M-20 700Q160 640 320 668T660 660T990 640V760H-20Z" fill="#F2A29E"/>${dzamija(742, 690, .62, '#E9807D')}
${galeb(250, 440, 1, 0)}${galeb(372, 520, .7, 1)}${galeb(770, 540, .8, 2)}
<rect y="716" width="960" height="420" fill="#86C8CC"/><path d="M-20 716H980" ${o()}/>
<path d="M60 770q20 -14 40 0t40 0M420 800q20 -14 40 0t40 0M700 766q20 -14 40 0t40 0M220 870q20 -14 40 0t40 0M560 880q20 -14 40 0t40 0" fill="none" stroke="${M}" stroke-width="7" stroke-linecap="round"/>`)}
${sloj(`<g transform="translate(0 806) scale(1.12)"><circle cx="4" cy="-152" r="15" fill="${M}" ${o(4)}/><circle cx="-26" cy="-176" r="21" fill="${M}" ${o(4)}/>${trajekt}</g>`, 's-trajekt')}
${sloj(`${kuca(-30, 640, 130, 420, '#8FC4E8', N)}${kuca(108, 720, 122, 360, S, R)}${galata(820, 1040, 1.02)}${kuca(872, 800, 130, 300, '#F3A3A0', N)}${kuca(636, 860, 112, 260, C, R)}
<path d="M-20 1000H980V1140H-20Z" fill="#B86A3C" ${o()}/><path d="M-20 1036H980" ${o(4)}/>
<g transform="translate(250 912)">${caj}</g><g transform="translate(520 972)">${maca}</g>`)}
</div>
${sloj(`<path d="${P}" fill="none" ${o(11)}/>`)}</div>`;

// ---- mapa ----
const { d, c, r: dunav } = JSON.parse(readFileSync(new URL('./map.json', import.meta.url)));
export const ruta = `M${c.bg}C470 250 470 430 600 500S840 560 940 660S1150 800 ${c.ist}`;
const sl = (x, y, sr, tr, crtez, at) => {
  const w = Math.max(sr.length, tr.length) * 11.5 + 34;
  return `<g class="stanica" data-at="${at}" transform="translate(${x} ${y})"><g class="iskoci"><g transform="translate(0 -46)">${crtez}</g>
<rect x="${-w / 2 + 3}" y="5" width="${w}" height="34" rx="9" fill="${D}"/><rect x="${-w / 2}" y="2" width="${w}" height="34" rx="9" fill="${M}" ${o(3)}/><text y="26" text-anchor="middle" class="t-sr">${sr}</text>
<rect x="${-w / 2 + 11}" y="41" width="${w}" height="34" rx="9" fill="${D}"/><rect x="${-w / 2 + 8}" y="38" width="${w}" height="34" rx="9" fill="${R}" ${o(3)}/><text x="8" y="62" text-anchor="middle" class="t-tr" lang="tr">${tr}</text></g></g>`;
};
const carapa = `<path d="M-20 -46H12V-6Q12 4 24 10Q44 18 38 32Q32 42 14 40Q-22 36 -22 10Z" fill="${S}" ${o(4)}/><path d="M-20 -32H12M-20 -20H12" stroke="${R}" stroke-width="7"/><path d="M-20 -46H12V-6Q12 4 24 10Q44 18 38 32Q32 42 14 40Q-22 36 -22 10Z" fill="none" ${o(4)}/>`;
const jastuk = `<path d="M-50 -26Q0 -18 50 -26Q44 0 50 30Q0 22 -50 30Q-44 0 -50 -26Z" fill="${L}" ${o(4)}/><path d="M-28 -8v18M-10 -6v16M8 -6v16M26 -8v18" stroke="${R}" stroke-width="5" stroke-linecap="round"/>`;
const sat = `<circle r="36" cy="2" fill="${M}" ${o(4)}/><path d="M0 2V-18M0 2L14 10" ${o(5)}/><path d="M0 -28v5M0 27v5M-30 2h5M25 2h5" ${o(3)}/><path d="M-30 -30L-16 -40M30 -30L16 -40" stroke="${R}" stroke-width="10" stroke-linecap="round"/>`;
const kasika = `<g transform="rotate(38)"><path d="M0 -8V44" stroke="${D}" stroke-width="15" stroke-linecap="round"/><path d="M0 -8V44" stroke="${S}" stroke-width="8" stroke-linecap="round"/><ellipse cy="-24" rx="18" ry="25" fill="${S}" ${o(4)}/></g>`;
const komsija = `<path d="M-34 36V-26H34V36Z" fill="${N}" ${o(4)}/><path d="M-26 36V-18H26V36Z" fill="#8CC7CE" ${o(3)}/><path d="M-20 36Q-18 14 0 14Q18 14 20 36Z" fill="${S}" ${o(3)}/><circle cy="0" r="14" fill="#F1C39B" ${o(3)}/><path d="M-14 -2Q-12 -18 0 -17Q12 -18 14 -2Q4 -10 -14 -2Z" fill="${D}"/><path d="M-5 5q5 5 10 0" fill="none" ${o(2.5)}/>`;
const grad = (k, ime, dx, dy, a = 'start') => `<g transform="translate(${c[k]})"><circle r="6" fill="${M}" ${o(3)}/><text x="${dx}" y="${dy}" text-anchor="${a}" class="grad">${ime}</text></g>`;
const brdo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 0L-8 -56L14 -24L26 -40L54 0Z" fill="#F2A29E" ${o(3)}/><path d="M-20 -38L-8 -56L4 -38L-3 -33L-9 -40L-14 -32Z" fill="${M}" ${o(2.5)}/></g>`;
const drvo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-14" ${o(4)}/><circle cy="-25" r="14" fill="${C}" ${o(3)}/></g>`;
const kucica = (x, y, f = R) => `<g transform="translate(${x} ${y})"><path d="M-13 0V-18H13V0Z" fill="${M}" ${o(2.5)}/><path d="M-18 -17L0 -33L18 -17Z" fill="${f}" ${o(2.5)}/><path d="M-4 0v-9h8v9" fill="${S}" ${o(2)}/></g>`;
const ukras = [[190, 560, .9], [250, 640, 1.1], [395, 610, 1], [330, 480, .8], [590, 690, 1.1], [690, 720, .9], [880, 560, .8], [720, 620, .8], [620, 160, 1.1], [760, 110, 1.2], [890, 170, 1], [1380, 905, 1.1], [1500, 950, 1.2], [1560, 830, .9], [60, 330, .9]].map(a => brdo(...a)).join('')
  + [[420, 130], [450, 150], [250, 200], [225, 215], [520, 560], [300, 380], [1010, 330], [1040, 345], [1090, 180], [880, 720], [905, 735], [1400, 868], [1490, 850], [1090, 400], [150, 130], [700, 320]].map(a => drvo(...a)).join('')
  + [[245, 268, R], [380, 215, S], [405, 225, R], [470, 515, N], [690, 590, S], [845, 690, R], [925, 775, N], [1150, 740, R], [1120, 752, S], [960, 300, R], [1440, 800, R], [140, 420, N]].map(a => kucica(...a)).join('');
const oblacic = (x, y, s, k) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="oblak ${k}" d="M0 0q0 -24 27 -24q10 -27 38 -21q28 -6 36 21q27 0 27 24Z" fill="${M}" ${o(3.5)}/></g>`;
export const mapa = `<svg class="mapa" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g id="kamera">
<path d="${d}" fill="${L}" ${o(3)}/><path d="${dunav}" fill="none" stroke="${D}" stroke-width="9" stroke-linecap="round"/><path d="${dunav}" fill="none" stroke="#86C8CC" stroke-width="4.5" stroke-linecap="round"/>${ukras}
<path d="M60 760q12 -8 24 0t24 0M1400 420q12 -8 24 0t24 0M1330 620q12 -8 24 0t24 0M1500 250q12 -8 24 0t24 0M780 950q12 -8 24 0t24 0M1180 860q8 -6 16 0t16 0" fill="none" stroke="${M}" stroke-width="4" stroke-linecap="round"/>
<path d="${ruta}" fill="none" stroke="${D}" stroke-width="3" stroke-dasharray="1 11" stroke-linecap="round"/>
<path id="trag" d="${ruta}" fill="none" stroke="${R}" stroke-width="6" stroke-linecap="round"/>
${grad('bg', 'Beograd', -30, 7, 'end')}${grad('nis', 'Niš', -12, 6, 'end')}${grad('sof', 'Sofija', -4, 26, 'middle')}${grad('plo', 'Plovdiv', -6, 26, 'middle')}${grad('edi', 'Jedrene', 0, 28, 'middle')}
${sl(545, 235, 'komšija', 'komşu', komsija, .05)}${sl(662, 385, 'čarapa', 'çorap', carapa, .21)}${sl(802, 440, 'jastuk', 'yastık', jastuk, .38)}${sl(934, 470, 'sat', 'saat', sat, .55)}${sl(1072, 562, 'kašika', 'kaşık', kasika, .71)}
<g class="istanbul" data-at=".93"><g class="iskoci"><g transform="translate(1208 798) scale(.17)">${dzamija(0, 0, 1, N)}</g>${galata(1247, 798, .19)}<g transform="translate(1196 832) scale(.15)">${trajekt}</g></g></g>
<circle cx="${c.ist[0]}" cy="${c.ist[1]}" r="6" fill="${S}" ${o(3)}/>
<g class="stanica" data-at=".96" transform="translate(1262 674)"><g class="iskoci"><path d="M-58 -24H58V12H8L0 24L-8 12H-58Z" transform="translate(3 3)" fill="${D}"/><path d="M-58 -24H58V12H8L0 24L-8 12H-58Z" fill="${S}" ${o(2.5)}/><text y="1" text-anchor="middle" class="stigli" lang="tr">Hoş geldin!</text></g></g>
<g id="senka" opacity=".28"><path d="M-38 0H34M-16 -40L10 0L-16 40" stroke="${D}" stroke-width="12" fill="${D}" stroke-linejoin="round"/></g><g id="avion">${avion(1)}</g>
${oblacic(560, 90, 1.1, "")}${oblacic(60, 215, .9, "o2")}${oblacic(1180, 380, 1, "o2")}${oblacic(1420, 640, 1.2, "")}${oblacic(380, 720, 1, "")}
</g></svg>`;

export const poklon = `<svg class="poklon-svg" viewBox="0 0 320 330" aria-hidden="true"><g class="iznenadjenja"><g class="iz i0"><path d="M0 -26L8 -8L27 -6L12 6L17 25L0 15L-17 25L-12 6L-27 -6L-8 -8Z" fill="${S}" ${o(4)}/></g><g class="iz i1"><path d="M0 20C-34 -4 -22 -28 0 -12C22 -28 34 -4 0 20Z" fill="${M}" ${o(4)}/></g><g class="iz i2"><text text-anchor="middle" y="20" class="upitnik">?</text></g></g>
<path d="M52 150H268V306H52Z" fill="${R}" ${o()}/><path d="M138 150H182V306H138Z" fill="${S}" ${o()}/><g class="poklopac"><path d="M36 106H284V152H36Z" fill="${N}" ${o()}/><path d="M138 106H182V152H138Z" fill="${S}" ${o()}/><path d="M160 104C120 104 84 92 92 62C102 34 150 58 160 104C170 58 218 34 228 62C236 92 200 104 160 104Z" fill="${S}" ${o()}/></g></svg>`;

const rozeta = () => { let p = []; for (let i = 0; i < 24; i++) { const r = i % 2 ? 40 : 52, a = i * Math.PI / 12; p.push((60 + r * Math.cos(a)).toFixed(1) + ',' + (60 + r * Math.sin(a)).toFixed(1)); } return p.join(' '); };
export const pecat = `<svg viewBox="0 0 120 170" class="pecat" aria-hidden="true"><path d="M36 92L24 162L50 146L62 166L66 96ZM84 92L96 162L72 146L58 166L54 96Z" fill="${N}" ${o(4)}/><polygon points="${rozeta()}" fill="${S}" ${o(4)}/><circle cx="60" cy="60" r="29" fill="${R}" ${o(4)}/><path d="M46 61l10 11l19 -22" fill="none" stroke="${M}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Koverta iz koje viri pismo. Kad se neko prijavi, pismo uđe i koverta se zatvori.
export const koverta = `<svg class="koverta" viewBox="0 0 480 440" aria-hidden="true"><path class="k-otvor" d="M30 190L240 30L450 190Z" fill="${N}" ${o(7)}/><path d="M30 190H450V400H30Z" fill="${N}" ${o(7)}/>
<g class="k-pismo"><path d="M76 70H404V360H76Z" fill="${M}" ${o(7)}/><text x="106" y="142" class="k-naslov" fill="${R}">Merhaba!</text><path d="M108 178H300M108 208H264" fill="none" stroke="${D}" stroke-width="7" stroke-linecap="round"/><g transform="translate(352 126) scale(.5)">${caj}</g></g>
<path d="M30 190L240 330L450 190V400H30Z" fill="${L}" ${o(7)}/><path d="M30 400L196 300M450 400L284 300" fill="none" ${o(7)}/>
<path class="k-klapna" d="M30 190L240 340L450 190Z" fill="${L}" ${o(7)}/><g class="k-pecat"><circle cx="240" cy="318" r="40" fill="${R}" ${o(7)}/><path d="M252 300a20 20 0 1 0 0 36a15 15 0 1 1 0 -36Z" fill="${M}"/></g></svg>`;
