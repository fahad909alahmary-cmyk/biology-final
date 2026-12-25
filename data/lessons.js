// فهرس الدروس. لإضافة درس: أضف ملف data/lessonN.js يستدعي registerLesson({...})
// ثم غيّر ready:true هنا وأضف وسم <script> في index.html.
window.LESSONS = window.LESSONS || {};
window.registerLesson = function (l) { window.LESSONS[l.id] = l; };

window.LESSON_INDEX = [
  { id: 1, en: "Connective Tissues: Blood", ar: "الأنسجة الضامة: الدم", icon: "🩸", ready: true, links: [] },
  { id: 2, en: "Lesson 2", ar: "الدرس الثاني", icon: "🧬", ready: false, links: [1] },
  { id: 3, en: "Lesson 3", ar: "الدرس الثالث", icon: "🔬", ready: false, links: [] },
  { id: 4, en: "Lesson 4", ar: "الدرس الرابع", icon: "🫀", ready: false, links: [1] },
  { id: 5, en: "Lesson 5", ar: "الدرس الخامس", icon: "🫁", ready: false, links: [] },
  { id: 6, en: "Lesson 6", ar: "الدرس السادس", icon: "🧠", ready: false, links: [] },
  { id: 7, en: "Lesson 7", ar: "الدرس السابع", icon: "🦴", ready: false, links: [] },
  { id: 8, en: "Lesson 8", ar: "الدرس الثامن", icon: "🧪", ready: false, links: [] },
  { id: 9, en: "Lesson 9", ar: "الدرس التاسع", icon: "🌱", ready: false, links: [] }
];

// ---- مساعدات مشتركة لكل الدروس ----
// مصطلح إنجليزي قابل للنطق: T('Hemoglobin','هيموجلوبن')
window.T = (en, pron) => `<b class="term" data-pron="${pron || ''}">${en}</b>`;
// وسم أهمية: red = مهم جداً/فخ اختبار ، orange = متوسط ، green = أساسي
window.B = (c, t) => ({ c, t });
// عنصر مسمّى داخل SVG: يُخفى في وضع اختبار الرسم.
// svgLbl(part, نص, x, y, [px,py خط الإشارة], anchor)
window.svgLbl = (part, text, x, y, px, py, anchor) =>
  `<g class="lbl" data-part="${part}">${px != null ? `<line class="lead" x1="${x}" y1="${y}" x2="${px}" y2="${py}"/>` : ''}<text x="${x}" y="${y}" text-anchor="${anchor || 'middle'}">${text}</text></g>`;
