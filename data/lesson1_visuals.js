// الدرس 1 — الجزء 2: الرسومات التفاعلية SVG + المخططات + الجداول + الخريطة الذهنية
(function () {
const L = window.__L1;
const P = (en, ar, fn) => ({ en, ar, fn });

// مساعد مسميات الأطلس الطبي: خط إشارة دقيق + نقطة تثبيت + نص واضح
const atlasLbl = (part, text, x, y, px, py, anchor) => {
  const lead = px != null
    ? `<line class="lead" x1="${x + (anchor === 'start' ? -6 : anchor === 'end' ? 6 : 0)}" y1="${y - 4}" x2="${px}" y2="${py}"/><circle class="lead" cx="${px}" cy="${py}" r="2.6" fill="var(--svg-line)"/>`
    : '';
  return `<g class="lbl" data-part="${part}">${lead}<text class="halo" x="${x}" y="${y}" text-anchor="${anchor || 'middle'}">${text}</text></g>`;
};

// ---------- SVG 1: أنبوب الطرد المركزي (أسلوب أطلس طبي) ----------
const tube = `<svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Centrifuged blood tube">
<defs>
  <clipPath id="tclip-atlas"><path d="M300 46 V348 a56 56 0 0 0 112 0 V46 Z"/></clipPath>
  <linearGradient id="g-plasma" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E6D2A2"/><stop offset=".5" stop-color="#EDE0BD"/><stop offset="1" stop-color="#D4BC86"/></linearGradient>
  <linearGradient id="g-rbc-col" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8F2632"/><stop offset=".45" stop-color="#B03A44"/><stop offset="1" stop-color="#781C26"/></linearGradient>
  <marker id="ah-tube" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L8.5 5L1 8.5z" fill="var(--accent)"/></marker>
</defs>
<g clip-path="url(#tclip-atlas)">
  <rect class="part" data-part="plasma" x="300" y="64" width="112" height="176" fill="url(#g-plasma)"/>
  <ellipse cx="356" cy="64" rx="56" ry="5" fill="#F2E7CA" opacity=".8"/>
  <rect class="part" data-part="buffy" x="300" y="240" width="112" height="12" fill="#E8E4DA"/>
  <line x1="300" y1="240" x2="412" y2="240" stroke="#C5BEB0" stroke-width="1"/>
  <rect class="part" data-part="rbcs" x="300" y="252" width="112" height="160" fill="url(#g-rbc-col)"/>
  <rect x="314" y="48" width="9" height="330" rx="4" fill="#FFFFFF" opacity=".18" pointer-events="none"/>
</g>
<path d="M300 46 V348 a56 56 0 0 0 112 0 V46" fill="none" stroke="var(--svg-line)" stroke-width="2.2"/>
<rect x="292" y="38" width="128" height="10" rx="4" fill="var(--surface2)" stroke="var(--svg-line)" stroke-width="1.8"/>
<!-- Graduated tick marks -->
<g stroke="var(--svg-line)" stroke-width="1" opacity=".6">
  <line x1="300" y1="110" x2="310" y2="110"/><line x1="300" y1="160" x2="310" y2="160"/><line x1="300" y1="210" x2="310" y2="210"/><line x1="300" y1="295" x2="310" y2="295"/><line x1="300" y1="340" x2="310" y2="340"/>
</g>
<g class="part" data-part="centrifuge">
  <path d="M196 156 a36 36 0 1 1 -8 50" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" marker-end="url(#ah-tube)"/>
  <circle cx="215" cy="186" r="4" fill="var(--accent)" opacity=".3"/>
</g>
${atlasLbl('centrifuge','Centrifuge',215,254,null,null,'middle')}
${atlasLbl('plasma','Plasma (55%)',468,154,412,150,'start')}
${atlasLbl('buffy','Buffy coat: WBCs &amp; Platelets',468,250,412,246,'start')}
${atlasLbl('rbcs','Red Blood Cells (45%)',468,334,412,330,'start')}
</svg>`;

// ---------- SVG 2: كرية الدم الحمراء (أطلس تشريحي) ----------
const hbPts = [[478,220],[496,198],[496,242],[572,220],[588,198],[588,242]];
const rbc = `<svg viewBox="0 0 800 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RBC structure">
<defs>
  <radialGradient id="rg-atlas" cx="50%" cy="48%" r="52%">
    <stop offset="0" stop-color="#E2A4A6"/><stop offset=".38" stop-color="#C6545C"/><stop offset=".85" stop-color="#9E2B35"/><stop offset="1" stop-color="#7B1D26"/>
  </radialGradient>
  <linearGradient id="rg-sec" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C4535B"/><stop offset=".5" stop-color="#A6323C"/><stop offset="1" stop-color="#87212A"/>
  </linearGradient>
  <marker id="ah-rbc" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1.5L8.5 5L1 8.5z" fill="var(--svg-line)"/></marker>
</defs>
<!-- Top view -->
<g class="part" data-part="biconcave">
  <circle cx="184" cy="205" r="96" fill="url(#rg-atlas)" stroke="#731B24" stroke-width="2"/>
  <circle cx="184" cy="205" r="38" fill="#E8B5B7" opacity=".55" stroke="#B54952" stroke-width="1" stroke-dasharray="3 3"/>
</g>
<g class="part" data-part="size">
  <line x1="88" y1="326" x2="280" y2="326" stroke="var(--svg-line)" stroke-width="1.6" marker-start="url(#ah-rbc)" marker-end="url(#ah-rbc)"/>
  <line x1="88" y1="316" x2="88" y2="336" stroke="var(--svg-line)" stroke-width="1.2"/>
  <line x1="280" y1="316" x2="280" y2="336" stroke="var(--svg-line)" stroke-width="1.2"/>
</g>
${atlasLbl('size','6–8 µm',184,358)}
${atlasLbl('biconcave','Biconcave disc (top view)',184,68,184,108)}
<!-- Cross-section -->
<g>
  <path class="part" data-part="biconcave" d="M438 220 C438 158 476 144 510 158 C524 164 544 164 558 158 C592 144 630 158 630 220 C630 282 592 296 558 282 C544 276 524 276 510 282 C476 296 438 282 438 220 Z" fill="url(#rg-sec)" stroke="#731B24" stroke-width="2"/>
  <ellipse class="part" data-part="nonucleus" cx="534" cy="220" rx="28" ry="13" fill="#FAF9F5" fill-opacity=".14" stroke="#FAF9F5" stroke-width="1.8" stroke-dasharray="4 4"/>
  ${hbPts.map(([x,y]) => `<circle class="part" data-part="hb" cx="${x}" cy="${y}" r="8.5" fill="#591522" stroke="#F0D8DC" stroke-width="1.2"/><circle class="part" data-part="o2" cx="${x+12}" cy="${y-8}" r="4.5" fill="#5A87A8" stroke="#E5EFF7" stroke-width="1"/><circle class="part" data-part="o2" cx="${x+12}" cy="${y+3}" r="4.5" fill="#5A87A8" stroke="#E5EFF7" stroke-width="1"/>`).join('')}
</g>
${atlasLbl('biconcave','Biconcave disc (cross-section)',534,82,534,154)}
${atlasLbl('nonucleus','No nucleus',460,356,534,234)}
${atlasLbl('hb','Hemoglobin (Hb)',676,356,588,250)}
${atlasLbl('o2','Oxygen (O₂)',706,134,602,190)}
</svg>`;

// ---------- SVG 3: شجرة Hematopoiesis (توزيع متباعد وألوان أنسجة مطفية) ----------
const nodes = [
 ['stem',480,46,['Hematopoietic stem cell','(Hemocytoblast)'],'#7B5E86',1],
 ['myeloid',270,150,['Common myeloid','progenitor'],'#7D6E8A'],
 ['lymphoid',770,150,['Common lymphoid','progenitor'],'#60748A'],
 ['mega',76,272,['Megakaryocyte'],'#8B6D82','big'],
 ['ery',208,272,['Erythrocyte','(RBC)'],'#AE3E47'],
 ['mast',330,272,['Mast cell'],'#6B5773'],
 ['myeloblast',458,272,['Myeloblast'],'#877091'],
 ['plt',76,408,['Thrombocytes','(Platelets)'],'#5E8394'],
 ['baso',222,408,['Basophil'],'#50567E'],
 ['neut',338,408,['Neutrophil'],'#9B7D8C'],
 ['eos',454,408,['Eosinophil'],'#C26A5A'],
 ['mono',570,408,['Monocyte'],'#736D8F'],
 ['macro',570,520,['Macrophage','(in tissue)'],'#696385','big'],
 ['small',712,272,['Small lymphocyte'],'#586E8C'],
 ['nk',868,272,['Natural killer','(NK) cell'],'#687D96'],
 ['bly',676,378,['B lymphocyte'],'#586E8C'],
 ['tly',818,378,['T lymphocyte'],'#586E8C'],
 ['plasmac',676,490,['Plasma cell'],'#4B5F7A','big']
];
const edges = [['stem','myeloid'],['stem','lymphoid'],['myeloid','mega'],['myeloid','ery'],['myeloid','mast'],['myeloid','myeloblast'],['mega','plt'],
 ['myeloblast','baso'],['myeloblast','neut'],['myeloblast','eos'],['myeloblast','mono'],['mono','macro'],['lymphoid','small'],['lymphoid','nk'],['small','bly'],['small','tly'],['bly','plasmac']];
const nm = Object.fromEntries(nodes.map(n => [n[0], n]));
const tree = `<svg viewBox="0 0 960 592" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hematopoiesis tree">
<defs><marker id="ah-tree" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M1 1.5L8.5 5L1 8.5z" fill="var(--svg-line)"/></marker></defs>
${edges.map(([a,b]) => {
  const ra = nm[a][5] === 'big' ? 25 : 20, rb = nm[b][5] === 'big' ? 25 : 20;
  return `<line x1="${nm[a][1]}" y1="${nm[a][2] + ra + 2}" x2="${nm[b][1]}" y2="${nm[b][2] - rb - 4}" stroke="var(--svg-line)" stroke-width="1.4" marker-end="url(#ah-tree)"/>`;
}).join('')}
${nodes.map(([id,x,y,lab,col,flag]) => {
  const r = flag === 'big' ? 24 : 19;
  const cell = `<g class="part" data-part="${id}"><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r*0.44}" fill="${col}" fill-opacity=".85"/></g>`;
  const isStem = id === 'stem';
  const text = lab.map((t,i) => isStem
     ? `<tspan x="${x+32}" dy="${i?17:-2}">${t}</tspan>`
     : `<tspan x="${x}" dy="${i?15:0}">${t}</tspan>`).join('');
  const ty = isStem ? y : y + r + 16;
  return cell + `<g class="lbl" data-part="${id}"><text class="halo" x="${isStem?x+32:x}" y="${ty}" text-anchor="${isStem?'start':'middle'}" style="font-size:13.5px">${text}</text></g>`;
}).join('')}
</svg>`;

// ---------- SVG 4: أنواع WBCs (صبغة Wright-Giemsa مطفية) ----------
const cellBody = (x,y,r,fill,stroke) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const dots = (x,y,r,n,col,rad) => Array.from({length:n},(_,i)=>{const a=i*2.399,d=(r-9)*Math.sqrt((i+.5)/n);return `<circle cx="${x+Math.cos(a)*d}" cy="${y+Math.sin(a)*d}" r="${rad}" fill="${col}" opacity=".82"/>`}).join('');
const wbc = `<svg viewBox="0 0 920 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Types of WBCs">
<g class="part" data-part="neut">${cellBody(95,134,54,'#EFE3E5','#BEA1A8')}${dots(95,134,54,24,'#D6B5BD',1.8)}
 <g fill="#5B486B"><circle cx="75" cy="120" r="10.5"/><circle cx="98" cy="112" r="9.5"/><circle cx="110" cy="138" r="10.5"/><circle cx="86" cy="154" r="9.5"/></g><path d="M75 120 L98 112 L110 138 L86 154" stroke="#5B486B" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
<g class="part" data-part="eos">${cellBody(277,134,54,'#F0CFC7','#C48474')}${dots(277,134,54,32,'#C25948',3)}
 <g fill="#4A4B78"><ellipse cx="258" cy="134" rx="14.5" ry="23"/><ellipse cx="297" cy="134" rx="14.5" ry="23"/><path d="M270 134 H285" stroke="#4A4B78" stroke-width="3.5"/></g></g>
<g class="part" data-part="baso">${cellBody(460,134,54,'#D8DCE8','#868EAA')}
 <g fill="#3E416B" opacity=".88"><ellipse cx="448" cy="130" rx="18" ry="27"/><ellipse cx="476" cy="142" rx="18" ry="25"/></g>${dots(460,134,54,20,'#424570',4.4)}</g>
<g class="part" data-part="mono">${cellBody(642,134,62,'#E5E2EC','#9B95B0')}
 <path d="M620 108 C650 94 684 108 676 138 C670 164 646 178 624 166 C644 154 650 140 634 128 C626 122 620 116 620 108Z" fill="#5D547A"/></g>
<g class="part" data-part="lymph">${cellBody(825,134,46,'#DDE4ED','#879BB3')}<circle cx="825" cy="134" r="35" fill="#424C6E"/></g>
${atlasLbl('neut','Neutrophils',95,232)}
<g class="lbl" data-part="neut"><text x="95" y="254" text-anchor="middle" style="font-size:13px;fill:var(--muted)">54–62%</text></g>
${atlasLbl('eos','Eosinophils',277,232)}
<g class="lbl" data-part="eos"><text x="277" y="254" text-anchor="middle" style="font-size:13px;fill:var(--muted)">1–3%</text></g>
${atlasLbl('baso','Basophils',460,232)}
<g class="lbl" data-part="baso"><text x="460" y="254" text-anchor="middle" style="font-size:13px;fill:var(--muted)">&lt;1%</text></g>
${atlasLbl('mono','Monocytes',642,232)}
<g class="lbl" data-part="mono"><text x="642" y="254" text-anchor="middle" style="font-size:13px;fill:var(--muted)">3–9%</text></g>
${atlasLbl('lymph','Lymphocytes',825,232)}
<g class="lbl" data-part="lymph"><text x="825" y="254" text-anchor="middle" style="font-size:13px;fill:var(--muted)">25–33%</text></g>
<g class="lbl" data-part="neut">
  <path d="M46 284 V294 H510 V284" fill="none" stroke="var(--svg-line)" stroke-width="1.2"/>
  <text x="278" y="318" text-anchor="middle" style="font-size:13px;fill:var(--muted)">Granulocytes: Neutrophils · Eosinophils · Basophils</text>
</g>
</svg>`;

// ---------- SVG 5: الصفائح وتكوّن الجلطة (أسلوب أطلس طبي) ----------
const rods = [[88,162],[138,218],[186,154],[234,236],[124,274],[248,182]];
const clot = `<svg viewBox="0 0 800 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Platelets and clot">
<!-- Vessel wall -->
<g class="part" data-part="wall">
  <rect x="30" y="64" width="326" height="24" rx="2" fill="#C9A28C" stroke="#9E7661" stroke-width="1.4"/>
  <rect x="444" y="64" width="326" height="24" rx="2" fill="#C9A28C" stroke="#9E7661" stroke-width="1.4"/>
  <rect x="30" y="314" width="740" height="24" rx="2" fill="#C9A28C" stroke="#9E7661" stroke-width="1.4"/>
</g>
<!-- Plasma lumen -->
<rect x="30" y="88" width="740" height="226" fill="#EBDDC2" opacity=".36"/>
<!-- Soluble fibrinogen rods -->
${rods.map(([x,y],i)=>`<rect class="part" data-part="fibrinogen" x="${x}" y="${y}" width="32" height="7" rx="3.5" fill="#7D6C94" stroke="#5A4B6E" stroke-width="1" transform="rotate(${i*35} ${x+16} ${y+3.5})"/>`).join('')}
<!-- Cross-linked fibrin mesh -->
<g class="part" data-part="fibrin" stroke="#6E4E75" stroke-width="2.2" stroke-linecap="round" opacity=".88">
  <line x1="352" y1="90" x2="448" y2="218"/><line x1="448" y1="90" x2="352" y2="218"/>
  <line x1="344" y1="136" x2="456" y2="136"/><line x1="344" y1="180" x2="456" y2="180"/>
  <line x1="380" y1="90" x2="380" y2="224"/><line x1="420" y1="90" x2="420" y2="224"/>
  <line x1="352" y1="90" x2="464" y2="192"/><line x1="448" y1="90" x2="336" y2="192"/>
</g>
<!-- Trapped & flowing RBCs -->
<g class="part" data-part="rbcs" fill="#A83842" stroke="#751F28" stroke-width="1.2">
  <ellipse cx="378" cy="158" rx="19" ry="11"/><ellipse cx="424" cy="186" rx="19" ry="11"/>
  <ellipse cx="400" cy="122" rx="19" ry="11"/><ellipse cx="604" cy="190" rx="20" ry="12"/><ellipse cx="614" cy="264" rx="20" ry="12"/>
</g>
<!-- Activated platelets -->
<g class="part" data-part="platelets" fill="#638BA6" stroke="#3F627A" stroke-width="1.5">
  <path d="M388 72 l10 -7 l10 7 l-4 11 l-12 0z"/><path d="M360 80 l9 -6 l9 7 l-4 10 l-11 0z"/>
  <path d="M418 80 l9 -6 l10 7 l-3 10 l-12 0z"/><path d="M400 94 l9 -5 l8 6 l-3 9 l-11 0z"/>
  <path d="M376 96 l8 -5 l9 6 l-3 9 l-11 0z"/>
</g>
<!-- Break site -->
<g class="part" data-part="break">
  <rect x="358" y="56" width="84" height="38" rx="4" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4"/>
</g>
${atlasLbl('break','Broken vessel wall',180,34,356,68,'middle')}
${atlasLbl('platelets','Platelets',562,34,435,80,'start')}
${atlasLbl('fibrin','Fibrin mesh',562,118,452,148,'start')}
${atlasLbl('rbcs','Trapped RBCs',686,238,624,196,'middle')}
${atlasLbl('fibrinogen','Fibrinogen (plasma protein)',190,300,154,224,'middle')}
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
