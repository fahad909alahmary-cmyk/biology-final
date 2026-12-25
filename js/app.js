/* Biology Final — app.js : router + state (localStorage) + UI */
(function () {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const KEY = 'bio_final_v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
S = S || { theme: null, lessons: {} };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const LS = id => S.lessons[id] || (S.lessons[id] = { read: {}, flash: {}, quiz: { best: 0, total: 0 }, summary: 0 });

/* ---------- theme ---------- */
function applyTheme() {
  const t = S.theme || 'dark';
  document.documentElement.dataset.theme = t;
  $('#theme').innerHTML = t === 'dark' ? ICON.sun : ICON.moon;
}
$('#theme').onclick = () => { S.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); };

/* ---------- icons ---------- */
const sv = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON = {
  sun: sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: sv('<path d="M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10z"/>'),
  book: sv('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/>'),
  card: sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 10h10M7 14h6"/>'),
  check: sv('<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>'),
  net: sv('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7l8 1M7 8l4 8M17 10l-4 6"/>'),
  trophy: sv('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 20h8"/>')
};
const LICON = [
  sv('<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>'),
  sv('<path d="M7 3c0 6 10 12 10 18M17 3c0 6-10 12-10 18M9 8h6M9 16h6"/>'),
  sv('<path d="M10 4l4 2-3 7M8 14a5 5 0 0 0 8 0M6 20h12"/>'),
  sv('<path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.500-7 10-7 10z"/>'),
  sv('<path d="M9 4v8c0 4-2 7-5 7 0-5 1-10 5-15zM15 4v8c0 4 2 7 5 7 0-5-1-10-5-15z"/>'),
  sv('<path d="M9 5a3 3 0 0 0-3 3 3 3 0 0 0-1 5 3 3 0 0 0 4 4zM15 5a3 3 0 0 1 3 3 3 3 0 0 1 1 5 3 3 0 0 1-4 4zM12 5v12"/>'),
  sv('<path d="M6 8a2 2 0 1 1 2-2l8 8a2 2 0 1 1 2 2 2 2 0 1 1-2 2L8 10a2 2 0 0 1-2-2z"/>'),
  sv('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>'),
  sv('<path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14zM5 19l8-8"/>')
];

applyTheme();
/* ---------- helpers ---------- */
const toast = m => { const t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(toast.h); toast.h = setTimeout(() => t.style.display = 'none', 2200); };
function say(text) {
  if (!('speechSynthesis' in window)) return toast('النطق الصوتي غير مدعوم في هذا المتصفح');
  const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, '').replace(/[()\/→]/g, ', '));
  u.lang = 'en-US'; u.rate = .85;
  const v = speechSynthesis.getVoices().find(v => /^en[-_]US/i.test(v.lang) && v.localService) || speechSynthesis.getVoices().find(v => /^en/i.test(v.lang));
  if (v) u.voice = v;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
function decorate(root) {
  $$('.term', root).forEach(t => {
    if (t.dataset.d) return; t.dataset.d = 1;
    const en = t.textContent, pr = t.dataset.pron;
    const extra = (pr && en.length >= 8 ? `<span class="pron">(${pr})</span>` : '') + `<button class="say" data-say="${en.replace(/"/g, '')}" aria-label="نطق">🔊</button>`;
    t.insertAdjacentHTML('afterend', extra);
  });
}
const progress = id => {
  const L = LESSONS[id]; if (!L) return 0; const s = LS(id);
  const c = Object.keys(s.read).length / L.cards.length;
  const f = Object.values(s.flash).filter(v => v === 'yes').length / L.flashcards.length;
  const q = s.quiz.total ? s.quiz.best / s.quiz.total : 0;
  return Math.min(1, .35 * c + .25 * f + .3 * q + .1 * (s.summary ? 1 : 0));
};
const overall = () => LESSON_INDEX.reduce((a, l) => a + progress(l.id), 0) / LESSON_INDEX.length;

/* ---------- router ---------- */
let cur = { id: null, tab: 'explain' };
function route() {
  const h = location.hash.replace(/^#\/?/, '').split('/');
  window.scrollTo(0, 0);
  if (h[0] === 'lesson' && LESSONS[h[1]]) { cur = { id: +h[1], tab: h[2] || 'explain' }; return renderLesson(); }
  renderDash();
}
addEventListener('hashchange', route);
$('#back').onclick = () => location.hash = '#/';

/* ---------- dashboard ---------- */
function mapSVG() {
  const pts = LESSON_INDEX.map((l, i) => { const a = i / 9 * 2 * Math.PI - Math.PI / 2; return [200 + 150 * Math.cos(a), 60 + 45 * Math.sin(a) * 1, l]; });
  const P = id => pts[id - 1];
  let lines = '';
  LESSON_INDEX.forEach(l => l.links.forEach(t => { const a = P(l.id), b = P(t); lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--accent)" stroke-width="2"/>`; }));
  return `<svg class="mapdots" viewBox="0 0 400 120" direction="ltr">${lines}${pts.map(([x, y, l]) => `<circle cx="${x}" cy="${y}" r="13" fill="${l.ready ? 'var(--accent)' : 'var(--surface2)'}" stroke="var(--line)"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" fill="${l.ready ? '#fff' : 'var(--muted)'}">${l.id}</text>`).join('')}</svg>`;
}
function renderDash() {
  $('#back').style.display = 'none'; $('#ttl').innerHTML = 'Biology <small>Final</small>';
  const o = Math.round(overall() * 100), ready = LESSON_INDEX.filter(l => l.ready);
  let cardsRead = 0, cardsAll = 0, fk = 0, fAll = 0, qb = 0, qAll = 0;
  ready.forEach(l => { const L = LESSONS[l.id], st = LS(l.id); cardsRead += Object.keys(st.read).length; cardsAll += L.cards.length; fk += Object.values(st.flash).filter(v => v === 'yes').length; fAll += L.flashcards.length; qb += st.quiz.best; qAll += L.quiz.length; });
  const C = 2 * Math.PI * 62, off = C * (1 - o / 100);
  const stat = (ic, n, l) => `<div class="tile stat"><div class="ic">${ic}</div><div><div class="n">${n}</div><div class="l">${l}</div></div></div>`;
  app.innerHTML = `
  <div class="bento">
    <section class="tile hero"><div class="ring"><svg viewBox="0 0 150 150"><defs><linearGradient id="rgd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14b8a6"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs>
      <circle cx="75" cy="75" r="62" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="75" cy="75" r="62" fill="none" stroke="url(#rgd)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}" style="transition:stroke-dashoffset .8s"/></svg><b>${o}%<small>الإنجاز الكلي</small></b></div>
      <div><h2>مرحباً بك 👋</h2><p>مذاكرة فاينل مادة Biology — ${ready.length} من 9 دروس جاهزة. كمّل من حيث توقفت، وتقدمك يُحفظ تلقائياً.</p>
      <div style="margin-top:14px"><button class="btn primary" data-lesson="1">${ICON.book.replace('<svg','<svg width="20" height="20"')} متابعة الدرس الأول</button></div></div></section>
    ${stat(ICON.book, `${cardsRead}<small class="en" style="font-size:.5em;color:var(--muted)"> / ${cardsAll}</small>`, 'بطاقات شرح مقروءة')}
    ${stat(ICON.card, `${fk}<small class="en" style="font-size:.5em;color:var(--muted)"> / ${fAll}</small>`, 'Flashcards عرفتها')}
    ${stat(ICON.check, `${qb}<small class="en" style="font-size:.5em;color:var(--muted)"> / ${qAll}</small>`, 'أفضل نتيجة اختبار')}
    ${stat(ICON.trophy, `${ready.length}<small class="en" style="font-size:.5em;color:var(--muted)"> / 9</small>`, 'دروس جاهزة')}
  </div>
  <div class="sec-t">الدروس</div>
  <div class="grid">${LESSON_INDEX.map(l => {
    const p = Math.round(progress(l.id) * 100);
    return `<button class="lcard ${l.ready ? '' : 'soon'}" data-lesson="${l.id}"><span class="pill ${l.ready ? 'go' : ''}">${l.ready ? (p ? p + '%' : 'ابدأ') : 'قريباً'}</span>
      <div class="ico">${LICON[l.id - 1]}</div><h3>الدرس ${l.id}: ${l.ar}</h3><div class="sub">${l.en}</div>
      <div class="bar sm"><i style="width:${p}%"></i></div></button>`;
  }).join('')}</div>
  <div class="sec-t">أدوات المراجعة الشاملة</div>
  <div class="special">
    <button class="lcard" data-act="soon" data-m="خريطة الترابط ستُفعّل مع اكتمال الدروس"><div class="ico">${ICON.net}</div><h3>خريطة ترابط الدروس</h3><div class="hint" style="font-size:.85rem">مكان مخصص لربط مفاهيم الدروس ببعضها</div>${mapSVG()}</button>
    <button class="lcard" data-act="soon" data-m="الاختبار الشامل يُفتح بعد إضافة كل الدروس (${ready.length}/9)"><div class="ico">${ICON.trophy}</div><h3>اختبار الفاينل الشامل</h3><div class="hint" style="font-size:.85rem">🔒 يُفتح عند اكتمال الدروس التسعة (${ready.length}/9)</div><div class="bar sm" style="margin-top:14px"><i style="width:${ready.length / 9 * 100}%"></i></div></button>
  </div>`;
}

/* ---------- lesson ---------- */
const TABS = [['explain', 'الشرح البصري'], ['maps', 'الخريطة والمخططات'], ['flash', 'بطاقات المراجعة'], ['quiz', 'اختبار الدرس'], ['sum', 'زبدة الدرس']];
function renderLesson() {
  const L = LESSONS[cur.id];
  $('#back').style.display = ''; $('#back').textContent = '→ الرئيسية'; $('#ttl').innerHTML = `الدرس ${L.id}: ${L.ar} <small class="en">· ${L.en}</small>`;
  app.innerHTML = `<div class="tabs">${TABS.map(([k, n]) => `<a class="tab ${k === cur.tab ? 'on' : ''}" href="#/lesson/${L.id}/${k}" style="text-decoration:none;display:inline-flex;align-items:center">${n}</a>`).join('')}</div><div id="tabbody"></div>`;
  const body = $('#tabbody');
  ({ explain: tabExplain, maps: tabMaps, flash: tabFlash, quiz: tabQuiz, sum: tabSum }[cur.tab] || tabExplain)(L, body);
  decorate(body);
  if (cur.tab === 'explain') observeRead(L);
}

/* ----- components ----- */
function viewerHTML(L, id) {
  const s = L.svgs[id];
  return `<div class="viewer" data-sv="${id}"><div class="bt"><b>🔬 ${s.title}</b><button class="btn" data-act="qmode">🎯 وضع اختبار الرسم (إخفاء المسميات)</button></div>${s.markup}<div class="hintbar">اضغط على أي جزء في الرسمة لتظهر التسمية والشرح.</div><div class="info"></div></div>`;
}
function stepperHTML(L, id) {
  const s = L.steppers[id];
  return `<div class="stepper" data-st="${id}" data-i="0"><h4>➡️ ${s.title} (خطوة بخطوة)</h4><div class="steps">${s.steps.map((x, i) => `${i ? '<span class="arr">←</span>' : ''}<button class="stp" data-act="stgo" data-i="${i}">${i + 1}. ${x.t}</button>`).join('')}</div><div class="sdesc"></div>
  <div class="fcbtns"><button class="btn" data-act="stprev">▶ السابق</button><button class="btn primary" data-act="stnext">التالي ◀</button><button class="btn" data-act="streset">↺</button></div></div>`;
}
function paintStepper(el) {
  const L = LESSONS[cur.id], s = L.steppers[el.dataset.st], i = +el.dataset.i;
  $$('.stp', el).forEach((b, k) => { b.classList.toggle('done', k < i); b.classList.toggle('cur', k === i); });
  $('.sdesc', el).innerHTML = `<b class="en" style="direction:ltr;display:block">${s.steps[i].t}</b>${s.steps[i].d}`;
}
const tableHTML = t => `<div class="tcap">${t.title}</div><div class="tw"><table><thead><tr>${t.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${t.note ? `<div class="tnote">${t.note}</div>` : ''}`;

function afterRender(root) { $$('.stepper', root).forEach(paintStepper); }

function tabExplain(L, body) {
  const done = LS(L.id).read;
  body.innerHTML = `<div class="legend">🔴 أحمر = مهم جداً / فخ اختبار &nbsp; 🟠 برتقالي = متوسط &nbsp; 🟢 أخضر = أساسي &nbsp;•&nbsp; اضغط على أي مصطلح إنجليزي أزرق أو زر 🔊 لسماع نطقه.</div>` +
    L.cards.map(c => {
      const lvl = c.badges[0].c, hasMedia = (c.imgs && c.imgs.length);
      const media = hasMedia ? `<div class="media">${c.imgs.map(i => `<figure><img loading="lazy" src="${i.src}" alt="${i.cap}" data-zoom><figcaption>${i.cap}</figcaption></figure>`).join('')}</div>` : '';
      return `<article class="card lvl-${lvl}" id="${c.id}" data-card="${c.id}">
        <h3>${c.title} ${c.badges.map(b => `<span class="badge ${b.c}">${b.t}</span>`).join('')}<span class="read">${done[c.id] ? '✓ تمت القراءة' : ''}</span></h3>
        <div class="cols ${hasMedia ? 'has-media' : ''}"><div>${c.body}${c.analogy ? `<div class="analogy">💡 <b>تشبيه:</b> ${c.analogy}</div>` : ''}${c.trap ? `<div class="trap">⚠️ <b>انتبه:</b> ${c.trap}</div>` : ''}</div>${media}</div>
        ${c.svgId ? viewerHTML(L, c.svgId) : ''}${c.stepId ? stepperHTML(L, c.stepId) : ''}</article>`;
    }).join('');
  afterRender(body);
}
function observeRead(L) {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      const id = e.target.dataset.card, s = LS(L.id);
      if (!s.read[id]) { s.read[id] = 1; save(); const r = $('.read', e.target); if (r) r.textContent = '✓ تمت القراءة'; }
      io.unobserve(e.target);
    }
  }), { threshold: .35 });
  $$('[data-card]').forEach(c => io.observe(c));
}

function mindHTML(n, root) {
  if (!n.c) return `<span class="leaf">${n.t}</span>`;
  return `<details ${root ? 'open' : ''}><summary>${n.t}</summary>${n.c.map(x => mindHTML(x)).join('')}</details>`;
}
function tabMaps(L, body) {
  const figs = []; L.cards.forEach(c => (c.imgs || []).forEach(i => { if (!/slide\d+\.jpg$/.test(i.src) && !figs.some(f => f.src === i.src)) figs.push(i); }));
  body.innerHTML = `<h2 class="sec">🧠 الخريطة الذهنية التفاعلية</h2>
   <div class="fc-bar"><button class="btn" data-act="mmall" data-o="1">توسيع الكل</button><button class="btn" data-act="mmall" data-o="0">طي الكل</button></div>
   <div class="mm" id="mm">${mindHTML(L.mindmap, true)}</div>
   <h2 class="sec">🔬 الرسومات التفاعلية</h2>${Object.keys(L.svgs).map(id => viewerHTML(L, id)).join('')}
   <h2 class="sec">➡️ مخططات الخطوات</h2>${Object.keys(L.steppers).map(id => stepperHTML(L, id)).join('')}
   <h2 class="sec">📊 جداول المقارنة</h2>${L.tables.map(tableHTML).join('')}
   <h2 class="sec">🖼️ الصور والرسومات المستخرجة من المحاضرة</h2><div class="gal">${figs.map(f => `<figure style="margin:0"><img loading="lazy" src="${f.src}" alt="${f.cap}" data-zoom><figcaption class="hint" style="font-size:.75rem">${f.cap}</figcaption></figure>`).join('')}</div>
   <h2 class="sec">🎞️ شرائح المحاضرة الأصلية (${L.slideCount})</h2><div class="gal">${Array.from({ length: L.slideCount }, (_, i) => `<img loading="lazy" src="${L.slidePath}${String(i + 1).padStart(2, '0')}.jpg" alt="slide ${i + 1}" data-zoom>`).join('')}</div>`;
  afterRender(body);
}

/* ----- flashcards ----- */
const fc = { filter: 'all', pos: 0, flip: false };
function tabFlash(L, body) {
  const st = LS(L.id).flash, all = L.flashcards.map((_, i) => i);
  const deck = all.filter(i => fc.filter === 'all' ? true : fc.filter === 'no' ? st[i] === 'no' : !st[i]);
  const cnt = v => all.filter(i => st[i] === v).length;
  if (fc.pos >= deck.length) fc.pos = Math.max(0, deck.length - 1);
  const idx = deck[fc.pos], c = L.flashcards[idx];
  const fb = (k, t) => `<button class="btn ${fc.filter === k ? 'on' : ''}" data-act="ffilter" data-f="${k}">${t}</button>`;
  body.innerHTML = `<div class="fc-bar">${fb('all', `الكل (${all.length})`)}${fb('no', `❌ لم أعرفها فقط (${cnt('no')})`)}${fb('new', `🆕 لم أراجعها (${all.length - cnt('yes') - cnt('no')})`)}<span class="hint">✅ عرفتها: ${cnt('yes')}</span></div>` +
   (c ? `<div class="hint" style="text-align:center">بطاقة ${fc.pos + 1} من ${deck.length}</div>
   <div class="fc ${fc.flip ? 'flip' : ''}" data-act="flip"><div class="in">
     <div class="f"><span class="st">${st[idx] === 'yes' ? '✅' : st[idx] === 'no' ? '❌' : ''}</span><div class="en">${c.en}</div><div class="pron" style="font-size:1rem;margin:6px">النطق: ${c.pron}</div><button class="say big" data-say="${c.en.replace(/"/g, '')}" aria-label="نطق">🔊</button><div class="hint">اضغط لقلب البطاقة</div></div>
     <div class="b"><div class="ar2">${c.ar}</div><p>${c.fn}</p></div></div></div>
   <div class="fcbtns"><button class="btn" data-act="fprev">▶ السابقة</button><button class="btn bad" data-act="fmark" data-v="no">❌ لم أعرفها</button><button class="btn ok" data-act="fmark" data-v="yes">✅ عرفتها</button><button class="btn" data-act="fnext">التالية ◀</button></div>`
   : `<div class="q" style="text-align:center">🎉 لا توجد بطاقات في هذا الفلتر.</div>`) +
   `<div class="fcbtns" style="margin-top:14px"><button class="btn" data-act="freset">إعادة ضبط التقدم</button></div>`;
  fc._deck = deck;
}

/* ----- quiz ----- */
const qz = { i: 0, score: 0, sel: null, done: false, started: false };
function qSvg(L, q) { const s = L.svgs[q.svg.id]; return `<div class="qsvg"><div class="viewer quiz" data-sv="${q.svg.id}" data-hl="${q.svg.part}">${s.markup}</div></div>`; }
function tabQuiz(L, body) {
  const s = LS(L.id), Q = L.quiz;
  if (!qz.started) {
    body.innerHTML = `<div class="q" style="text-align:center"><h3>اختبار الدرس (${Q.length} سؤال)</h3><p>اختيارات + أسئلة رسومات (الجزء المضاء في رسمة بدون مسميات). تصحيح فوري مع شرح كل خيار.</p>${s.quiz.total ? `<p>أفضل نتيجة: <b>${s.quiz.best} / ${s.quiz.total}</b></p>` : ''}<button class="btn primary" data-act="qstart">ابدأ الاختبار</button></div>`; return;
  }
  if (qz.done) {
    body.innerHTML = `<div class="q"><div class="score">${qz.score} / ${Q.length}</div><p style="text-align:center">${qz.score / Q.length >= .8 ? '🌟 ممتاز!' : qz.score / Q.length >= .6 ? '👍 جيد، راجع الأخطاء' : '📚 راجع الشرح وأعد المحاولة'}</p><div class="fcbtns"><button class="btn primary" data-act="qstart">إعادة الاختبار</button></div></div>`; return;
  }
  const q = Q[qz.i], ans = qz.sel != null;
  body.innerHTML = `<div class="hint">سؤال ${qz.i + 1} من ${Q.length} • النتيجة: ${qz.score}</div><div class="bar sm"><i style="width:${qz.i / Q.length * 100}%"></i></div>
   <div class="q"><h3>${q.svg ? '🖼️ ' : ''}${q.q}</h3>${q.svg ? qSvg(L, q) : ''}
   ${q.o.map((o, k) => {
     let cls = ''; if (ans) cls = k === q.a ? 'right' : k === qz.sel ? 'wrong' : '';
     return `<button class="opt ${cls}" data-act="qans" data-k="${k}" ${ans ? 'disabled' : ''}><span class="lt">${"أبجد"[k]}</span><span class="tx"><span class="t">${o[0]}</span>${ans ? `<span class="why">${k === q.a ? (/^صح/.test(o[1]) ? '✅ ' : '✅ صح: ') : '❌ خطأ: '}${o[1]}</span>` : ''}</span></button>`;
   }).join('')}
   ${ans ? `<div class="fcbtns"><button class="btn primary" data-act="qnext">${qz.i + 1 < Q.length ? 'السؤال التالي ◀' : 'عرض النتيجة'}</button></div>` : ''}</div>`;
  $$('.viewer[data-hl]', body).forEach(v => $$(`.part[data-part="${v.dataset.hl}"]`, v).forEach(e => e.classList.add('hl')));
}

/* ----- summary ----- */
function tabSum(L, body) {
  const s = L.summary; LS(L.id).summary = 1; save();
  body.innerHTML = `<div class="card lvl-red sum"><h3>⭐ زبدة الدرس لليلة الاختبار</h3><ul>${s.bullets.map(b => `<li>${b}</li>`).join('')}</ul></div>
   <div class="card lvl-red"><h3>⚠️ فخاخ الاختبار</h3><ul>${s.traps.map(b => `<li>${b}</li>`).join('')}</ul></div>
   <div class="card lvl-orange"><h3>🔢 أرقام لازم تحفظها</h3><div class="nums">${s.numbers.map(n => `<div><b>${n[0]}</b>${n[1]}</div>`).join('')}</div></div>
   ${L.tables.map(tableHTML).join('')}`;
}

/* ---------- viewer interactions ---------- */
function selectPart(v, part, reveal) {
  const L = LESSONS[cur.id], p = L.svgs[v.dataset.sv].parts[part]; if (!p) return;
  $$('.sel', v).forEach(e => e.classList.remove('sel'));
  $$(`.part[data-part="${part}"]`, v).forEach(e => e.classList.add('sel'));
  const info = $('.info', v); if (!info) return;
  const x = '<button class="x" data-act="closeinfo" aria-label="إغلاق">✕</button>';
  info.classList.add('show');
  if (v.classList.contains('quiz') && !reveal) {
    info.innerHTML = x + `🎯 <b>وضع الاختبار:</b> ما اسم هذا الجزء؟ فكّر ثم <button class="btn" data-act="reveal" data-part="${part}" style="min-height:38px;margin-inline-start:8px">اكشف الإجابة</button>`; return;
  }
  info.innerHTML = x + `<div class="en">${p.en} <button class="say" data-say="${p.en.replace(/"/g, '').replace(/\(.*?\)/g, '')}">🔊</button></div><div><b>${p.ar}</b></div><div style="font-size:.93rem">${p.fn}</div>`;
}

/* ---------- zoom ---------- */
let zw = 96;
const zimg = $('#zimg');
function openZoom(src) { zimg.src = src; zw = 96; zimg.style.width = zw + '%'; $('#zoom').classList.add('on'); }
$('#zin').onclick = () => { zw = Math.min(400, zw + 40); zimg.style.width = zw + '%'; };
$('#zout').onclick = () => { zw = Math.max(50, zw - 40); zimg.style.width = zw + '%'; };
$('#zfit').onclick = () => { zw = 96; zimg.style.width = '96%'; };
$('#zclose').onclick = () => $('#zoom').classList.remove('on');
zimg.ondblclick = () => { zw = zw > 100 ? 96 : 220; zimg.style.width = zw + '%'; };

/* ---------- delegated events ---------- */
app.addEventListener('click', e => {
  const t = e.target;
  const sayEl = t.closest('[data-say]'); if (sayEl) { e.stopPropagation(); return say(sayEl.dataset.say); }
  const term = t.closest('.term'); if (term) return say(term.textContent);
  const z = t.closest('[data-zoom]'); if (z) return openZoom(z.src);
  const lc = t.closest('[data-lesson]');
  if (lc) { const l = LESSON_INDEX[lc.dataset.lesson - 1]; return l.ready ? (location.hash = '#/lesson/' + l.id + '/explain') : toast('هذا الدرس سيُضاف قريباً'); }
  const a = t.closest('[data-act]');
  if (a) return act(a, e);
  const part = t.closest('[data-part]');
  if (part) { const v = part.closest('.viewer'); if (v && !v.hasAttribute('data-hl')) selectPart(v, part.dataset.part); }
});
function act(a) {
  const L = LESSONS[cur.id], s = cur.id ? LS(cur.id) : null, d = a.dataset;
  switch (d.act) {
    case 'soon': return toast(d.m);
    case 'qmode': { const v = a.closest('.viewer'); v.classList.toggle('quiz'); const on = v.classList.contains('quiz'); a.textContent = on ? '👁️ إظهار المسميات' : '🎯 وضع اختبار الرسم (إخفاء المسميات)'; a.classList.toggle('on', on); $('.info', v).classList.remove('show'); $('.hintbar', v).textContent = on ? 'المسميات مخفية. اضغط على جزء وحاول تذكر اسمه.' : 'اضغط على أي جزء لتظهر التسمية والشرح.'; $$('.sel', v).forEach(x => x.classList.remove('sel')); return; }
    case 'closeinfo': { const v = a.closest('.viewer'); $('.info', v).classList.remove('show'); $$('.sel', v).forEach(x => x.classList.remove('sel')); return; }
    case 'reveal': { const v = a.closest('.viewer'); return selectPart(v, d.part, true); }
    case 'mmall': return $$('#mm details').forEach(x => x.open = d.o === '1');
    case 'stnext': case 'stprev': case 'stgo': case 'streset': {
      const el = a.closest('.stepper'), n = L.steppers[el.dataset.st].steps.length; let i = +el.dataset.i;
      i = d.act === 'stnext' ? Math.min(n - 1, i + 1) : d.act === 'stprev' ? Math.max(0, i - 1) : d.act === 'stgo' ? +d.i : 0;
      el.dataset.i = i; return paintStepper(el);
    }
    case 'flip': fc.flip = !fc.flip; return $('.fc').classList.toggle('flip', fc.flip);
    case 'ffilter': fc.filter = d.f; fc.pos = 0; fc.flip = false; return renderLesson();
    case 'fnext': fc.pos = (fc.pos + 1) % Math.max(1, fc._deck.length); fc.flip = false; return renderLesson();
    case 'fprev': fc.pos = (fc.pos - 1 + fc._deck.length) % Math.max(1, fc._deck.length); fc.flip = false; return renderLesson();
    case 'fmark': { s.flash[fc._deck[fc.pos]] = d.v; save(); fc.flip = false; if (fc.filter === 'all') fc.pos = (fc.pos + 1) % fc._deck.length; return renderLesson(); }
    case 'freset': if (confirm('مسح تقدّم البطاقات؟')) { s.flash = {}; save(); fc.pos = 0; renderLesson(); } return;
    case 'qstart': Object.assign(qz, { i: 0, score: 0, sel: null, done: false, started: true }); return renderLesson();
    case 'qans': { if (qz.sel != null) return; qz.sel = +d.k; if (qz.sel === L.quiz[qz.i].a) qz.score++; return renderLesson(); }
    case 'qnext': { qz.sel = null; qz.i++; if (qz.i >= L.quiz.length) { qz.done = true; s.quiz.total = L.quiz.length; s.quiz.best = Math.max(s.quiz.best, qz.score); save(); } return renderLesson(); }
  }
}
speechSynthesis && speechSynthesis.getVoices && speechSynthesis.getVoices();
route();
})();
