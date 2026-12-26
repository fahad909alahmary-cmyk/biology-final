/* Biology Final — app.js : router + state (localStorage) + Editorial Medical UI */
(function () {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const readbar = $('#readbar');
const readbarFill = $('#readbar > i');
const KEY = 'bio_final_v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
S = S || { theme: null, lessons: {} };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const LS = id => S.lessons[id] || (S.lessons[id] = { read: {}, flash: {}, quiz: { best: 0, total: 0 }, summary: 0 });
const pad2 = n => String(n).padStart(2, '0');

/* ---------- editorial 1.6px SVG icons ---------- */
const sv = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  sun: sv('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
  moon: sv('<path d="M20.5 14a8.5 8.5 0 1 1-10.5-10.5 6.8 6.8 0 0 0 10.5 10.5z"/>'),
  vol: sv('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>'),
  eyeOff: sv('<path d="M3 3l18 18"/><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.1A10.7 10.7 0 0 1 12 5c5.5 0 9.5 4.5 10.5 7-.4 1-1.3 2.5-2.6 3.8M6.6 6.6C4.2 8.2 2.4 10.4 1.5 12c1 2.5 5 7 10.5 7 1.6 0 3.1-.4 4.4-1"/>'),
  eye: sv('<path d="M1.5 12C2.5 9.5 6.5 5 12 5s9.5 4.5 10.5 7c-1 2.5-5 7-10.5 7S2.5 14.5 1.5 12z"/><circle cx="12" cy="12" r="3"/>'),
  net: sv('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.3 6.8l7.3 1M7.2 8.2l3.8 7.6M16.8 10.2l-3.6 5.6"/>'),
  lock: sv('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  arrowL: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  arrowR: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  reset: sv('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
  check: sv('<path d="M5 13l4 4L19 7"/>'),
  x: sv('<path d="M18 6L6 18M6 6l12 12"/>')
};

/* ---------- theme ---------- */
function applyTheme() {
  const t = S.theme || 'light';
  document.documentElement.dataset.theme = t;
  const btn = $('#theme');
  btn.innerHTML = t === 'dark' ? ICON.sun : ICON.moon;
  btn.title = t === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي';
}
$('#theme').onclick = () => {
  S.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  save();
  applyTheme();
};
applyTheme();

/* ---------- helpers ---------- */
const toast = m => {
  const t = $('#toast');
  t.textContent = m;
  t.style.display = 'block';
  clearTimeout(toast.h);
  toast.h = setTimeout(() => { t.style.display = 'none'; }, 2200);
};

function say(text) {
  if (!('speechSynthesis' in window)) return toast('النطق الصوتي غير مدعوم في هذا المتصفح');
  const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, '').replace(/[()\/→]/g, ', '));
  u.lang = 'en-US';
  u.rate = 0.85;
  const voices = speechSynthesis.getVoices();
  const v = voices.find(v => /^en[-_]US/i.test(v.lang) && v.localService) || voices.find(v => /^en/i.test(v.lang));
  if (v) u.voice = v;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

function decorate(root) {
  $$('.term', root).forEach(t => {
    if (t.dataset.d) return;
    t.dataset.d = 1;
    const en = t.textContent, pr = t.dataset.pron;
    const extra = (pr && en.length >= 8 ? `<span class="pron">(${pr})</span>` : '') +
      `<button class="say" data-say="${en.replace(/"/g, '')}" aria-label="نطق ${en}" title="استماع للنطق">${ICON.vol}</button>`;
    t.insertAdjacentHTML('afterend', extra);
  });
}

const progress = id => {
  const L = LESSONS[id]; if (!L) return 0; const s = LS(id);
  const c = Object.keys(s.read).length / L.cards.length;
  const f = Object.values(s.flash).filter(v => v === 'yes').length / L.flashcards.length;
  const q = s.quiz.total ? s.quiz.best / s.quiz.total : 0;
  return Math.min(1, 0.35 * c + 0.25 * f + 0.30 * q + 0.10 * (s.summary ? 1 : 0));
};
const overall = () => LESSON_INDEX.reduce((a, l) => a + progress(l.id), 0) / LESSON_INDEX.length;

/* ---------- 2px top reading progress bar ---------- */
let rafScroll = 0;
function updateReadbar() {
  rafScroll = 0;
  if (!cur.id) { readbar.classList.remove('on'); return; }
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const ratio = max > 40 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
  readbar.classList.add('on');
  readbarFill.style.transform = `scaleX(${ratio})`;
}
addEventListener('scroll', () => {
  if (!rafScroll && cur.id) rafScroll = requestAnimationFrame(updateReadbar);
}, { passive: true });
addEventListener('resize', () => {
  if (cur.id) { updateReadbar(); moveTabInk(false); }
});

/* ---------- observers cleanup ---------- */
let activeObservers = [];
function clearObservers() {
  activeObservers.forEach(o => o.disconnect());
  activeObservers = [];
}

/* ---------- router ---------- */
let cur = { id: null, tab: 'explain' };
let mountedLessonId = null;

function route() {
  const h = location.hash.replace(/^#\/?/, '').split('/');
  clearObservers();
  if (h[0] === 'lesson' && LESSONS[h[1]]) {
    const nextId = +h[1], nextTab = h[2] || 'explain';
    const sameLesson = mountedLessonId === nextId && $('#tabbody');
    cur = { id: nextId, tab: nextTab };
    window.scrollTo(0, 0);
    renderLesson(sameLesson);
    updateReadbar();
    return;
  }
  cur = { id: null, tab: 'explain' };
  mountedLessonId = null;
  window.scrollTo(0, 0);
  readbar.classList.remove('on');
  renderDash();
}
addEventListener('hashchange', route);
$('#back').onclick = () => { location.hash = '#/'; };

/* ---------- dashboard (Editorial Index) ---------- */
function mapSVG() {
  const pts = LESSON_INDEX.map((l, i) => {
    const a = i / 9 * 2 * Math.PI - Math.PI / 2;
    return [200 + 148 * Math.cos(a), 52 + 38 * Math.sin(a), l];
  });
  const P = id => pts[id - 1];
  let lines = '';
  LESSON_INDEX.forEach(l => l.links.forEach(t => {
    const a = P(l.id), b = P(t);
    lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--line-strong)" stroke-width="1.25" stroke-dasharray="3 3"/>`;
  }));
  return `<svg class="mapdots" viewBox="0 0 400 104" direction="ltr">${lines}${pts.map(([x, y, l]) =>
    `<circle cx="${x}" cy="${y}" r="11.5" fill="${l.ready ? 'var(--accent)' : 'var(--surface2)'}" stroke="${l.ready ? 'var(--accent)' : 'var(--line-strong)'}" stroke-width="1.2"/>
     <text x="${x}" y="${y + 3.5}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${l.ready ? '#FFFFFF' : 'var(--muted)'}">${pad2(l.id)}</text>`
  ).join('')}</svg>`;
}

function renderDash() {
  $('#back').style.display = 'none';
  $('#ttl').innerHTML = '<span class="brand-dot"></span><span>Biology Final</span><small class="en">Study Atlas</small>';
  const o = Math.round(overall() * 100);
  const ready = LESSON_INDEX.filter(l => l.ready);
  app.innerHTML = `
  <section class="masthead">
    <div class="masthead-copy">
      <div class="eyebrow">BIO 1 · FINAL STUDY ATLAS</div>
      <h2>منهج الأحياء — المراجعة النهائية</h2>
      <p>فهرس منظم من 9 دروس تفاعلية للمذاكرة المركّزة على الآيباد، يُحفظ تقدّمك تلقائياً على جهازك.</p>
    </div>
    <div class="masthead-aside">
      <div class="progress-summary">
        <div class="progress-row"><span>الإنجاز الكلي (${ready.length} / 9 دروس)</span><b class="num">${o}%</b></div>
        <div class="hairline-bar"><i style="width:${o}%"></i></div>
      </div>
      <button class="btn primary" data-lesson="1">متابعة الدرس 01 ${ICON.arrowL}</button>
    </div>
  </section>

  <div class="sec-head"><h3>فهرس الدروس</h3><span>01 — 09</span></div>
  <div class="index-grid">${LESSON_INDEX.map(l => {
    const p = Math.round(progress(l.id) * 100);
    const st = l.ready ? (p ? `${p}%` : 'متاح') : 'قريباً';
    return `<button class="lcard ${l.ready ? 'ready' : 'soon'}" data-lesson="${l.id}">
      <div class="lcard-top">
        <span class="lcard-num">${pad2(l.id)}</span>
        <span class="lcard-status num">${st}</span>
      </div>
      <div class="lcard-body">
        <h4>${l.ar}</h4>
        <div class="sub">${l.en}</div>
      </div>
      <div class="lcard-foot">
        <div class="hairline-bar"><i style="width:${p}%"></i></div>
      </div>
    </button>`;
  }).join('')}</div>

  <div class="sec-head"><h3>أدوات المراجعة الشاملة</h3><span>FINAL TOOLS</span></div>
  <div class="special">
    <button class="lcard" data-act="soon" data-m="خريطة الترابط ستُفعّل مع اكتمال الدروس">
      <div class="special-head">
        <h4>${ICON.net} خريطة ترابط الدروس</h4>
        <span class="lcard-status">قريباً</span>
      </div>
      <div class="hint" style="font-size:0.84rem">ربط مفاهيم الدروس التسعة ومساراتها في مخطط واحد</div>
      ${mapSVG()}
    </button>
    <button class="lcard" data-act="soon" data-m="الاختبار الشامل يُفتح بعد إضافة كل الدروس (${ready.length}/9)">
      <div class="special-head">
        <h4>${ICON.lock} اختبار الفاينل الشامل</h4>
        <span class="lcard-status num">${ready.length} / 9</span>
      </div>
      <div class="hint" style="font-size:0.84rem">يُفتح تلقائياً بعد اكتمال الدروس التسعة لمحاكاة اختبار الفاينل</div>
      <div class="lcard-foot" style="padding-top:20px">
        <div class="hairline-bar"><i style="width:${ready.length / 9 * 100}%"></i></div>
      </div>
    </button>
  </div>`;
}

/* ---------- lesson + physical sliding tab indicator ---------- */
const TABS = [
  ['explain', 'الشرح البصري'],
  ['maps', 'الخريطة والمخططات'],
  ['flash', 'بطاقات المراجعة'],
  ['quiz', 'اختبار الدرس'],
  ['sum', 'زبدة الدرس']
];

function moveTabInk(animate = true) {
  const tabs = $('.tabs');
  const ink = $('.tab-ink');
  const active = $('.tab.on');
  if (!tabs || !ink || !active) return;
  const tr = tabs.getBoundingClientRect();
  const ar = active.getBoundingClientRect();
  const left = (ar.left - tr.left) + tabs.scrollLeft;
  if (!animate) ink.style.transition = 'none';
  ink.style.width = ar.width + 'px';
  ink.style.transform = `translateX(${left}px)`;
  if (!animate) { ink.offsetWidth; ink.style.transition = ''; }
}

function renderLesson(keepShell) {
  const L = LESSONS[cur.id];
  $('#back').style.display = '';
  $('#back').innerHTML = `${ICON.arrowR} الفهرس`;
  $('#ttl').innerHTML = `<span class="num" style="color:var(--accent-ink)">${pad2(L.id)}</span><span>${L.ar}</span><small class="en">${L.en}</small>`;

  if (!keepShell) {
    app.innerHTML = `<div class="tabs-wrap"><nav class="tabs" aria-label="أقسام الدرس">${
      TABS.map(([k, n]) => `<a class="tab ${k === cur.tab ? 'on' : ''}" data-tab="${k}" href="#/lesson/${L.id}/${k}">${n}</a>`).join('')
    }<span class="tab-ink" aria-hidden="true"></span></nav></div><div id="tabbody"></div>`;
    mountedLessonId = L.id;
    requestAnimationFrame(() => moveTabInk(false));
  } else {
    $$('.tab').forEach(a => a.classList.toggle('on', a.dataset.tab === cur.tab));
    requestAnimationFrame(() => moveTabInk(true));
  }

  const body = $('#tabbody');
  ({ explain: tabExplain, maps: tabMaps, flash: tabFlash, quiz: tabQuiz, sum: tabSum }[cur.tab] || tabExplain)(L, body);
  decorate(body);
  if (cur.tab === 'explain') observeRead(L);
  initTocSpy(body);
  requestAnimationFrame(updateReadbar);
}

/* ---------- Sticky TOC builder + scroll spy ---------- */
function tocHTML(items, statText) {
  const list = items.map((it, i) =>
    `<li><button class="toc-item ${it.read ? 'read' : ''} ${i === 0 ? 'active' : ''}" data-act="toc" data-target="${it.id}">
      <span class="toc-num">${pad2(i + 1)}</span>
      <span class="toc-txt">${it.label}</span>
      <span class="toc-dot" aria-hidden="true"></span>
    </button></li>`
  ).join('');
  return {
    desktop: `<aside class="toc" aria-label="فهرس القسم">
      <div class="toc-head"><span class="toc-title">محتويات الدرس</span><span class="toc-stat" id="tocstat">${statText || ''}</span></div>
      <ol class="toc-list">${list}</ol>
    </aside>`,
    mobile: `<details class="toc-mobile"><summary><span>فهرس المحتويات</span><span class="toc-stat">${statText || items.length}</span></summary><ol class="toc-list">${list}</ol></details>`
  };
}

let tocSpyHandler = null;
function initTocSpy(root) {
  if (tocSpyHandler) { removeEventListener('scroll', tocSpyHandler); tocSpyHandler = null; }
  const tocBtns = $$('.toc-item', root);
  if (!tocBtns.length) return;
  const targets = tocBtns.map(b => b.dataset.target).filter((v, i, a) => a.indexOf(v) === i)
    .map(id => document.getElementById(id)).filter(Boolean);
  if (!targets.length) return;
  const update = () => {
    let current = targets[0].id;
    for (const el of targets) {
      if (el.getBoundingClientRect().top <= 168) current = el.id;
      else break;
    }
    $$('.toc-item', root).forEach(b => b.classList.toggle('active', b.dataset.target === current));
  };
  let raf = 0;
  tocSpyHandler = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
  addEventListener('scroll', tocSpyHandler, { passive: true });
  update();
}

/* ----- shared components ----- */
function viewerHTML(L, id) {
  const s = L.svgs[id];
  return `<div class="viewer" data-sv="${id}">
    <div class="bt">
      <div class="bt-meta"><span class="bt-tag">INTERACTIVE ATLAS PLATE</span><b>${s.title}</b></div>
      <button class="btn" data-act="qmode">${ICON.eyeOff} وضع اختبار الرسم (إخفاء المسميات)</button>
    </div>
    ${s.markup}
    <div class="hintbar"><span>اضغط على أي جزء في الرسمة لعرض المصطلح الإنجليزي والشرح.</span></div>
    <div class="info"></div>
  </div>`;
}

function stepperHTML(L, id) {
  const s = L.steppers[id];
  return `<div class="stepper" data-st="${id}" data-i="0">
    <h4>${s.title} — خطوة بخطوة</h4>
    <div class="steps">${s.steps.map((x, i) => `${i ? '<span class="arr" aria-hidden="true">←</span>' : ''}<button class="stp" data-act="stgo" data-i="${i}">${pad2(i + 1)}. ${x.t}</button>`).join('')}</div>
    <div class="sdesc"></div>
    <div class="fcbtns">
      <button class="btn" data-act="stprev">${ICON.arrowR} السابق</button>
      <button class="btn primary" data-act="stnext">التالي ${ICON.arrowL}</button>
      <button class="btn" data-act="streset" aria-label="إعادة">${ICON.reset}</button>
    </div>
  </div>`;
}

function paintStepper(el) {
  const L = LESSONS[cur.id], s = L.steppers[el.dataset.st], i = +el.dataset.i;
  $$('.stp', el).forEach((b, k) => { b.classList.toggle('done', k < i); b.classList.toggle('cur', k === i); });
  $('.sdesc', el).innerHTML = `<b class="en" style="direction:ltr;display:block">${s.steps[i].t}</b>${s.steps[i].d}`;
}

const tableHTML = t => `<div class="tcap">${t.title}</div><div class="tw"><table><thead><tr>${t.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${t.note ? `<div class="tnote">${t.note}</div>` : ''}`;

function afterRender(root) { $$('.stepper', root).forEach(paintStepper); }

/* ----- Tab 1: Explain ----- */
function tabExplain(L, body) {
  const done = LS(L.id).read;
  const readCount = Object.keys(done).length;
  const toc = tocHTML(
    L.cards.map(c => ({ id: c.id, label: c.title, read: !!done[c.id] })),
    `${readCount} / ${L.cards.length}`
  );
  const cardsHTML = L.cards.map((c, idx) => {
    const hasMedia = (c.imgs && c.imgs.length);
    const media = hasMedia ? `<div class="media">${c.imgs.map(i => `<figure><img loading="lazy" src="${i.src}" alt="${i.cap}" data-zoom><figcaption>${i.cap}</figcaption></figure>`).join('')}</div>` : '';
    return `<article class="card" id="${c.id}" data-card="${c.id}">
      <div class="card-head">
        <span class="card-idx">${pad2(idx + 1)}</span>
        <h3>${c.title}</h3>
        ${c.badges.map(b => `<span class="badge ${b.c}">${b.t}</span>`).join('')}
        <span class="read">${done[c.id] ? '✓ مقروءة' : ''}</span>
      </div>
      <div class="cols">
        <div class="prose">${c.body}${c.analogy ? `<div class="analogy"><span class="note-lbl">تشبيه بصري:</span> ${c.analogy}</div>` : ''}${c.trap ? `<div class="trap"><span class="note-lbl">انتبه (فخ اختبار):</span> ${c.trap}</div>` : ''}</div>
        ${media}
      </div>
      ${c.svgId ? viewerHTML(L, c.svgId) : ''}${c.stepId ? stepperHTML(L, c.stepId) : ''}
    </article>`;
  }).join('');

  body.innerHTML = `${toc.mobile}<div class="lesson-grid">
    <div class="lesson-main">
      <div class="legend">
        <span class="legend-item"><i class="legend-dot red"></i> مهم جداً / فخ اختبار</span>
        <span class="legend-item"><i class="legend-dot orange"></i> متوسط</span>
        <span class="legend-item"><i class="legend-dot green"></i> أساسي</span>
        <span style="margin-inline-start:auto">اضغط على أي مصطلح إنجليزي أو أيقونة الصوت للاستماع</span>
      </div>
      ${cardsHTML}
    </div>
    ${toc.desktop}
  </div>`;
  afterRender(body);
}

function observeRead(L) {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      const id = e.target.dataset.card, s = LS(L.id);
      if (!s.read[id]) {
        s.read[id] = 1;
        save();
        const r = $('.read', e.target);
        if (r) r.textContent = '✓ مقروءة';
        $$(`.toc-item[data-target="${id}"]`).forEach(b => b.classList.add('read'));
        const st = $('#tocstat');
        if (st) st.textContent = `${Object.keys(s.read).length} / ${L.cards.length}`;
      }
      io.unobserve(e.target);
    }
  }), { threshold: 0.35 });
  $$('[data-card]').forEach(c => io.observe(c));
  activeObservers.push(io);
}

/* ----- Tab 2: Mindmap & Diagrams ----- */
function mindHTML(n, root) {
  if (!n.c) return `<span class="leaf">${n.t}</span>`;
  return `<details ${root ? 'open' : ''}><summary>${n.t}</summary>${n.c.map(x => mindHTML(x)).join('')}</details>`;
}

function tabMaps(L, body) {
  const figs = [];
  L.cards.forEach(c => (c.imgs || []).forEach(i => {
    if (!/slide\d+\.jpg$/.test(i.src) && !figs.some(f => f.src === i.src)) figs.push(i);
  }));
  const sections = [
    { id: 'sec-mm', label: 'الخريطة الذهنية' },
    { id: 'sec-svgs', label: 'الرسومات التفاعلية' },
    { id: 'sec-steps', label: 'مخططات الخطوات' },
    { id: 'sec-tables', label: 'جداول المقارنة' },
    { id: 'sec-figs', label: 'الصور المستخرجة' },
    { id: 'sec-slides', label: `شرائح المحاضرة (${L.slideCount})` }
  ];
  const toc = tocHTML(sections, `${sections.length} أقسام`);
  body.innerHTML = `${toc.mobile}<div class="lesson-grid">
    <div class="lesson-main">
      <h2 class="sec" id="sec-mm">الخريطة الذهنية التفاعلية</h2>
      <div class="fc-bar">
        <button class="btn" data-act="mmall" data-o="1">توسيع الكل</button>
        <button class="btn" data-act="mmall" data-o="0">طي الكل</button>
      </div>
      <div class="mm" id="mm">${mindHTML(L.mindmap, true)}</div>

      <h2 class="sec" id="sec-svgs">الرسومات التفاعلية (الأطلس)</h2>
      ${Object.keys(L.svgs).map(id => viewerHTML(L, id)).join('')}

      <h2 class="sec" id="sec-steps">مخططات الخطوات المتسلسلة</h2>
      ${Object.keys(L.steppers).map(id => stepperHTML(L, id)).join('')}

      <h2 class="sec" id="sec-tables">جداول المقارنة</h2>
      ${L.tables.map(tableHTML).join('')}

      <h2 class="sec" id="sec-figs">الصور والرسومات المستخرجة من المحاضرة</h2>
      <div class="gal">${figs.map(f => `<figure><img loading="lazy" src="${f.src}" alt="${f.cap}" data-zoom><figcaption class="hint" style="font-size:0.74rem;margin-top:6px;text-align:center">${f.cap}</figcaption></figure>`).join('')}</div>

      <h2 class="sec" id="sec-slides">شرائح المحاضرة الأصلية (${L.slideCount})</h2>
      <div class="gal">${Array.from({ length: L.slideCount }, (_, i) => `<img loading="lazy" src="${L.slidePath}${pad2(i + 1)}.jpg" alt="slide ${i + 1}" data-zoom>`).join('')}</div>
    </div>
    ${toc.desktop}
  </div>`;
  afterRender(body);
}

/* ----- Tab 3: Flashcards ----- */
const fc = { filter: 'all', pos: 0, flip: false };
function tabFlash(L, body) {
  const st = LS(L.id).flash, all = L.flashcards.map((_, i) => i);
  const deck = all.filter(i => fc.filter === 'all' ? true : fc.filter === 'no' ? st[i] === 'no' : !st[i]);
  const cnt = v => all.filter(i => st[i] === v).length;
  if (fc.pos >= deck.length) fc.pos = Math.max(0, deck.length - 1);
  const idx = deck[fc.pos], c = L.flashcards[idx];
  const fb = (k, t) => `<button class="btn ${fc.filter === k ? 'on' : ''}" data-act="ffilter" data-f="${k}">${t}</button>`;
  const statusLabel = st[idx] === 'yes' ? '<span style="color:var(--green)">✓ عرفتها</span>' : st[idx] === 'no' ? '<span style="color:var(--red)">✕ للمراجعة</span>' : '';
  body.innerHTML = `<div class="fc-wrap">
    <div class="fc-bar">
      ${fb('all', `الكل (${all.length})`)}
      ${fb('no', `لم أعرفها فقط (${cnt('no')})`)}
      ${fb('new', `لم أراجعها (${all.length - cnt('yes') - cnt('no')})`)}
      <span class="hint num">عرفتها: ${cnt('yes')} / ${all.length}</span>
    </div>
    ${c ? `
      <div class="fc-meta">بطاقة ${pad2(fc.pos + 1)} من ${pad2(deck.length)}</div>
      <div class="fc-stage" data-act="flip">
        <div class="fc ${fc.flip ? 'flip' : ''}">
          <div class="in">
            <div class="f">
              <div class="card-rule"><span>TERM · ${pad2(idx + 1)}</span><span class="st">${statusLabel}</span></div>
              <div class="en">${c.en}</div>
              <div class="pron" style="font-size:0.94rem">النطق: ${c.pron}</div>
              <button class="say big" data-say="${c.en.replace(/"/g, '')}" aria-label="استماع للنطق">${ICON.vol}</button>
              <span class="tap-cue">اضغط لقلب البطاقة</span>
            </div>
            <div class="b">
              <div class="card-rule"><span>DEFINITION · ${pad2(idx + 1)}</span><span class="st">${statusLabel}</span></div>
              <div class="ar2">${c.ar}</div>
              <p>${c.fn}</p>
              <span class="tap-cue">اضغط للعودة للمصطلح</span>
            </div>
          </div>
        </div>
      </div>
      <div class="fcbtns">
        <button class="btn" data-act="fprev">${ICON.arrowR} السابقة</button>
        <button class="btn bad" data-act="fmark" data-v="no">${ICON.x} لم أعرفها</button>
        <button class="btn ok" data-act="fmark" data-v="yes">${ICON.check} عرفتها</button>
        <button class="btn" data-act="fnext">التالية ${ICON.arrowL}</button>
      </div>` : `<div class="q" style="text-align:center"><p style="margin:0;color:var(--muted)">لا توجد بطاقات في هذا الفلتر حالياً.</p></div>`}
    <div class="fcbtns" style="margin-top:16px"><button class="btn" data-act="freset">${ICON.reset} إعادة ضبط التقدم</button></div>
  </div>`;
  fc._deck = deck;
}

/* ----- Tab 4: Quiz ----- */
const qz = { i: 0, score: 0, sel: null, done: false, started: false };
function qSvg(L, q) {
  const s = L.svgs[q.svg.id];
  return `<div class="qsvg"><div class="viewer quiz" data-sv="${q.svg.id}" data-hl="${q.svg.part}">${s.markup}</div></div>`;
}

function tabQuiz(L, body) {
  const s = LS(L.id), Q = L.quiz;
  if (!qz.started) {
    body.innerHTML = `<div class="quiz-wrap"><div class="q" style="text-align:center;padding:40px 28px">
      <div class="eyebrow">LESSON 01 ASSESSMENT</div>
      <h3 style="margin-bottom:8px">اختبار الدرس (${Q.length} سؤال)</h3>
      <p style="color:var(--muted);max-width:48ch;margin:0 auto 20px">أسئلة اختيارات مركّزة + أسئلة رسومات بدون مسميات، مع تصحيح فوري وشرح سبب صحة الإجابة وخطأ بقية الخيارات.</p>
      ${s.quiz.total ? `<p class="num" style="margin-bottom:20px">أفضل نتيجة مسجّلة: <b>${s.quiz.best} / ${s.quiz.total}</b></p>` : ''}
      <button class="btn primary" data-act="qstart">ابدأ الاختبار ${ICON.arrowL}</button>
    </div></div>`;
    return;
  }
  if (qz.done) {
    const pct = Math.round((qz.score / Q.length) * 100);
    body.innerHTML = `<div class="quiz-wrap"><div class="q" style="text-align:center;padding:40px 28px">
      <div class="eyebrow">ASSESSMENT COMPLETE</div>
      <div class="score">${qz.score} / ${Q.length}</div>
      <p style="color:var(--muted);margin:0 0 24px">${pct >= 80 ? `ممتاز (${pct}%) — استيعاب متين لمفاهيم الدرس.` : pct >= 60 ? `جيد (${pct}%) — راجع الأسئلة التي أخطأت فيها.` : `النتيجة ${pct}% — راجع الشرح البصري وزبدة الدرس ثم أعد المحاولة.`}</p>
      <div class="fcbtns"><button class="btn primary" data-act="qstart">${ICON.reset} إعادة الاختبار</button></div>
    </div></div>`;
    return;
  }
  const q = Q[qz.i], ans = qz.sel != null;
  body.innerHTML = `<div class="quiz-wrap">
    <div class="q-head">
      <span class="q-count">سؤال ${pad2(qz.i + 1)} من ${pad2(Q.length)}</span>
      <span class="q-count">النتيجة: <b>${qz.score}</b></span>
    </div>
    <div class="hairline-bar"><i style="width:${(qz.i / Q.length) * 100}%"></i></div>
    <div class="q">
      <h3>${q.q}</h3>
      ${q.svg ? qSvg(L, q) : ''}
      ${q.o.map((o, k) => {
        let cls = '';
        if (ans) cls = k === q.a ? 'right' : k === qz.sel ? 'wrong' : '';
        return `<button class="opt ${cls}" data-act="qans" data-k="${k}" ${ans ? 'disabled' : ''}>
          <span class="lt">${'أبجد'[k]}</span>
          <span class="tx">
            <span class="t">${o[0]}</span>
            ${ans ? `<span class="why">${k === q.a ? (/^صح/.test(o[1]) ? '✓ ' : '✓ صح: ') : '✕ خطأ: '}${o[1]}</span>` : ''}
          </span>
        </button>`;
      }).join('')}
      ${ans ? `<div class="fcbtns" style="margin-top:20px"><button class="btn primary" data-act="qnext">${qz.i + 1 < Q.length ? `السؤال التالي ${ICON.arrowL}` : 'عرض النتيجة'}</button></div>` : ''}
    </div>
  </div>`;
  $$('.viewer[data-hl]', body).forEach(v => $$(`.part[data-part="${v.dataset.hl}"]`, v).forEach(e => e.classList.add('hl')));
}

/* ----- Tab 5: Summary ----- */
function tabSum(L, body) {
  const s = L.summary;
  LS(L.id).summary = 1;
  save();
  const sections = [
    { id: 'sum-core', label: 'زبدة الدرس لليلة الاختبار' },
    { id: 'sum-traps', label: 'فخاخ الاختبار' },
    { id: 'sum-nums', label: 'أرقام للحفظ' },
    { id: 'sum-tables', label: 'جداول المقارنة السريعة' }
  ];
  const toc = tocHTML(sections, 'ملخص');
  body.innerHTML = `${toc.mobile}<div class="lesson-grid">
    <div class="lesson-main">
      <div class="card sum" id="sum-core">
        <div class="card-head"><span class="card-idx">01</span><h3>زبدة الدرس لليلة الاختبار</h3><span class="badge red">مراجعة مكثفة</span></div>
        <div class="prose"><ul>${s.bullets.map(b => `<li>${b}</li>`).join('')}</ul></div>
      </div>
      <div class="card" id="sum-traps">
        <div class="card-head"><span class="card-idx">02</span><h3>فخاخ الاختبار المتكررة</h3><span class="badge red">انتبه</span></div>
        <div class="prose"><ul>${s.traps.map(b => `<li>${b}</li>`).join('')}</ul></div>
      </div>
      <div class="card" id="sum-nums">
        <div class="card-head"><span class="card-idx">03</span><h3>أرقام لازم تحفظها</h3><span class="badge orange">ثوابت</span></div>
        <div class="nums">${s.numbers.map(n => `<div><b>${n[0]}</b>${n[1]}</div>`).join('')}</div>
      </div>
      <div id="sum-tables" style="scroll-margin-top:124px">${L.tables.map(tableHTML).join('')}</div>
    </div>
    ${toc.desktop}
  </div>`;
}

/* ---------- viewer interactions ---------- */
function selectPart(v, part, reveal) {
  const L = LESSONS[cur.id], p = L.svgs[v.dataset.sv].parts[part];
  if (!p) return;
  $$('.sel', v).forEach(e => e.classList.remove('sel'));
  $$(`.part[data-part="${part}"]`, v).forEach(e => e.classList.add('sel'));
  const info = $('.info', v);
  if (!info) return;
  const x = `<button class="x" data-act="closeinfo" aria-label="إغلاق">✕</button>`;
  info.classList.add('show');
  if (v.classList.contains('quiz') && !reveal) {
    info.innerHTML = x + `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding-inline-end:36px"><span><b>وضع اختبار الرسم:</b> حاول تذكر اسم هذا الجزء ووظيفته</span><button class="btn primary" data-act="reveal" data-part="${part}" style="min-height:34px;padding:0 14px;font-size:0.82rem">اكشف الإجابة</button></div>`;
    return;
  }
  info.innerHTML = x + `<div class="en">${p.en} <button class="say" data-say="${p.en.replace(/"/g, '').replace(/\(.*?\)/g, '')}" aria-label="نطق">${ICON.vol}</button></div><div class="ar-title">${p.ar}</div><div class="fn-desc">${p.fn}</div>`;
}

/* ---------- zoom ---------- */
let zw = 96;
const zimg = $('#zimg');
function openZoom(src) {
  zimg.src = src;
  zw = 96;
  zimg.style.width = zw + '%';
  $('#zoom').classList.add('on');
}
$('#zin').onclick = () => { zw = Math.min(400, zw + 40); zimg.style.width = zw + '%'; };
$('#zout').onclick = () => { zw = Math.max(50, zw - 40); zimg.style.width = zw + '%'; };
$('#zfit').onclick = () => { zw = 96; zimg.style.width = '96%'; };
$('#zclose').onclick = () => $('#zoom').classList.remove('on');
zimg.ondblclick = () => { zw = zw > 100 ? 96 : 220; zimg.style.width = zw + '%'; };
addEventListener('keydown', e => { if (e.key === 'Escape') $('#zoom').classList.remove('on'); });

/* ---------- delegated events ---------- */
app.addEventListener('click', e => {
  const t = e.target;
  const sayEl = t.closest('[data-say]'); if (sayEl) { e.stopPropagation(); return say(sayEl.dataset.say); }
  const term = t.closest('.term'); if (term) return say(term.textContent);
  const z = t.closest('[data-zoom]'); if (z) return openZoom(z.src);
  const lc = t.closest('[data-lesson]');
  if (lc) {
    const l = LESSON_INDEX[lc.dataset.lesson - 1];
    return l.ready ? (location.hash = '#/lesson/' + l.id + '/explain') : toast('هذا الدرس سيُضاف قريباً');
  }
  const a = t.closest('[data-act]');
  if (a) return act(a, e);
  const part = t.closest('[data-part]');
  if (part) {
    const v = part.closest('.viewer');
    if (v && !v.hasAttribute('data-hl')) selectPart(v, part.dataset.part);
  }
});

function act(a) {
  const L = LESSONS[cur.id], s = cur.id ? LS(cur.id) : null, d = a.dataset;
  switch (d.act) {
    case 'soon': return toast(d.m);
    case 'toc': {
      const target = document.getElementById(d.target);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const mob = a.closest('.toc-mobile');
      if (mob) mob.open = false;
      return;
    }
    case 'qmode': {
      const v = a.closest('.viewer');
      v.classList.toggle('quiz');
      const on = v.classList.contains('quiz');
      a.innerHTML = on ? `${ICON.eye} إظهار المسميات` : `${ICON.eyeOff} وضع اختبار الرسم (إخفاء المسميات)`;
      a.classList.toggle('on', on);
      $('.info', v).classList.remove('show');
      $('.hintbar span', v).textContent = on ? 'المسميات مخفية — اضغط على أي جزء لاختبار ذاكرتك ثم اكشف الإجابة.' : 'اضغط على أي جزء في الرسمة لعرض المصطلح الإنجليزي والشرح.';
      $$('.sel', v).forEach(x => x.classList.remove('sel'));
      return;
    }
    case 'closeinfo': {
      const v = a.closest('.viewer');
      $('.info', v).classList.remove('show');
      $$('.sel', v).forEach(x => x.classList.remove('sel'));
      return;
    }
    case 'reveal': {
      const v = a.closest('.viewer');
      return selectPart(v, d.part, true);
    }
    case 'mmall': return $$('#mm details').forEach(x => { x.open = d.o === '1'; });
    case 'stnext': case 'stprev': case 'stgo': case 'streset': {
      const el = a.closest('.stepper'), n = L.steppers[el.dataset.st].steps.length;
      let i = +el.dataset.i;
      i = d.act === 'stnext' ? Math.min(n - 1, i + 1) : d.act === 'stprev' ? Math.max(0, i - 1) : d.act === 'stgo' ? +d.i : 0;
      el.dataset.i = i;
      return paintStepper(el);
    }
    case 'flip': {
      fc.flip = !fc.flip;
      const card = $('.fc');
      if (card) card.classList.toggle('flip', fc.flip);
      return;
    }
    case 'ffilter': fc.filter = d.f; fc.pos = 0; fc.flip = false; return renderLesson(true);
    case 'fnext': fc.pos = (fc.pos + 1) % Math.max(1, fc._deck.length); fc.flip = false; return renderLesson(true);
    case 'fprev': fc.pos = (fc.pos - 1 + fc._deck.length) % Math.max(1, fc._deck.length); fc.flip = false; return renderLesson(true);
    case 'fmark': {
      s.flash[fc._deck[fc.pos]] = d.v;
      save();
      fc.flip = false;
      if (fc.filter === 'all') fc.pos = (fc.pos + 1) % fc._deck.length;
      return renderLesson(true);
    }
    case 'freset':
      if (confirm('مسح تقدّم البطاقات؟')) { s.flash = {}; save(); fc.pos = 0; renderLesson(true); }
      return;
    case 'qstart':
      Object.assign(qz, { i: 0, score: 0, sel: null, done: false, started: true });
      return renderLesson(true);
    case 'qans': {
      if (qz.sel != null) return;
      qz.sel = +d.k;
      if (qz.sel === L.quiz[qz.i].a) qz.score++;
      return renderLesson(true);
    }
    case 'qnext': {
      qz.sel = null;
      qz.i++;
      if (qz.i >= L.quiz.length) {
        qz.done = true;
        s.quiz.total = L.quiz.length;
        s.quiz.best = Math.max(s.quiz.best, qz.score);
        save();
      }
      return renderLesson(true);
    }
  }
}

if ('speechSynthesis' in window && speechSynthesis.getVoices) speechSynthesis.getVoices();
route();
})();
