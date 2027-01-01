(() => {
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const mirno = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mis = matchMedia('(hover: hover) and (pointer: fine)').matches; // neki telefoni (Samsung) tvrde da imaju miša

  let ac, idiNa, tisina = () => {}, drzi = 0, plovi = () => {};
  // sve što zavisi od sadržaja strane; poziva se ponovo kad se strana zameni bez učitavanja
  const strana = () => {
  ac?.abort(); ac = new AbortController();
  const na = (t, f, o) => addEventListener(t, f, { ...o, signal: ac.signal });

  // ---- klipovi: pod mišem na računaru, kad su na ekranu na telefonu ----
  const pusti = v => { if (!mirno) v.play().catch(() => {}); };
  const naEkranu = new IntersectionObserver(l => l.forEach(({ target: v, isIntersecting: u }) => {
    v._u = u;
    if (!u) return v.pause();
    if (v.dataset.klip === 'aktivan' ? !v.closest('li') || v.closest('li.on') : !mis && !v.closest('.lekcija')) pusti(v); // na telefonu lekcija uvek pokazuje naslovnu sliku
  }), { threshold: .45 });
  $$('.klip').forEach(v => naEkranu.observe(v));
  if (mis) $$('[data-hover]').forEach(k => {
    const v = $('.klip', k); if (!v) return;
    k.addEventListener('pointerenter', () => pusti(v));
    k.addEventListener('pointerleave', () => v.pause());
  });

  // ---- ulazak sekcija ----
  const ulaz = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vidi'); ulaz.unobserve(e.target); } }), { threshold: .08 });
  $$('.plocica, .lekcija, .razglednica, .sertifikat, .poklon, .karta, .nivoi li, .mreza, .modul').forEach(e => { e.classList.add('ulaz'); ulaz.observe(e); });

  const kraj = $('.kraj');
  if (kraj) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { kraj.classList.add('vidi'); o.disconnect(); } }, { threshold: .6 }).observe(kraj);

  // ---- hero ----
  $$('.rec').forEach(b => b.addEventListener('click', () => {
    const s = $('span', b), t = b.dataset.prevod; b.dataset.prevod = s.textContent; s.textContent = t;
    s.lang = b.classList.toggle('prevedeno') ? 'sr-Latn' : 'tr';
  }));
  // album iz letnje škole
  const al = $('.album');
  if (al) {
    const u = $('ul', al);
    $('.spil').addEventListener('click', () => { al.showModal(); u.scrollLeft = 0; });
    al.addEventListener('click', e => { if (e.target === al) al.close(); const b = e.target.closest('[data-smer]'); if (b) u.scrollBy({ left: b.dataset.smer * u.clientWidth, behavior: mirno ? 'instant' : 'smooth' }); });
  }
  // scena u prozoru miruje kad nije na ekranu
  const scena = $('.scena');
  if (scena) new IntersectionObserver(([e]) => scena.getAnimations({ subtree: true }).forEach(a => e.isIntersecting ? a.play() : a.pause())).observe(scena);

  // ---- "zvuči poznato" ----
  const mamci = $$('.mamci-lista li');
  let kreni;
  const otvori = li => {
    mamci.forEach(x => {
      const on = x === li; x.classList.toggle('on', on); $('button', x).setAttribute('aria-expanded', on);
      const v = $('.klip', x); if (!on) v.pause();
    });
    // video kreće tek kad se boje i visina promene, da prelaz ne zapne
    clearTimeout(kreni); kreni = setTimeout(() => { const v = $('.klip', li); if (li.classList.contains('on') && v._u !== false) pusti(v); }, 350);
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
      const z = (uski ? 1.1 : 1.15) + meko(0, .2, r) * (uski ? .22 : .38) + meko(.84, 1, r) * (uski ? 1.15 : 1.5), cx = 800, cy = 540;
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
      na('scroll', meri, { passive: true }); na('resize', () => { crtaj(sad); meri(); }); crtaj(0); meri();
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
  // poklon se sam otvori kad se do njega stigne
  $$('.poklon').forEach(p => {
    p.addEventListener('click', () => p.classList.toggle('otvoren'));
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); setTimeout(() => p.classList.add('otvoren'), 650); } }, { threshold: .7 }).observe(p);
  });

  // karta se odcepi kad se do nje stigne
  const kd = $('.karta-desno');
  if (kd) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); kd.classList.add('odcepi'); } }, { threshold: .6 }).observe(kd);

  // ---- besplatna lekcija u prozoru ----
  const pl = $('.plejer');
  if (pl) {
    const v = $('video', pl);
    $$('[data-video]').forEach(b => b.closest('.lekcija').addEventListener('click', () => { v.src = b.dataset.video; pl.showModal(); tisina(true); v.play().catch(() => {}); }));
    pl.addEventListener('close', () => { v.pause(); v.removeAttribute('src'); v.load(); tisina(false); });
  }

  // ---- plan kursa: brodić prati modul na kome si ----
  const traka = $('.stanice');
  if (traka) {
    const veze = $$('a', traka), brod = $('.brodic'), mod = $$('.modul');
    plovi = i => { const a = veze[i]; veze.forEach((x, j) => j === i ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current')); brod.style.transform = `translateX(${a.offsetLeft + a.offsetWidth / 2}px)`; };
    const gde = () => { if (Date.now() < drzi) return; let n = 0; mod.forEach((m, i) => { if (m.getBoundingClientRect().top < innerHeight * .4) n = i; }); plovi(n); };
    na('scroll', gde, { passive: true }); na('resize', gde); gde();
  }

  // ---- meni ----
  const vrh = $('.vrh'), burger = $('.burger');
  const meni = on => { vrh.classList.toggle('otvoren', on); burger.setAttribute('aria-expanded', on); };
  burger.addEventListener('click', () => meni(!vrh.classList.contains('otvoren')));
  na('click', e => { if (!e.target.closest('.burger')) meni(false); });
  na('keydown', e => { if (e.key === 'Escape') meni(false); });
  const sekcije = $$('[data-sek]', vrh).map(a => [a, a.dataset.sek === 'vrh' ? $('.hero') : document.getElementById(a.dataset.sek)]).filter(x => x[1]), gore = $('.gore');
  const prati = () => {
    gore.classList.toggle('vidi', scrollY > innerHeight * 1.2);
    sekcije.forEach(([a, s]) => { const r = s.getBoundingClientRect(), on = r.top < innerHeight * .45 && r.bottom > innerHeight * .45; on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  };
  na('scroll', prati, { passive: true }); prati();

  // ---- pozivnica u zajednicu: stigne jednom, posle poklon lekcija ----
  const po = $('.posta');
  if (po) {
    const z = $('#zajednica'), bilo = v => { try { if (v) localStorage.posta = v; return localStorage.posta; } catch { } };
    const zatvori = () => { po.classList.remove('stigla'); bilo('da'); ac2.disconnect(); };
    const ac2 = new IntersectionObserver(l => l.forEach(({ target: t, isIntersecting: u, boundingClientRect: k }) => {
      if (t === z) { if (u) zatvori(); } else if (u && !bilo()) po.classList.add('stigla');
    }), { threshold: .2 });
    if (!bilo()) { ac2.observe(z); ac2.observe($('#dobijas')); }
    $('button', po).addEventListener('click', zatvori); $('a', po).addEventListener('click', zatvori);
  }

  // ---- prijava na pisma (kit.com) ----
  const nf = $('form.pisma-polje');
  if (nf) nf.addEventListener('submit', async e => {
    e.preventDefault();
    const s = $('[role=status]', nf), b = $('button', nf);
    b.disabled = true; s.textContent = 'Šaljem…';
    try {
      const r = await fetch(`https://app.kit.com/forms/${nf.dataset.forma}/subscriptions`, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(nf) }), j = await r.json();
      if (j.status === 'quarantined' && j.url) return location.assign(j.url); // Kit traži potvrdu da nije robot
      if (!r.ok || j.status !== 'success') throw 0;
      nf.reset(); nf.closest('.pisma').classList.add('poslato'); s.textContent = 'Hoş geldin, tu si! Od sada ti pišem na mejl. Ako ne vidiš moje pismo, pogledaj i Spam.';
    } catch { s.textContent = 'Nešto je zapelo. Pokušaj ponovo ili mi piši na Instagramu.'; }
    b.disabled = false;
  });

  // ---- pitanje: šalje se sa sajta pravo na mejl ----
  const pf = $('form.pitaj-polje');
  if (pf) pf.addEventListener('submit', async e => {
    e.preventDefault();
    const s = $('[role=status]', pf), b = $('button', pf), d = Object.fromEntries(new FormData(pf));
    b.disabled = true; s.textContent = 'Šaljem…';
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...d, access_key: pf.dataset.kljuc, subject: 'Pitanje sa sajta nauciturski', from_name: 'nauciturski sajt' }) });
      if (!r.ok || !(await r.json()).success) throw 0;
      pf.reset(); s.textContent = 'Stiglo je! Odgovaram ti na mejl.';
    } catch { s.textContent = 'Nešto je zapelo. Pokušaj ponovo ili mi piši na Instagramu.'; }
    b.disabled = false;
  });
  };

  // ---- skrolovanje ka sekcijama ----
  const vrhOd = e => { let y = 0; for (; e; e = e.offsetParent) y += e.offsetTop; return y; }; // bez animacije ulaska
  let voznja = 0;
  const stani = () => cancelAnimationFrame(voznja);
  ['wheel', 'touchstart', 'keydown'].forEach(t => addEventListener(t, stani, { passive: true }));
  // ka vrhu se stvarno skroluje kroz celu stranu
  const naVrh = () => {
    stani(); if (mirno) return scrollTo(0, 0);
    const od = scrollY, t = Math.min(1900, 500 + od * .12), t0 = performance.now();
    const k = s => { const x = Math.min(1, (s - t0) / t), m = x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; scrollTo({ top: od * (1 - m), behavior: 'instant' }); if (x < 1) voznja = requestAnimationFrame(k); };
    voznja = requestAnimationFrame(k);
  };
  // daleke mete preskaču sve između, pa se ne prolazi kroz mapu ni kroz module
  idiNa = (id, glatko = true) => {
    if (id === 'vrh') { naVrh(); return true; }
    const m = document.getElementById(id); if (!m) return false;
    stani();
    const y = Math.max(0, vrhOd(m) - (parseFloat(getComputedStyle(m).scrollMarginTop) || (m.matches('section') ? 60 : 100))), put = y - scrollY;
    if (Math.abs(put) > innerHeight * 1.2) scrollTo({ top: y - Math.sign(put) * innerHeight * .3, behavior: 'instant' });
    scrollTo({ top: y, behavior: mirno || !glatko ? 'instant' : 'smooth' });
    return true;
  };

  // ---- druga strana se ubacuje bez ponovnog učitavanja, pa muzika ne staje ----
  let ovde = location.pathname;
  const predji = async (url, y) => {
    const d = new DOMParser().parseFromString(await (await fetch(url.pathname)).text(), 'text/html');
    if (!$('main', d)) throw 0;
    const zameni = () => {
      document.documentElement.classList.add('bez-intro');
      $('main').replaceWith($('main', d)); $('.vrh').replaceWith($('.vrh', d));
      document.title = d.title; document.body.className = d.body.className; ovde = url.pathname;
      strana();
      scrollTo({ top: y || 0, behavior: 'instant' });
      if (y === undefined && url.hash) idiNa(url.hash.slice(1), false);
    };
    if (y === undefined) { history.replaceState({ y: scrollY }, ''); history.pushState(null, '', url); }
    if (document.startViewTransition && !mirno) document.startViewTransition(zameni); else zameni();
  };
  addEventListener('popstate', e => { if (location.pathname !== ovde) predji(new URL(location), e.state?.y || 0).catch(() => location.reload()); });

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || a.target) return;
    const u = new URL(a.href); if (u.host !== location.host || !/^http/.test(u.protocol)) return;
    if (u.pathname !== location.pathname) {
      if (document.body.classList.contains('greska')) return;
      e.preventDefault(); predji(u).catch(() => { location.href = u; }); return;
    }
    const id = u.hash.slice(1); if (!id) return;
    if (a.closest('.stanice')) { drzi = Date.now() + 900; plovi($$('.stanice a').indexOf(a)); }
    if (idiNa(id)) { e.preventDefault(); history.replaceState(null, '', id === 'vrh' ? location.pathname : u.hash); if (id !== 'vrh') { const m = document.getElementById(id); m.tabIndex = -1; m.focus({ preventScroll: true }); } }
  });

  // ---- muzika: pregledač je pušta tek posle prvog dodira; izbor se pamti ----
  const mz = $('.muzika');
  if (mz) {
    const pamti = v => { try { if (v === undefined) return localStorage.muzika; localStorage.muzika = v; } catch { } };
    const z = new Audio(); z.loop = true; z.preload = 'none'; z.src = mz.dataset.pesma;
    const pokazi = () => { mz.setAttribute('aria-pressed', !z.paused); mz.setAttribute('aria-label', z.paused ? 'Pusti muziku' : 'Ugasi muziku'); };
    z.addEventListener('play', pokazi); z.addEventListener('pause', pokazi);
    const prvi = e => { if (mz.contains(e.target)) return skini(); z.play().then(skini).catch(() => {}); };
    const skini = () => ['click', 'keydown'].forEach(t => removeEventListener(t, prvi));
    if (pamti() !== 'ne') { ['click', 'keydown'].forEach(t => addEventListener(t, prvi)); z.play().then(skini).catch(() => {}); }
    mz.addEventListener('click', () => { if (z.paused) { z.play().catch(() => {}); pamti('da'); } else { z.pause(); pamti('ne'); } });
    let vrati = false;
    document.addEventListener('visibilitychange', () => { if (document.hidden) { vrati = !z.paused; z.pause(); } else if (vrati) z.play().catch(() => {}); });
    let bilo = false;
    tisina = on => { if (on) { bilo = !z.paused; z.pause(); skini(); } else if (bilo) z.play().catch(() => {}); };
  }

  strana();
})();
