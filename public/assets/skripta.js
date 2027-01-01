(() => {
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const mirno = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mis = matchMedia('(hover: hover)').matches;

  // ---- klipovi: pod mišem na računaru, kad su na ekranu na telefonu ----
  const pusti = v => { if (!mirno) v.play().catch(() => {}); };
  const naEkranu = new IntersectionObserver(l => l.forEach(({ target: v, isIntersecting: u }) => {
    v._u = u;
    if (!u) return v.pause();
    if (v.dataset.klip === 'aktivan' ? !v.closest('li') || v.closest('li.on') : !mis) pusti(v);
  }), { threshold: .45 });
  $$('.klip').forEach(v => naEkranu.observe(v));
  if (mis) $$('[data-hover]').forEach(k => {
    const v = $('.klip', k); if (!v) return;
    k.addEventListener('pointerenter', () => pusti(v));
    k.addEventListener('pointerleave', () => v.pause());
  });

  // ---- ulazak sekcija ----
  const ulaz = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vidi'); ulaz.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('.plocica, .lekcija, .razglednica, .sertifikat, .poklon, .karta, .polaroidi, .linija, .koraci li, .m-glava, .m-lekcije li').forEach(e => { e.classList.add('ulaz'); ulaz.observe(e); });

  // ---- hero ----
  $$('.rec').forEach(b => b.addEventListener('click', () => {
    const s = $('span', b), t = b.dataset.prevod; b.dataset.prevod = s.textContent; s.textContent = t;
    s.lang = b.classList.toggle('prevedeno') ? 'sr-Latn' : 'tr';
  }));
  const slika = $('.hero-slika');
  if (slika && mis && !mirno) {
    const slojevi = $$('[data-dubina]', slika);
    $('.hero').addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      slojevi.forEach(s => { s.style.transform = `translate(${x * s.dataset.dubina}px, ${y * s.dataset.dubina * .6}px)`; });
    });
  }

  // ---- "zvuči poznato" ----
  const mamci = $$('.mamci-lista li');
  const otvori = li => {
    mamci.forEach(x => {
      const on = x === li; x.classList.toggle('on', on); $('button', x).setAttribute('aria-expanded', on);
      const v = $('.klip', x); on ? (v._u !== false && pusti(v)) : v.pause();
    });
  };
  mamci.forEach(li => { const b = $('button', li); b.addEventListener('click', () => otvori(li)); if (mis) b.addEventListener('pointerenter', () => otvori(li)); });

  // ---- let Beograd - Istanbul ----
  const let_ = $('.let');
  if (let_) {
    const put = $('#trag'), L = put.getTotalLength(), N = 240, T = [];
    for (let i = 0; i <= N; i++) { const p = put.getPointAtLength(L * i / N); T.push([p.x, p.y]); }
    const kam = $('#kamera'), av = $('#avion'), se = $('#senka'), st = $$('[data-at]', let_), ko = $$('.korak', let_);
    put.style.strokeDasharray = L;
    const tacka = p => { const f = p * N, i = Math.min(N - 1, f | 0), k = f - i; return [T[i][0] + (T[i + 1][0] - T[i][0]) * k, T[i][1] + (T[i + 1][1] - T[i][1]) * k]; };
    const meko = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const crtaj = p => {
      // poletanje i sletanje: kratka pauza na oba kraja
      const r = Math.min(1, Math.max(0, (p - .06) / .8)), [x, y] = tacka(r), [x1, y1] = tacka(Math.max(0, r - .012)), [x2, y2] = tacka(Math.min(1, r + .012));
      const ug = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
      const visina = meko(0, .12, r) * (1 - meko(.86, 1, r)), uski = innerWidth < 800;
      const z = (uski ? 1.1 : 1.15) + meko(0, .2, r) * (uski ? .22 : .38) + meko(.84, 1, r) * (uski ? 1.15 : 1.5), cx = uski ? 800 : 930, cy = uski ? 610 : 520;
      const iy = meko(.84, 1, r) * 34, ix = meko(.84, 1, r) * (uski ? 20 : 30);
      kam.setAttribute('transform', `translate(${cx} ${cy}) scale(${z}) translate(${-x + ix} ${-y + iy})`);
      const s = .62 + visina * .5;
      av.setAttribute('transform', `translate(${x} ${y - visina * 16}) rotate(${ug}) scale(${s * (1 - meko(.975, 1, r))})`);
      se.style.opacity = visina * .28;
      se.setAttribute('transform', `translate(${x + visina * 16} ${y + visina * 18}) rotate(${ug}) scale(${s * .8})`);
      put.style.strokeDashoffset = L * (1 - r);
      st.forEach(e => e.classList.toggle('on', r >= +e.dataset.at && (+e.dataset.at > .9 || r < +e.dataset.at + .19)));
      const k = r < .16 ? 0 : r < .9 ? 1 : 2; ko.forEach((e, i) => e.classList.toggle('on', i === k));
    };
    if (mirno) { let_.classList.add('mirno'); st.forEach(e => e.classList.add('on')); ko.forEach(e => e.classList.add('on')); av.setAttribute('transform', `translate(${T[120]}) rotate(25)`); se.remove(); }
    else {
      let cilj = 0, sad = 0, radi = false;
      const korak = () => { sad += (cilj - sad) * .14; if (Math.abs(cilj - sad) < .0004) sad = cilj; crtaj(sad); if (sad !== cilj) requestAnimationFrame(korak); else radi = false; };
      const meri = () => { const r = let_.getBoundingClientRect(); cilj = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); if (!radi) { radi = true; requestAnimationFrame(korak); } };
      addEventListener('scroll', meri, { passive: true }); addEventListener('resize', () => { crtaj(sad); meri(); }); crtaj(0); meri();
    }
  }

  // ---- razglednice: miš okreće, dodir i tastatura takođe ----
  $$('.razglednica').forEach(r => {
    const postavi = on => { r.classList.toggle('okrenuta', on); r.setAttribute('aria-pressed', on); };
    if (mis) { r.addEventListener('pointerenter', () => postavi(true)); r.addEventListener('pointerleave', () => postavi(false)); }
    r.addEventListener('click', e => { if (!mis || e.detail === 0) postavi(!r.classList.contains('okrenuta')); });
  });

  // ---- sertifikat se naginje za mišem ----
  if (mis && !mirno) $$('[data-nagib]').forEach(k => {
    const p = k.firstElementChild;
    k.addEventListener('pointermove', e => { const r = k.getBoundingClientRect(); p.style.transform = `rotateX(${((e.clientY - r.top) / r.height - .5) * -12}deg) rotateY(${((e.clientX - r.left) / r.width - .5) * 14}deg)`; });
    k.addEventListener('pointerleave', () => { p.style.transform = ''; });
  });
  $$('.poklon').forEach(p => p.addEventListener('click', () => p.classList.toggle('otvoren')));

  // ---- besplatna lekcija u prozoru ----
  const pl = $('.plejer');
  if (pl) {
    const v = $('video', pl);
    $$('[data-video]').forEach(b => b.addEventListener('click', () => { v.src = b.dataset.video; pl.showModal(); v.play().catch(() => {}); }));
    pl.addEventListener('close', () => { v.pause(); v.removeAttribute('src'); v.load(); });
  }

  // ---- plan kursa: brodić prati modul na kome si ----
  const traka = $('.stanice');
  if (traka) {
    const veze = $$('a', traka), brod = $('.brodic'), unutra = $('.stanice-in'), mod = $$('.modul');
    const idi = i => { const a = veze[i]; veze.forEach((x, j) => j === i ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current')); brod.style.transform = `translateX(${a.offsetLeft + a.offsetWidth / 2}px)`; unutra.scrollTo({ left: a.offsetLeft - unutra.clientWidth / 2, behavior: mirno ? 'auto' : 'smooth' }); };
    const o = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) idi(mod.indexOf(e.target)); }), { rootMargin: '-45% 0px -50% 0px' });
    mod.forEach(m => o.observe(m)); idi(0);
  }
})();
