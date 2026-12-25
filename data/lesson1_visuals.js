// الدرس 1 — الجزء 2: الرسومات التفاعلية SVG + المخططات + الجداول + الخريطة الذهنية
(function () {
const L = window.__L1;
const P = (en, ar, fn) => ({ en, ar, fn });

// ---------- SVG 1: أنبوب الطرد المركزي ----------
const tube = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Centrifuged blood tube">
<defs><clipPath id="tclip"><path d="M300 50 V380 a60 60 0 0 0 120 0 V50 Z"/></clipPath>
<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<g clip-path="url(#tclip)">
 <rect class="part" data-part="plasma" x="300" y="50" width="120" height="205" fill="#f6dc8e"/>
 <rect class="part" data-part="buffy" x="300" y="255" width="120" height="14" fill="#ece8df"/>
 <rect class="part" data-part="rbcs" x="300" y="269" width="120" height="200" fill="#b3122a"/>
</g>
<path d="M300 50 V380 a60 60 0 0 0 120 0 V50" fill="none" stroke="var(--svg-line)" stroke-width="4"/>
<rect x="290" y="42" width="140" height="12" rx="5" fill="var(--svg-line)"/>
<path class="part" data-part="centrifuge" d="M215 150 a55 55 0 1 1 -8 70" fill="none" stroke="var(--accent)" stroke-width="6" marker-end="url(#ah)" style="color:var(--accent)"/>
${svgLbl('centrifuge','Centrifuge',190,300,null,null,'middle')}
${svgLbl('plasma','Plasma (55%)',470,150,420,150,'start')}
${svgLbl('buffy','Buffy coat: WBCs &amp; Platelets',470,262,420,262,'start')}
${svgLbl('rbcs','Red Blood Cells (45%)',470,350,420,350,'start')}
</svg>`;

// ---------- SVG 2: كرية الدم الحمراء ----------
const hbPts = [[508,235],[525,212],[525,258],[598,235],[612,212],[612,258]];
const rbc = `<svg viewBox="0 0 800 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RBC structure">
<defs><radialGradient id="rg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e86a6a"/><stop offset=".35" stop-color="#e04848"/><stop offset="1" stop-color="#a50f1f"/></radialGradient></defs>
<g class="part" data-part="biconcave"><circle cx="190" cy="215" r="105" fill="url(#rg)" stroke="#7a0c18" stroke-width="3"/><circle cx="190" cy="215" r="42" fill="#f08a8a" opacity=".75"/></g>
<line class="part" data-part="size" x1="85" y1="350" x2="295" y2="350" stroke="var(--accent)" stroke-width="4" marker-start="url(#ah2)" marker-end="url(#ah2)"/>
<defs><marker id="ah2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>
${svgLbl('size','6–8 µm',190,385)}
${svgLbl('biconcave','Biconcave disc (top view)',190,60,190,112)}
<g transform="translate(-40,0)">
 <path class="part" data-part="biconcave" d="M500 230 C500 165 540 150 575 165 C590 172 610 172 625 165 C660 150 700 165 700 230 C700 295 660 310 625 295 C610 288 590 288 575 295 C540 310 500 295 500 230 Z" fill="url(#rg)" stroke="#7a0c18" stroke-width="3"/>
 <ellipse class="part" data-part="nonucleus" cx="600" cy="230" rx="30" ry="14" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>
 ${hbPts.map(([x,y]) => `<circle class="part" data-part="hb" cx="${x}" cy="${y}" r="10" fill="#5e0714" stroke="#fff" stroke-width="1.5"/><circle class="part" data-part="o2" cx="${x+13}" cy="${y-9}" r="5" fill="#4aa3ff"/><circle class="part" data-part="o2" cx="${x+13}" cy="${y+3}" r="5" fill="#4aa3ff"/>`).join('')}
</g>
${svgLbl('biconcave','Biconcave disc (cross-section)',560,90,560,150)}
${svgLbl('nonucleus','No nucleus',480,390,560,243)}
${svgLbl('hb','Hemoglobin (Hb)',700,400,574,266,'middle')}
${svgLbl('o2','Oxygen (O₂)',700,130,598,190,'middle')}
</svg>`;

// ---------- SVG 3: شجرة Hematopoiesis ----------
const nodes = [
 ['stem',450,40,['Hematopoietic stem cell','(Hemocytoblast)'],'#7b3fa0',1,'r'],
 ['myeloid',250,150,['Common myeloid','progenitor'],'#9b59b6'],
 ['lymphoid',740,150,['Common lymphoid','progenitor'],'#9b59b6'],
 ['mega',60,270,['Megakaryocyte'],'#7d3c98',1,'big'],
 ['ery',215,270,['Erythrocyte','(RBC)'],'#e53935',0],
 ['mast',310,270,['Mast cell'],'#4a235a'],
 ['myeloblast',425,270,['Myeloblast'],'#a569bd'],
 ['plt',60,400,['Thrombocytes','(Platelets)'],'#c39bd3',0],
 ['baso',250,400,['Basophil'],'#5b2c83'],
 ['neut',350,400,['Neutrophil'],'#d2b4de'],
 ['eos',450,400,['Eosinophil'],'#e74c3c'],
 ['mono',550,400,['Monocyte'],'#b39ddb'],
 ['macro',550,500,['Macrophage','(in tissue)'],'#cdb4db','big'],
 ['small',700,270,['Small lymphocyte'],'#8e44ad'],
 ['nk',840,270,['Natural killer','(NK) cell'],'#a569bd'],
 ['bly',650,350,['B lymphocyte'],'#8e44ad'],
 ['tly',770,350,['T lymphocyte'],'#8e44ad'],
 ['plasmac',650,440,['Plasma cell'],'#6c3483','big']
];
const edges = [['stem','myeloid'],['stem','lymphoid'],['myeloid','mega'],['myeloid','ery'],['myeloid','mast'],['myeloid','myeloblast'],['mega','plt'],
 ['myeloblast','baso'],['myeloblast','neut'],['myeloblast','eos'],['myeloblast','mono'],['mono','macro'],['lymphoid','small'],['lymphoid','nk'],['small','bly'],['small','tly'],['bly','plasmac']];
const nm = Object.fromEntries(nodes.map(n => [n[0], n]));
const tree = `<svg viewBox="0 0 900 570" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hematopoiesis tree">
<defs><marker id="ah3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--svg-line)"/></marker></defs>
${edges.map(([a,b]) => `<line x1="${nm[a][1]}" y1="${nm[a][2]+22}" x2="${nm[b][1]}" y2="${nm[b][2]-24}" stroke="var(--svg-line)" stroke-width="2.5" marker-end="url(#ah3)"/>`).join('')}
${nodes.map(([id,x,y,lab,col,flag]) => {
  const r = flag === 'big' ? 26 : 21;
  const cell = `<g class="part" data-part="${id}"><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" fill-opacity=".35" stroke="${col}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r*0.45}" fill="${col}"/></g>`;
  const isStem = id === 'stem';
  const text = lab.map((t,i) => isStem
     ? `<tspan x="${x+34}" dy="${i?18:-2}">${t}</tspan>`
     : `<tspan x="${x}" dy="${i?16:0}">${t}</tspan>`).join('');
  const ty = isStem ? y : y + r + 17;
  return cell + `<g class="lbl" data-part="${id}"><text class="halo" x="${isStem?x+34:x}" y="${ty}" text-anchor="${isStem?'start':'middle'}" style="font-size:15px">${text}</text></g>`;
}).join('')}
</svg>`;

// ---------- SVG 4: أنواع WBCs ----------
const cellBody = (x,y,r,fill,stroke) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const dots = (x,y,r,n,col,rad) => Array.from({length:n},(_,i)=>{const a=i*2.399,d=(r-8)*Math.sqrt((i+.5)/n);return `<circle cx="${x+Math.cos(a)*d}" cy="${y+Math.sin(a)*d}" r="${rad}" fill="${col}"/>`}).join('');
const wbc = `<svg viewBox="0 0 900 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Types of WBCs">
<g class="part" data-part="neut">${cellBody(90,140,58,'#f3e3e6','#c9a3ad')}${dots(90,140,58,26,'#e7c6cf',2)}
 <g fill="#5a2a5e"><circle cx="68" cy="125" r="11"/><circle cx="92" cy="115" r="10"/><circle cx="105" cy="143" r="11"/><circle cx="80" cy="160" r="10"/></g><path d="M68 125 L92 115 L105 143 L80 160" stroke="#5a2a5e" stroke-width="4" fill="none"/></g>
<g class="part" data-part="eos">${cellBody(270,140,58,'#f7cfc4','#d97b66')}${dots(270,140,58,34,'#e03a2c',3.5)}
 <g fill="#3b3a8a"><ellipse cx="250" cy="140" rx="16" ry="25"/><ellipse cx="292" cy="140" rx="16" ry="25"/></g></g>
<g class="part" data-part="baso">${cellBody(450,140,58,'#d9def0','#7b84b8')}
 <g fill="#2b2a6b" opacity=".92"><ellipse cx="437" cy="135" rx="20" ry="30"/><ellipse cx="468" cy="148" rx="20" ry="28"/></g>${dots(450,140,58,22,'#3a2f8f',5)}</g>
<g class="part" data-part="mono">${cellBody(630,140,68,'#e8e3f1','#9a8bbf')}
 <path d="M606 112 C640 96 676 110 668 142 C662 170 636 186 612 172 C634 160 640 146 622 134 C614 128 606 122 606 112Z" fill="#5d4a99"/></g>
<g class="part" data-part="lymph">${cellBody(810,140,48,'#dfe8f4','#7d9bc4')}<circle cx="810" cy="140" r="37" fill="#352a7a"/></g>
${svgLbl('neut','Neutrophils',90,250)}${svgLbl('neut','54–62%',90,274)}
${svgLbl('eos','Eosinophils',270,250)}${svgLbl('eos','1–3%',270,274)}
${svgLbl('baso','Basophils',450,250)}${svgLbl('baso','&lt;1%',450,274)}
${svgLbl('mono','Monocytes',630,250)}${svgLbl('mono','3–9%',630,274)}
${svgLbl('lymph','Lymphocytes',810,250)}${svgLbl('lymph','25–33%',810,274)}
<g class="lbl" data-part="neut"><text x="450" y="340" text-anchor="middle" style="font-size:15px;opacity:.75">Granulocytes: Neutrophils · Eosinophils · Basophils</text></g>
</svg>`;

// ---------- SVG 5: الصفائح وتكوّن الجلطة ----------
const rods = [[80,170],[130,230],[180,160],[230,250],[120,290],[250,190]];
const clot = `<svg viewBox="0 0 800 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Platelets and clot">
<rect class="part" data-part="wall" x="30" y="60" width="330" height="26" fill="#c98a6b"/><rect class="part" data-part="wall" x="440" y="60" width="330" height="26" fill="#c98a6b"/>
<rect class="part" data-part="wall" x="30" y="340" width="740" height="26" fill="#c98a6b"/>
<rect x="30" y="86" width="740" height="254" fill="#f4d6a0" opacity=".35"/>
${rods.map(([x,y],i)=>`<rect class="part" data-part="fibrinogen" x="${x}" y="${y}" width="34" height="8" rx="4" fill="#7a6bd0" transform="rotate(${i*35} ${x+17} ${y+4})"/>`).join('')}
<g class="part" data-part="fibrin" stroke="#8e44ad" stroke-width="3" opacity=".9">
 <line x1="350" y1="90" x2="450" y2="230"/><line x1="450" y1="90" x2="350" y2="230"/><line x1="340" y1="140" x2="460" y2="140"/><line x1="340" y1="190" x2="460" y2="190"/><line x1="380" y1="90" x2="380" y2="240"/><line x1="420" y1="90" x2="420" y2="240"/><line x1="350" y1="90" x2="470" y2="200"/><line x1="450" y1="90" x2="330" y2="200"/></g>
<g class="part" data-part="rbcs"><ellipse cx="378" cy="165" rx="20" ry="12" fill="#c0392b"/><ellipse cx="425" cy="195" rx="20" ry="12" fill="#c0392b"/><ellipse cx="400" cy="125" rx="20" ry="12" fill="#c0392b"/><ellipse cx="610" cy="200" rx="22" ry="13" fill="#c0392b"/><ellipse cx="620" cy="280" rx="22" ry="13" fill="#c0392b"/></g>
<g class="part" data-part="platelets" fill="#5dade2" stroke="#2874a6" stroke-width="2">
 <path d="M388 70 l10 -8 l10 8 l-4 12 l-12 0z"/><path d="M360 78 l9 -6 l9 7 l-4 11 l-11 0z"/><path d="M418 78 l9 -7 l10 7 l-3 11 l-12 0z"/><path d="M400 92 l9 -5 l8 6 l-3 9 l-11 0z"/><path d="M376 94 l8 -5 l9 6 l-3 9 l-11 0z"/></g>
<g class="part" data-part="break"><rect x="360" y="52" width="80" height="40" fill="none" stroke="#e74c3c" stroke-width="3" stroke-dasharray="7 5"/></g>
${svgLbl('platelets','Platelets',560,40,435,78,'start')}
${svgLbl('break','Broken vessel wall',150,40,358,64,'middle')}
${svgLbl('fibrin','Fibrin mesh',540,120,455,150,'start')}
${svgLbl('rbcs','Trapped RBCs',700,240,632,208,'middle')}
${svgLbl('fibrinogen','Fibrinogen (plasma protein)',180,330,180,262,'middle')}
</svg>`;

L.svgs = {
 tube: { title: 'أنبوب الـ Centrifuge: مكونات الدم', markup: tube, parts: {
   plasma: P('Plasma (55%)','البلازما','الطبقة العليا الصفراء الفاتحة. السائل غير الحي (matrix). فيها ماء وبروتينات وأملاح وهرمونات ومغذيات.'),
   buffy: P('Buffy coat','الطبقة الرقيقة (WBCs & Platelets)','طبقة رقيقة جداً (~1%) فوق الـ RBCs تحتوي كريات الدم البيضاء (immunity) والصفائح (clotting).'),
   rbcs: P('Red Blood Cells (45%)','كريات الدم الحمراء','الطبقة السفلى الثقيلة (الأكثر عدداً). تنقل O₂ بواسطة Hemoglobin. نسبة الـ formed elements 45%.'),
   centrifuge: P('Centrifuge','جهاز الطرد المركزي','يدور بسرعة فيفصل مكونات الدم حسب الكثافة: الأخف (plasma) فوق والأثقل (RBCs) تحت.') } },
 rbc: { title: 'تركيب كرية الدم الحمراء RBC', markup: rbc, parts: {
   biconcave: P('Biconcave disc','قرص مقعّر الوجهين','شكل RBC الطبيعي؛ يزيد مساحة السطح لتبادل الغازات ويعطيها مرونة.'),
   size: P('6–8 µm','القطر 6–8 ميكرومتر','حجم RBC، وهي أصغر من WBCs (8–20 µm).'),
   nonucleus: P('No nucleus','بدون نواة','الـ RBC الناضجة لا تحتوي nucleus، فتتسع لكمية أكبر من Hemoglobin.'),
   hb: P('Hemoglobin (Hb)','الهيموجلوبين (بروتين حديدي)','iron protein داخل RBC. يحمل O₂ من الرئتين إلى بقية الجسم، وCO₂ يرتبط بالـ RBC ويُنقل للرئتين ليُزفر. الارتباط: Hb-O₂.'),
   o2: P('Oxygen (O₂)','الأكسجين','يرتبط بجزيئات Hb في الرئة (at lung) ثم يُطلق في الأنسجة (at tissue). Scarlet red = high-oxygen.') } },
 tree: { title: 'شجرة تكوّن الدم Hematopoiesis', markup: tree, parts: {
   stem: P('Hematopoietic stem cell (Hemocytoblast)','الخلية الجذعية المكوّنة للدم','Multipotential: كل خلايا الدم تأتي منها، وتقدر تتحول لأي خلية دم.'),
   myeloid: P('Common myeloid progenitor','السلف النخاعي المشترك','يعطي: Megakaryocyte، Erythrocyte، Mast cell، Myeloblast.'),
   lymphoid: P('Common lymphoid progenitor','السلف اللمفي المشترك','يعطي: Small lymphocyte (B و T) و NK cells.'),
   mega: P('Megakaryocyte','الخلية النواء العملاقة','خلية ضخمة في bone marrow ينتج منها Thrombocytes (Platelets).'),
   ery: P('Erythrocyte (RBC)','كرية الدم الحمراء','تنقل O₂ بواسطة Hemoglobin.'),
   mast: P('Mast cell','الخلية البدينة','من الـ myeloid progenitor، خلية مناعية.'),
   myeloblast: P('Myeloblast','الخلية الأرومة النخاعية','تتمايز إلى Basophil, Neutrophil, Eosinophil (Granulocytes) وMonocyte.'),
   plt: P('Thrombocytes (Platelets)','الصفائح الدموية','مسؤولة عن blood clotting.'),
   baso: P('Basophil','القعدات','Granulocyte (<1%). مرتبط بـ Allergy.'),
   neut: P('Neutrophil','العدلات','Granulocyte (54–62%)، أكثر WBCs عدداً، تدافع ضد البكتيريا.'),
   eos: P('Eosinophil','الحمضات','Granulocyte (1–3%). تحارب Parasitic infection.'),
   mono: P('Monocyte','الوحيدات','3–9%. تغادر الدم إلى الأنسجة وتصبح Macrophage.'),
   macro: P('Macrophage','البلعم الكبير','يوجد in tissue. وظيفته phagocytosis (البلعمة).'),
   small: P('Small lymphocyte','اللمفاوية الصغيرة','تتمايز إلى B lymphocyte و T lymphocyte.'),
   nk: P('Natural killer (NK) cell','الخلية القاتلة الطبيعية','تسمى Large granular lymphocyte، من الـ lymphoid progenitor.'),
   bly: P('B lymphocyte','اللمفاوية B','عند التنشيط تتحول إلى Plasma cell.'),
   tly: P('T lymphocyte (Tc)','اللمفاوية T','من الـ lymphocytes؛ منها Tc (cytotoxic).'),
   plasmac: P('Plasma cell','الخلية البلازمية','تنتج Antibodies (Immunoglobulins).') } },
 wbc: { title: 'أنواع كريات الدم البيضاء WBCs', markup: wbc, parts: {
   neut: P('Neutrophils (54–62%)','العدلات','أكثر أنواع WBCs عدداً، نواة متعددة الفصوص، دفاع ضد البكتيريا. Granulocyte.'),
   eos: P('Eosinophils (1–3%)','الحمضات','حبيبات حمراء ونواة ثنائية الفص. ترتبط بـ Parasitic infection.'),
   baso: P('Basophils (<1%)','القعدات','حبيبات زرقاء داكنة كبيرة، الأقل عدداً. ترتبط بـ Allergy.'),
   mono: P('Monocytes (3–9%)','الوحيدات','أكبر WBCs، نواة كلوية. تنتقل to tissue وتتحول إلى Macrophage (phagocytosis).'),
   lymph: P('Lymphocytes (25–33%)','اللمفاويات','نواة كبيرة مستديرة. تنقسم إلى B (Plasma cells ← antibodies) وT.') } },
 clot: { title: 'الصفائح وتكوّن الجلطة Clotting', markup: clot, parts: {
   platelets: P('Platelets (Thrombocytes)','الصفائح الدموية','تتجمع عند الجرح وتُنشَّط مع plasma proteins لبدء Clot formation.'),
   break: P('Broken vessel','وعاء مكسور','عند كسر الوعاء يبدأ الـ clotting: تنشيط platelets وplasma proteins.'),
   fibrin: P('Fibrin','الفايبرين','شبكة خيوط تتكوّن من Fibrinogen وتثبّت الجلطة وتحتجز الخلايا.'),
   fibrinogen: P('Fibrinogen','الفايبرينوجن','Clotting protein ذائب في plasma، يتحول إلى Fibrin عند الجرح.'),
   rbcs: P('Trapped RBCs','كريات حمراء محتجزة','تُحتجز داخل شبكة الـ fibrin لتكوّن الـ clot.'),
   wall: P('Vessel wall','جدار الوعاء','جدار الوعاء الدموي؛ الفتحة في الأعلى تمثل الجرح.') } }
};

// ---------- مخططات الخطوات ----------
L.steppers = {
 'st-hema': { title: 'مسار تكوّن خلايا الدم', steps: [
  { t: 'Hematopoietic stem cell', d: 'في الـ bone marrow: خلية Multipotential (Hemocytoblast) تقدر تصير أي خلية دم.' },
  { t: 'Common myeloid ↔ lymphoid', d: 'تنقسم إلى Common myeloid progenitor (نخاعية) وCommon lymphoid progenitor (لمفية).' },
  { t: 'Myeloid: Megakaryocyte', d: 'Megakaryocyte ← Thrombocytes (Platelets). وكذلك Erythrocyte (RBC) وMast cell.' },
  { t: 'Myeloid: Myeloblast', d: 'Myeloblast ← Basophil / Neutrophil / Eosinophil (Granulocytes) وMonocyte.' },
  { t: 'Monocyte ← Macrophage', d: 'Monocyte ينتقل إلى الأنسجة ويصبح Macrophage (phagocytosis).' },
  { t: 'Lymphoid: B / T / NK', d: 'Small lymphocyte ← B و T. وفرع NK. B المنشطة ← Plasma cell ← Antibodies.' }
 ]},
 'st-o2': { title: 'رحلة الأكسجين مع RBC', steps: [
  { t: 'At lung', d: 'الـ Oxygen القادم من الرئتين يدخل الـ RBC.' },
  { t: 'Hb ← O₂', d: 'O₂ يرتبط بجزيئات Hemoglobin: Oxygen bonded with hemoglobin (Hb-O₂). الدم يصبح Scarlet red.' },
  { t: 'النقل', d: 'الـ RBC تحمل O₂ مع تدفق الدم إلى بقية أنحاء الجسم.' },
  { t: 'At tissue', d: 'الأكسجين يتحرر إلى خلايا الأنسجة (Oxygen released to tissue cells). الدم يصير Dark red (poor-oxygen).' },
  { t: 'CO₂ يرتبط بـ RBC', d: 'CO₂ (من الفضلات الأيضية) يرتبط بالـ RBC.' },
  { t: 'Back to lungs', d: 'تعود الـ RBC للرئتين ويُزفر CO₂ ويدخل O₂ جديد.' }
 ]},
 'st-imm': { title: 'مسار المناعة (WBCs)', steps: [
  { t: 'Foreign invaders', d: 'Bacteria / Virus / Parasites تدخل الجسم.' },
  { t: 'Activating WBCs', d: 'تنشيط الـ WBCs للدفاع عن الجسم.' },
  { t: 'Monocyte → tissue → Macrophage', d: 'Macrophage يبتلع الغزاة (phagocytosis). Neutrophils تدافع ضد البكتيريا.' },
  { t: 'B cell active', d: 'الـ B lymphocyte (نوع من Lymphocytes) يتنشط.' },
  { t: 'Plasma cell', d: 'تتحول B المنشطة إلى Plasma cell.' },
  { t: 'Antibodies', d: 'Plasma cells تنتج Antibodies (IgG, IgA, IgD, IgE) وهي Gamma globulins.' }
 ]},
 'st-clot': { title: 'مسار التجلط Clotting', steps: [
  { t: 'Vessel broken', d: 'كسر في جدار الوعاء الدموي.' },
  { t: 'Activation', d: 'Activates plasma proteins and platelets.' },
  { t: 'Fibrinogen → Fibrin', d: 'الـ Fibrinogen (clotting protein) يتحول إلى Fibrin (خيوط).' },
  { t: 'Mesh', d: 'الـ Fibrin يشكل شبكة تحتجز platelets وRBCs.' },
  { t: 'Clot', d: 'تتكوّن الجلطة وتسد الجرح.' }
 ]},
 'st-serum': { title: 'من الدم إلى المصل', steps: [
  { t: 'Whole blood', d: 'Plasma (55%) + Formed elements (45%).' },
  { t: 'إزالة الخلايا', d: 'نزع RBCs وWBCs وPlatelets ← يبقى Plasma.' },
  { t: 'إزالة Clotting proteins', d: 'نزع Fibrinogen وProthrombin.' },
  { t: 'Serum', d: 'السائل الصافي الباقي: Serum = Blood (–) Clotting proteins.' }
 ]}
};
// خطوات التجلط تُعرض ضمن بطاقة Platelets
L.cards.find(c => c.id === 'c-plt').stepId = 'st-clot';

// ---------- الجداول ----------
L.tables = [
 { id: 'tb-cells', title: 'مقارنة: RBCs vs WBCs vs Platelets', cols: ['', 'RBCs (Erythrocytes)', 'WBCs (Leukocytes)', 'Platelets (Thrombocytes)'],
   rows: [
    ['الوظيفة', 'O₂ transport', 'Immunity', 'Blood clotting'],
    ['الشكل', 'Biconcave disks', 'يعتمد على النوع', '✦ قطع صغيرة من cytoplasm'],
    ['الحجم', '6–8 µm', '8–20 µm (الأكبر)', '✦ أصغر الخلايا'],
    ['العدد / µL', '4–6 million (الأكثر)', '4,500–11,000 (الأقل)', '✦ 150,000–400,000'],
    ['Nucleus', 'لا يوجد (Mature)', 'يوجد', '✦ لا يوجد'],
    ['العمر', '~120 days', '24 hours – سنوات', '✦ ~7–10 أيام'],
    ['المصدر', 'Bone marrow', 'Bone marrow + lymph glands', 'Megakaryocyte']
   ], note: '✦ = إضافة توضيحية من خارج الشرائح.' },
 { id: 'tb-wbc', title: 'مقارنة أنواع WBCs', cols: ['النوع', 'النسبة', 'الفئة', 'المعلومة المهمة'],
   rows: [
    ['Neutrophils', '54–62%', 'Granulocyte', 'الأكثر عدداً — دفاع ضد البكتيريا'],
    ['Eosinophils', '1–3%', 'Granulocyte', 'Parasitic infection'],
    ['Basophils', '<1%', 'Granulocyte', 'Allergy'],
    ['Monocytes', '3–9%', 'Agranulocyte', 'to tissue ← Macrophage (phagocytosis)'],
    ['Lymphocytes', '25–33%', 'Agranulocyte', 'B (Plasma cells ← antibodies) و T (Tc) و NK']
   ], note: 'تصنيف Granulocyte مأخوذ من ملاحظات المحاضر على الشريحة 12 (Basophil, Neutrophil, Eosinophil).' },
 { id: 'tb-pp', title: 'مقارنة بروتينات البلازما', cols: ['البروتين', 'الترتيب', 'الوظيفة'],
   rows: [
    ['Albumins', 'Most abundant', 'Carrier • blood buffer • osmotic pressure'],
    ['Globulins (α, β)', 'Second most abundant', 'Transport'],
    ['Globulins (γ)', '—', 'Immunoglobulins (IgG, IgA, IgD, IgE) ← immunity'],
    ['Clotting proteins', '—', 'Fibrinogen • Prothrombin']
   ] },
 { id: 'tb-ps', title: 'مقارنة: Plasma vs Serum', cols: ['', 'Plasma', 'Serum'],
   rows: [
    ['Clotting proteins', 'موجودة', 'غير موجودة'],
    ['Blood cells', 'غير موجودة', 'غير موجودة'],
    ['التعريف', 'السائل (55%) الذي تعوم فيه الخلايا', 'Blood (–) Clotting proteins']
   ] },
 { id: 'tb-color', title: 'لون الدم والأكسجين', cols: ['اللون', 'الأكسجين'],
   rows: [['Scarlet red', 'High-oxygen'], ['Dark red', 'Poor-oxygen']] }
];

// ---------- الخريطة الذهنية ----------
L.mindmap = { t: 'Blood', c: [
  { t: 'Introduction', c: [{ t: 'Only liquid tissue' }, { t: '5 L · 8% of body weight' }, { t: 'Formed elements في plasma' }] },
  { t: 'Physical', c: [{ t: 'Viscosity (RBCs)' }, { t: 'Scarlet = high O₂ / Dark red = poor O₂' }, { t: 'pH 7.35–7.45' }] },
  { t: 'Composition', c: [
    { t: 'Plasma 55%', c: [{ t: '90% water, 10% proteins' }, { t: 'electrolytes, hormones, nutrients…' }] },
    { t: 'Formed elements 45%', c: [{ t: 'RBCs → O₂' }, { t: 'WBCs → Immunity' }, { t: 'Platelets → Clotting' }] }] },
  { t: 'Functions', c: [{ t: 'Distribution (gases, wastes, nutrients, hormones)' }, { t: 'Regulation (temp, pH, fluid volume)' }, { t: 'Protection (clotting + immunity)' }] },
  { t: 'Hematopoiesis', c: [{ t: 'Bone marrow' }, { t: 'Iron · Folic acid · B12' }, { t: 'Stem cell → Myeloid / Lymphoid' }] },
  { t: 'RBCs', c: [{ t: 'Biconcave, 6–8 µm' }, { t: 'No nucleus' }, { t: 'Hemoglobin (Hb)' }, { t: '120 days' }] },
  { t: 'WBCs', c: [{ t: '8–20 µm, nucleus' }, { t: 'Neutrophils 54–62%' }, { t: 'Eosinophils 1–3% (parasites)' }, { t: 'Basophils <1% (allergy)' }, { t: 'Monocytes 3–9% → Macrophage' }, { t: 'Lymphocytes 25–33% → B, T' }] },
  { t: 'Platelets', c: [{ t: 'From Megakaryocyte' }, { t: 'Clotting (+ Fibrinogen → Fibrin)' }] },
  { t: 'Plasma proteins', c: [{ t: 'Albumins' }, { t: 'Globulins (α β γ)' }, { t: 'Clotting: Fibrinogen, Prothrombin' }] },
  { t: 'Serum', c: [{ t: 'Blood – clotting proteins' }] }
]};

// معرض الشرائح الأصلية (كل شرائح المحاضرة)
L.slideCount = 21; L.slidePath = 'assets/l1/slide';
})();
