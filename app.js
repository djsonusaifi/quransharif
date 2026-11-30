'use strict';
/* Quran PWA – Android app jaisa, bina ads / popups ke. Plain JS, koi build step nahi. */

const LANGS = {
  hi: { title: 'Hindi Quran', native: 'हिन्दी क़ुरआन', sub: 'अरबी आयतें हिन्दी लिपि में', glyph: 'हि', main: 'hi_tr', rtl: false, font: 'QHindi', surah: 'सूरह', ayah: 'आयतें', para: 'पारा', accent: '#FFB74D', zero: '0', sample: 'बिस्मिल्लाहिर्-रह्मानिर्-रहीम' },
  ur: { title: 'Urdu Quran', native: 'اردو قرآن', sub: 'ہندوستانی رسم الخط', glyph: 'ار', main: 'ur_ar', rtl: true, font: 'QArabic', surah: 'سورۃ', ayah: 'آیات', para: 'پارہ', accent: '#4DD0E1', zero: '۰', sample: 'بِسۡمِ اللهِ الرَّحۡمٰنِ الرَّحِيۡمِ' },
  ar: { title: 'Arabic Quran', native: 'القرآن الكريم', sub: 'Rasm Uthmani – Madina Mushaf', glyph: 'ع', main: 'ar', rtl: true, font: 'QArabic', surah: 'سورة', ayah: 'آيات', para: 'جزء', accent: '#E2B65C', zero: '٠', sample: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ' },
  en: { title: 'English Quran', native: 'English Quran', sub: 'Arabic words in English letters', glyph: 'En', main: 'en_tr', rtl: false, font: 'QEnglish', surah: 'Surah', ayah: 'Ayahs', para: 'Para', accent: '#81C784', zero: '0', sample: 'Bismillaahir Rahmaanir Raheem' },
  bn: { title: 'Bangla Quran', native: 'বাংলা কুরআন', sub: 'আরবি আয়াত বাংলা অক্ষরে', glyph: 'বা', main: 'bn_tr', rtl: false, font: 'QBangla', surah: 'সূরা', ayah: 'আয়াত', para: 'পারা', accent: '#F48FB1', zero: '০', sample: 'বিস্মিল্লাহির্-রাহ্মানির্-রাহীম' },
};
const PARA_NAMES = ['الٓمّٓ', 'سَیَقُولُ', 'تِلْكَ الرُّسُلُ', 'لَنْ تَنَالُوا', 'وَالْمُحْصَنٰتُ', 'لَا یُحِبُّ اللهُ', 'وَاِذَا سَمِعُوْا', 'وَلَوْ اَنَّنَا', 'قَالَ الْمَلَاُ', 'وَاعْلَمُوْا', 'یَعْتَذِرُوْنَ', 'وَمَا مِنْ دَآبَّةٍ', 'وَمَاۤ اُبَرِّئُ', 'رُبَمَا', 'سُبْحٰنَ الَّذِیْۤ', 'قَالَ اَلَمْ', 'اِقْتَرَبَ', 'قَدْ اَفْلَحَ', 'وَقَالَ الَّذِیْنَ', 'اَمَّنْ خَلَقَ', 'اُتْلُ مَاۤ اُوْحِیَ', 'وَمَنْ یَّقْنُتْ', 'وَمَا لِیَ', 'فَمَنْ اَظْلَمُ', 'اِلَیْهِ یُرَدُّ', 'حٰمٓ', 'قَالَ فَمَا خَطْبُكُمْ', 'قَدْ سَمِعَ اللهُ', 'تَبٰرَكَ الَّذِیْ', 'عَمَّ'];
const EMAIL = 'support@bulandtech.in';
const TOTAL = 604;

/* ---------- icons (Material) ---------- */
const IC = {
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  bm: 'M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z',
  bmo: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z',
  set: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58zM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2z',
  tr: 'M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0 0 14.07 6H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z',
  share: 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11A2.99 2.99 0 0 0 21 5a3 3 0 1 0-5.91.7L8.04 9.81A3 3 0 1 0 6 15c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65A2.92 2.92 0 1 0 18 16.08z',
  copy: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
  info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
  help: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26A2 2 0 1 0 10 9H8a4 4 0 1 1 8 0c0 .88-.36 1.68-.93 2.25z',
  shield: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z',
  doc: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
  mail: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
  play: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 14.5v-9l6 4.5-6 4.5z',
  search: 'M15.5 14h-.79l-.28-.27A6.5 6.5 0 1 0 14 15.5l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z',
  del: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  next: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  list: 'M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z',
};
const svg = k => `<svg viewBox="0 0 24 24"><path d="${IC[k]}"/></svg>`;
const ART = {
  moon: `<svg viewBox="0 0 100 100"><defs><linearGradient id="gg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#f6dfa4"/><stop offset=".5" stop-color="#e2b65c"/><stop offset="1" stop-color="#b8862f"/></linearGradient></defs><path d="M58 16a34 34 0 1 0 0 68a40 40 0 0 1 0-68z" fill="url(#gg)"/><path d="M70 30l3 8 8.5.3-6.7 5.3 2.4 8.2-7.2-4.8-7.2 4.8 2.4-8.2-6.7-5.3 8.5-.3z" fill="url(#gg)"/></svg>`,
  mosque: `<svg viewBox="0 0 120 120"><g fill="#f6dfa4" opacity=".9"><rect x="29" y="66" width="62" height="48"/><path d="M32 67c0-30 28-32 28-46 0 14 28 16 28 46z"/><rect x="10" y="38" width="10" height="76"/><path d="M10 38l5-16 5 16z"/><rect x="100" y="38" width="10" height="76"/><path d="M100 38l5-16 5 16z"/><rect x="58" y="6" width="3" height="14"/><circle cx="59.5" cy="17" r="3"/><rect y="112" width="120" height="5"/></g><path d="M53 114V92q7-12 14 0v22zM37 98V84q4-7 8 0v14zM75 98V84q4-7 8 0v14z" fill="#00402e"/></svg>`,
  book: `<svg viewBox="0 0 100 100"><path d="M20 96L80 56M80 96L20 56" stroke="#e2b65c" stroke-width="5" stroke-linecap="round"/><path d="M50 68C38 58 20 58 6 64V24c14-6 32-6 44 4zM50 68c12-10 30-10 44-4V24c-14-6-32-6-44 4z" fill="#fffaeb" stroke="#e2b65c" stroke-width="2.5"/><path d="M13 32l29 2M13 39l29 2M13 46l29 2M58 34l29-2M58 41l29-2M58 48l29-2" stroke="#00684a" stroke-opacity=".6" stroke-width="2"/></svg>`,
};

/* ---------- data ---------- */
const D = {}, inflight = {};
const load = n => D[n] ? Promise.resolve(D[n]) :
  (inflight[n] = inflight[n] || fetch(`data/${n}.json`).then(r => r.json()).then(j => (D[n] = j)));
let VSTART = null; // har surah ka pehla verse id
const vStarts = () => {
  if (!VSTART) { VSTART = [1]; for (let i = 1; i < 114; i++) VSTART[i] = VSTART[i - 1] + D.surahs[i - 1].c; }
  return VSTART;
};
const verseKey = id => { const a = vStarts(); let s = 0; while (s < 113 && a[s + 1] <= id) s++; return [s + 1, id - a[s] + 1]; };
const verseId = (s, a) => vStarts()[s - 1] + a - 1;
const pageOf = (s, a) => { const p = D.pages; let lo = 0, hi = p.length - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; const [ps, pa] = p[m]; if (ps < s || (ps === s && pa <= a)) lo = m; else hi = m - 1; }
  return lo + 1; };
const digits = (n, L) => String(n).replace(/\d/g, d => String.fromCharCode(L.zero.charCodeAt(0) + +d));
const sname = s => D.surahs[s - 1];

/* ---------- prefs (sirf is phone par) ---------- */
const P = Object.assign({ last: null, bm: [], meaning: false, tl: 'en', scale: 1 }, JSON.parse(localStorage.getItem('quran') || '{}'));
const save = () => localStorage.setItem('quran', JSON.stringify(P));
const isBm = (l, s, a) => P.bm.some(b => b.l === l && b.s === s && b.a === a);
const toggleBm = (l, s, a) => {
  const i = P.bm.findIndex(b => b.l === l && b.s === s && b.a === a);
  if (i >= 0) P.bm.splice(i, 1); else P.bm.unshift({ l, s, a });
  save(); toast(i >= 0 ? 'Bookmark removed' : 'Bookmark saved'); return i < 0;
};

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const app = $('#app');
const go = h => { location.hash = h; };
const back = () => (history.length > 1 ? history.back() : go('#/'));
let toastT;
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('show'), 1800); }
const topBar = (title, sub, actions = '', showBack = true) =>
  `<div class="top">${showBack ? `<button class="cb" data-act="back">${svg('back')}</button>` : ''}<div class="t"><h1>${title}</h1>${sub ? `<small>${sub}</small>` : ''}</div>${actions}</div>`;
const star = (n, f) => `<div class="star${f ? ' f' : ''}"><span>${n}</span></div>`;
async function share(text) {
  if (navigator.share) { try { await navigator.share({ text }); } catch (e) { /* cancel */ } }
  else { await navigator.clipboard.writeText(text); toast('Copied ✓'); }
}

/* ===================== HOME ===================== */
async function Home() {
  await load('surahs');
  const last = P.last, s = last && sname(last.s);
  const lc = k => { const L = LANGS[k]; return `<button class="card lang" data-go="#/list/${k}" style="background:linear-gradient(135deg,${L.accent}38,rgba(255,255,255,.06),rgba(255,255,255,.03))">
    <div class="med" style="border-color:${L.accent};background:radial-gradient(${L.accent}88,${L.accent}14)">${L.glyph}</div>
    <div class="nt" style="font-family:${L.font}">${L.native}</div><div class="tt" style="color:${L.accent}">${L.title}</div><div class="st">${L.sub}</div></button>`; };
  app.innerHTML = `<div class="screen">${topBar('Quran', 'Assalamu Alaikum 🌙', `<button class="cb" data-go="#/bm">${svg('bm')}</button><button class="cb" data-go="#/set">${svg('set')}</button>`, false)}
  <div class="wrap">
    <div class="card hero"><div class="cm">${ART.moon}</div><div class="mosque">${ART.mosque}</div>
      <div class="salam">ٱلسَّلَامُ عَلَيْكُمْ</div>
      <div class="lbl">${last ? 'Last Read' : 'Start Reading'}</div>
      <h2>${s ? s.en : 'Al-Faatiha'}</h2>
      <div class="sub">${last ? `${LANGS[last.l].title} • Page ${last.p}` : 'Begin with Al-Faatiha'}</div>
      <button class="btn" data-go="#/read/${last ? last.l : 'hi'}/${last ? last.p : 1}">${svg('play').replace('<svg', '<svg width="20" height="20" fill="#00261b"')} ${last ? 'Continue Reading' : 'Start Reading'}</button>
    </div>
    <div class="sec">Choose Your Quran</div>
    <div class="row">${lc('hi')}${lc('ur')}</div>
    <button class="card arcard" data-go="#/list/ar"><div class="book">${ART.book}</div><div style="flex:1;text-align:left"><b>القرآن الكريم</b><div style="font-weight:700">Arabic Quran</div><small style="color:var(--dim)">Madina Mushaf • 604 Pages • 30 Paras</small></div></button>
    <div class="row">${lc('en')}${lc('bn')}</div>
    <div class="tiles">
      <button class="card tile" data-go="#/bm"><i>${svg('bm')}</i>Bookmarks</button>
      <button class="card tile" data-act="shareapp"><i>${svg('share')}</i>Share App</button>
      <button class="card tile" data-go="#/set"><i>${svg('set')}</i>Settings</button>
    </div>
    <div class="card aod" id="aod"><span class="chip">✦ Ayah of the Day</span><div class="ar">…</div></div>
  </div></div>`;
  // Aaj ki ayat (din ke hisaab se badalti hai)
  const [ar, hi] = await Promise.all([load('ar'), load('hi_tr')]);
  const now = new Date(), doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
  let idx = ((doy + now.getFullYear() * 366) * 7919) % 6236, si = 0;
  while (idx >= ar[si].length) { idx -= ar[si].length; si++; }
  const box = $('#aod'); if (box) box.innerHTML = `<span class="chip">✦ Ayah of the Day</span><div class="ar">${ar[si][idx]}</div><div class="hi">${hi[si][idx]}</div><div class="ref">— ${sname(si + 1).en} ${si + 1}:${idx + 1}</div>`;
}

/* ===================== SURAH / PARA LIST ===================== */
let listTab = 0, listQ = '';
async function List(code) {
  const L = LANGS[code] || LANGS.ar;
  await Promise.all(['surahs', 'juz'].map(load));
  app.innerHTML = `<div class="screen">${topBar(L.title, `${L.native} • 114 Surah • 30 Para • 604 Page`)}
    <div class="tabs"><button data-tab="0" class="${listTab ? '' : 'on'}">Surah</button><button data-tab="1" class="${listTab ? 'on' : ''}">Para (Juz)</button></div>
    ${listTab ? '' : `<label class="search">${svg('search').replace('<svg', '<svg width="20" fill="#e2b65c"')}<input id="q" placeholder="Search surah name or number" value="${listQ.replace(/"/g, '')}"></label>`}
    <div class="wrap" id="items"></div></div>`;
  const draw = () => {
    const q = listQ.trim().toLowerCase().replace(/[-' ]/g, '');
    $('#items').innerHTML = listTab
      ? D.juz.map(([s, a, p], i) => `<button class="card item" data-go="#/read/${code}/${p}">${star(i + 1)}<div class="m"><b>${L.para} ${i + 1}</b><small>${sname(s).en} ${s}:${a} • Page ${p}</small></div><div class="ar">${PARA_NAMES[i]}</div></button>`).join('')
      : D.surahs.filter(s => !q || String(s.n) === q || s.en.toLowerCase().replace(/[-' ]/g, '').includes(q) || s.tr.toLowerCase().includes(q) || s.ar.includes(listQ.trim()))
        .map(s => `<button class="card item" data-go="#/read/${code}/${s.p}">${star(s.n)}<div class="m"><b>${s.en}</b><small>${s.tr} • ${s.t === 'Meccan' ? 'Makki' : 'Madani'} • ${s.c} ${L.ayah}</small></div><div class="ar">${s.ar.replace('سُورَةُ ', '')}</div></button>`).join('');
  };
  draw();
  const q = $('#q'); if (q) q.oninput = () => { listQ = q.value; draw(); };
}

/* ===================== READER ===================== */
const R = { code: 'ar', page: 1, hl: 0 };
async function Reader(code, page, hl) {
  const L = LANGS[code] || LANGS.ar;
  R.code = code in LANGS ? code : 'ar'; R.page = Math.min(TOTAL, Math.max(1, page || 1));
  R.hl = hl ? verseId(...hl.split(':').map(Number)) : 0;
  app.innerHTML = `<div class="reader">${topBar('…', '&nbsp;', `<button class="cb${P.meaning ? ' on' : ''}" data-act="meaning">${svg('tr')}</button><button class="cb" data-act="pagebm" id="pbm">${svg('bmo')}</button>`)}
    <div class="stage" id="stage"></div>
    <div class="pager"><span>1</span><input type="range" id="slider" min="1" max="${TOTAL}" dir="${L.rtl ? 'rtl' : 'ltr'}"><span id="pnum"></span></div></div>`;
  await Promise.all(['surahs', 'pages', 'juz', 'layout', 'wv', 'w_' + R.code].map(load));
  await document.fonts.load(`700 20px ${L.font}`).catch(() => {});
  const sl = $('#slider');
  sl.oninput = () => { $('#pnum').textContent = sl.value; };
  sl.onchange = () => showPage(+sl.value);
  bindSwipe($('#stage'));
  if (R.hl) setTimeout(() => { R.hl = 0; document.querySelectorAll('.w.hl').forEach(e => e.classList.remove('hl')); }, 3500);
  showPage(R.page, 0);
}

async function showPage(p, dir) {
  const L = LANGS[R.code];
  R.page = p = Math.min(TOTAL, Math.max(1, p));
  history.replaceState(null, '', `#/read/${R.code}/${p}`);
  const [s, a, juz] = D.pages[p - 1];
  P.last = { l: R.code, p, s, a }; save();
  const t = $('.top h1'); if (!t) return;
  t.textContent = sname(s).en;
  $('.top small').textContent = `${L.para} ${juz} • Page ${p} / ${TOTAL}`;
  $('#pbm').innerHTML = svg(isBm(R.code, s, a) ? 'bm' : 'bmo');
  $('#slider').value = p; $('#pnum').textContent = p;
  const stage = $('#stage');
  const head = `<div class="ph"><span style="font-family:QArabic">${sname(s).ar.replace('سُورَةُ ', '')}</span><span>${L.para} ${digits(juz, L)}</span></div>`;
  const foot = `<div class="pf"><span class="pno">❖ ${digits(p, L)} ❖</span></div>`;
  if (P.meaning) {
    await Promise.all([load(L.main), load(P.tl)]);
    stage.innerHTML = `<div class="paper"><div class="frame">${head}<div class="tv">${pageAyahs(p).map(([vs, va]) => {
      const ban = va === 1 ? `<div class="ln banner tbn" style="height:46px;font-size:18px">${banner(sname(vs), L)}</div>${vs !== 1 && vs !== 9 ? `<div class="ln bis" style="height:44px;font:700 ${L.rtl ? 22 : 17}px ${L.font}">${L.sample}</div>` : ''}` : '';
      const v = verseId(vs, va);
      return `${ban}<div class="va" data-v="${v}"><div class="mt${L.rtl ? ' rtl' : ''}" style="font-family:${L.font};font-size:${(L.rtl ? 25 : 19) * P.scale}px">${D[L.main][vs - 1][va - 1]} <span class="mk"><b>${digits(va, L)}</b></span></div>
        <div class="me" style="font-size:${15 * P.scale}px">${D[P.tl][vs - 1][va - 1]}</div></div>`;
    }).join('')}</div>${foot}</div></div>`;
  } else {
    stage.innerHTML = `<div class="paper"><div class="frame">${head}<div class="lines${p <= 2 ? ' special' : ''}" style="font-family:${L.font}">${mushafLines(p, L)}</div>${foot}</div></div>`;
    fitLines(stage.querySelector('.lines'), L, p <= 2);
  }
  const paper = stage.querySelector('.paper');
  if (dir) { paper.style.transform = `translateX(${dir * 40}px)`; paper.style.opacity = .3; requestAnimationFrame(() => { paper.style.transform = ''; paper.style.opacity = 1; }); }
}

function pageAyahs(p) {
  const out = [], [s0, a0] = D.pages[p - 1], end = D.pages[p];
  let s = s0, a = a0;
  while (s <= 114 && !(end && s === end[0] && a === end[1])) { out.push([s, a]); if (++a > sname(s).c) { s++; a = 1; } }
  return out;
}
const banner = (s, L) => `<div class="ban"><small>${L.ayah} ${digits(s.c, L)}</small><span style="font-family:${L.rtl ? 'QArabic' : 'inherit'}">${L.rtl ? s.ar : s.en}</span><small>${L.surah} ${digits(s.n, L)}</small></div>`;

/** Ek Mushaf page ki 15 lines. "-" wale lafz agle lafz se jud jaate hain (Innal-lazeena) */
function mushafLines(p, L) {
  const W = D['w_' + R.code], lines = D.layout[p - 1];
  const shown = p <= 2 ? lines.filter(l => l.length) : lines;
  return shown.map(l => {
    if (!l.length) return '<div class="ln"></div>';
    if (l[0] === 's') return `<div class="ln banner">${banner(sname(l[1]), L)}</div>`;
    if (l[0] === 'b') return `<div class="ln bis">${L.sample}</div>`;
    let h = '';
    for (let i = 0; i < l.length; i++) {
      const x = l[i];
      if (x < 0) { h += `<span class="mk" data-v="${-x}"><b>${digits(verseKey(-x)[1], L)}</b></span>`; continue; }
      let t = W[x]; while (t.endsWith('-') && l[i + 1] >= 0) t += W[l[++i]];
      const v = D.wv[x];
      h += `<span class="w${v === R.hl ? ' hl' : ''}" data-v="${v}">${t}</span>`;
    }
    return `<div class="ln words${L.rtl ? ' rtl' : ''}">${h}</div>`;
  }).join('');
}

/** Har line ko poori chaudai mein fit karo – Android app wala hi tareeka */
const ctx = document.createElement('canvas').getContext('2d');
function fitLines(box, L, special) {
  const H = box.clientHeight / 15, Wd = box.clientWidth - 2, ref = 20;
  ctx.font = `700 ${ref}px ${L.font}`;
  const rows = [...box.children];
  const fits = rows.map(r => {
    if (!r.classList.contains('words')) return 99;
    const kids = [...r.children];
    const sum = kids.reduce((w, k) => w + (k.classList.contains('mk') ? ref * 1.5 : ctx.measureText(k.textContent).width), 0);
    return Wd / (sum + (kids.length - 1) * ref * 0.16);
  });
  const wf = fits.filter(f => f < 90).sort((a, b) => a - b);
  const typical = !wf.length ? 1 : wf[(special || R.code === 'en') ? wf.length >> 1 : wf.length >> 2];
  const hMax = H * (L.rtl ? 0.52 : 0.6), size = Math.max(9, Math.min(hMax, ref * typical));
  rows.forEach((r, i) => {
    r.style.height = H + 'px';
    if (fits[i] < 90) {
      const fs = Math.min(size, ref * fits[i] * 0.99);
      r.style.fontSize = fs + 'px';
      if (fs / (ref * fits[i]) <= 0.6) r.classList.add('short');
    } else r.style.fontSize = (r.classList.contains('bis') ? Math.min(size * 1.05, hMax) : H * 0.36) + 'px';
  });
}

/* page palatna (swipe) + ayat par dabake rakhna (long-press) */
function bindSwipe(el) {
  let x0, y0, t0, timer, moved;
  el.addEventListener('touchstart', e => {
    const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); moved = false;
    const v = e.target.closest('[data-v]');
    if (v && !P.meaning) timer = setTimeout(() => { moved = true; openAyah(+v.dataset.v); }, 450);
  }, { passive: true });
  el.addEventListener('touchmove', e => { const t = e.touches[0]; if (Math.abs(t.clientX - x0) > 10 || Math.abs(t.clientY - y0) > 10) { moved = true; clearTimeout(timer); } }, { passive: true });
  el.addEventListener('touchend', e => {
    clearTimeout(timer);
    const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) turn(dx);
  });
  el.addEventListener('contextmenu', e => { const v = e.target.closest('[data-v]'); if (v) { e.preventDefault(); openAyah(+v.dataset.v); } });
  el.addEventListener('click', e => { const v = e.target.closest('.va'); if (v) openAyah(+v.dataset.v); });
}
function turn(dx) { // Arabic/Urdu: daayein → baayein (asli Quran jaisa)
  const fwd = LANGS[R.code].rtl ? dx > 0 : dx < 0;
  const np = R.page + (fwd ? 1 : -1);
  if (np >= 1 && np <= TOTAL) showPage(np, fwd ? 1 : -1);
}
document.addEventListener('keydown', e => { if (!$('#stage')) return; if (e.key === 'ArrowLeft') turn(60); if (e.key === 'ArrowRight') turn(-60); });

async function openAyah(v) {
  const L = LANGS[R.code], [s, a] = verseKey(v);
  await Promise.all([load(L.main), load(P.tl)]);
  const text = D[L.main][s - 1][a - 1], mean = D[P.tl][s - 1][a - 1];
  const full = `${text}\n\n${mean}\n\n— ${sname(s).en} (${s}:${a})\n${location.origin}`;
  const sh = $('#sheet');
  const draw = () => {
    sh.innerHTML = `<div class="box"><h3>${sname(s).en} • ${s}:${a}</h3>
      <div style="font:700 ${L.rtl ? 24 : 19}px/1.8 ${L.font};${L.rtl ? 'direction:rtl;text-align:right' : ''}">${text}</div>
      <div style="color:#6b5b3a;margin-top:8px;line-height:1.55">${mean}</div>
      <div class="acts"><button data-sa="bm"><i>${svg(isBm(R.code, s, a) ? 'bm' : 'bmo')}</i>Bookmark</button><button data-sa="copy"><i>${svg('copy')}</i>Copy</button><button data-sa="share"><i>${svg('share')}</i>Share</button></div></div>`;
  };
  draw(); sh.classList.remove('hidden');
  sh.onclick = async e => {
    const b = e.target.closest('[data-sa]');
    if (!b) { if (!e.target.closest('.box')) sh.classList.add('hidden'); return; }
    if (b.dataset.sa === 'bm') { toggleBm(R.code, s, a); draw(); }
    if (b.dataset.sa === 'copy') { await navigator.clipboard.writeText(full); toast('Copied ✓'); sh.classList.add('hidden'); }
    if (b.dataset.sa === 'share') { sh.classList.add('hidden'); share(full); }
  };
}

/* ===================== BOOKMARKS ===================== */
async function Bookmarks() {
  await Promise.all(['surahs', 'pages'].map(load));
  app.innerHTML = `<div class="screen">${topBar('Bookmarks', `${P.bm.length} saved`)}<div class="wrap">${P.bm.length ? P.bm.map((b, i) =>
    `<div class="card item" data-go="#/read/${b.l}/${pageOf(b.s, b.a)}/${b.s}:${b.a}">${star(b.a, 1)}<div class="m"><b>${sname(b.s).en}</b><small style="color:${LANGS[b.l].accent}">${LANGS[b.l].title} • ${b.s}:${b.a}</small></div><button class="cb" data-del="${i}">${svg('del')}</button></div>`).join('')
    : `<div class="empty"><div style="width:120px;margin:0 auto">${ART.book}</div><h3 style="color:#fff">No bookmarks yet</h3>Long-press any ayah or tap 🔖 on a page to save a bookmark.</div>`}</div></div>`;
}

/* ===================== SETTINGS ===================== */
function Settings() {
  const opt = (k, t, s) => `<button class="opt${P.tl === k ? ' on' : ''}" data-tl="${k}"><b>${t}</b><small>${s}</small></button>`;
  const link = (ic, t, s, attr) => `<a class="link" ${attr}><i>${svg(ic)}</i><span>${t}<small>${s}</small></span>${svg('next').replace('<svg', '<svg width="22" fill="#e2b65c"')}</a>`;
  app.innerHTML = `<div class="screen">${topBar('Settings', 'Personalise your reading')}<div class="wrap">
    <div class="card set"><h4>Translation text size: ${Math.round(P.scale * 100)}%</h4><p>Used when the translation view is on. Mushaf pages always fit 15 lines.</p>
      <input type="range" id="scale" min="0.75" max="1.8" step="0.05" value="${P.scale}">
      <div style="font:700 ${25 * P.scale}px/1.9 QArabic;color:var(--goldl);text-align:center;direction:rtl">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>
      <div style="font:700 ${19 * P.scale}px QHindi;text-align:center">${LANGS.hi.sample}</div></div>
    <div class="card set"><div style="display:flex;align-items:center;gap:12px"><div style="flex:1"><h4>Show translation</h4><p>Shows the meaning below every ayah. You can also switch it from the reader's top bar.</p></div><button class="sw${P.meaning ? ' on' : ''}" data-act="sw"></button></div>
      <h4 style="color:var(--goldl);font-size:13px;margin-top:14px">Translation language (for all Qurans)</h4>
      <div class="opts">${opt('en', 'English', 'Saheeh International')}${opt('hi', 'हिन्दी  Hindi', 'Suhel Farooq Khan')}</div></div>
    <div class="card">${link('info', 'About App', 'Quran – five scripts, one Mushaf', 'href="#/info/about"')}${link('help', 'Help & Feedback', EMAIL, 'href="#/info/help"')}${link('shield', 'Privacy Policy', 'How your data is handled', 'href="#/info/privacy"')}${link('doc', 'Terms & Conditions', 'Rules for using this app', 'href="#/info/terms"')}</div>
    <p style="text-align:center;color:var(--dim);font-size:12px">Made with ❤ by BulandTech</p></div></div>`;
  $('#scale').onchange = e => { P.scale = +e.target.value; save(); Settings(); };
}

/* ===================== INFO PAGES ===================== */
const INFO = {
  about: ['About App', 'Quran – five scripts, one Mushaf', [
    ['Five Qurans in one app', 'Read the complete Holy Quran – all 114 Surahs, 30 Paras and 6,236 Ayahs – in five ways:\n• Arabic – the original Uthmani script of the Madina Mushaf\n• Urdu – the IndoPak (Hindustani) script\n• Hindi – the Arabic recitation in Devanagari letters\n• English – the Arabic recitation in English letters\n• Bangla – the Arabic recitation in Bengali letters'],
    ['Just like your Mushaf at home', 'Every Quran follows the 15-line, 604-page Madina Mushaf layout. Page 50 and line 7 are the same in all five scripts.'],
    ['Features', '• Works offline after the first visit\n• Surah and Para (Juz) index\n• Bookmarks and automatic last-read page\n• Translation in English or Hindi\n• Copy and share any ayah\n• No ads and no tracking'],
    ['Text sources', 'Arabic and IndoPak text: Tanzil.net and Quran.com. Translations: English – Saheeh International; Hindi – Suhel Farooq Khan & Saifur Rahman Nadwi. The Hindi, English and Bangla letters are a reading aid; please learn tajweed from a qualified teacher.'],
  ]],
  help: ['Help & Feedback', 'We are here to help', [
    ['Install on iPhone', 'Open this site in Safari → tap the Share button → "Add to Home Screen". The Quran then opens full-screen like an app and works offline.'],
    ['How do I turn a page?', 'Swipe left or right, like a printed Quran. Use the slider at the bottom to jump to any page.'],
    ['How do I bookmark an ayah?', 'Long-press any word to bookmark, copy or share that ayah. The bookmark button at the top saves the page.'],
    ['How do I see the translation?', 'Tap the translate button at the top of the reader, or switch it on in Settings and choose English or Hindi.'],
    ['Send us feedback', `Found a mistake or have an idea? Email ${EMAIL} with the Surah, Ayah and page number.`],
  ]],
  privacy: ['Privacy Policy', 'Effective 30 November 2026', [
    ['Overview', 'This web app ("Quran") is made by BulandTech. It has no accounts, no ads, no analytics and no tracking.'],
    ['Data on your device', 'Your bookmarks, last-read page and settings are saved only in your browser\'s local storage on this device. They are never sent to us. Clearing the site data or removing the app deletes them.'],
    ['Offline files', 'The Quran text and fonts are stored in your browser\'s cache so the app works offline.'],
    ['Hosting', 'The site is served by a hosting provider (such as Vercel or Netlify), which may keep standard server logs such as IP address and browser type for security, under its own privacy policy.'],
    ['Sharing', 'We do not collect, sell or share personal information. When you share an ayah, it goes through the app you choose.'],
    ['Children', 'The app is suitable for all ages and collects no personal information.'],
    ['Contact', `Questions? Email ${EMAIL}.\nBulandTech, Syana, Bugrasi, District Bulandshahr, Uttar Pradesh 203403, India.`],
  ]],
  terms: ['Terms & Conditions', 'Effective 30 November 2026', [
    ['Use', 'The app is free for personal, non-commercial use. You may read, copy and share ayahs for religious and educational purposes with respect.'],
    ['Restrictions', 'You may not copy, modify, resell or republish the app or its design as your own.'],
    ['Accuracy', 'We present the Quran from verified sources with great care. The Hindi, English and Bangla letters are a reading aid and may not capture every rule of tajweed. The app is provided "as is".'],
    ['Governing law', 'These terms are governed by the laws of India.'],
    ['Contact', `Email ${EMAIL}.`],
  ]],
};
function Info(k) {
  const [t, s, secs] = INFO[k] || INFO.about;
  app.innerHTML = `<div class="screen">${topBar(t, s)}<div class="wrap">
    ${k === 'help' ? `<a class="card link" href="mailto:${EMAIL}?subject=Quran%20App%20Feedback"><i>${svg('mail')}</i><span>Email us<small>${EMAIL}</small></span></a>` : ''}
    ${secs.map(([h, p]) => `<div class="card set info"><h4>${h}</h4><p>${p}</p></div>`).join('')}
    <p style="text-align:center;color:var(--dim);font-size:12px">© 2026 BulandTech</p></div></div>`;
}

/* ===================== ROUTER & EVENTS ===================== */
function route() {
  $('#sheet').classList.add('hidden');
  const [r, a, b, c] = location.hash.replace(/^#\/?/, '').split('/');
  window.scrollTo(0, 0);
  if (r === 'list') return List(a);
  if (r === 'read') return Reader(a, +b, c);
  if (r === 'bm') return Bookmarks();
  if (r === 'set') return Settings();
  if (r === 'info') return Info(a);
  return Home();
}
window.addEventListener('hashchange', route);
window.addEventListener('resize', () => { if ($('#stage')) showPage(R.page); });
document.addEventListener('click', e => {
  const del = e.target.closest('[data-del]');
  if (del) { e.stopPropagation(); const b = P.bm[+del.dataset.del]; toggleBm(b.l, b.s, b.a); return Bookmarks(); }
  const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
  const tab = e.target.closest('[data-tab]'); if (tab) { listTab = +tab.dataset.tab; return route(); }
  const tl = e.target.closest('[data-tl]'); if (tl) { P.tl = tl.dataset.tl; P.meaning = true; save(); return Settings(); }
  const act = e.target.closest('[data-act]'); if (!act) return;
  const k = act.dataset.act;
  if (k === 'back') back();
  if (k === 'shareapp') share(`Quran – Hindi, Urdu, Arabic, English & Bangla Quran\n${location.origin}`);
  if (k === 'sw') { P.meaning = !P.meaning; save(); Settings(); }
  if (k === 'meaning') { P.meaning = !P.meaning; save(); act.classList.toggle('on', P.meaning); showPage(R.page); }
  if (k === 'pagebm') { const [s, a] = D.pages[R.page - 1]; toggleBm(R.code, s, a); $('#pbm').innerHTML = svg(isBm(R.code, s, a) ? 'bm' : 'bmo'); }
});
route();
// Splash: kam se kam 1.8 second dikhao, phir dheere se hatao
setTimeout(() => { const sp = $('#splash'); if (!sp) return; sp.classList.add('out'); setTimeout(() => sp.remove(), 600); },
  Math.max(300, 1800 - performance.now()));
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
