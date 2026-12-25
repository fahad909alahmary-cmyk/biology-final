// الدرس 1 — Connective Tissues: Blood  (الجزء 1: البطاقات)
// ✦ = إضافة توضيحية من خارج الشرائح (تُعرض للطالب بعلامة واضحة)
(function () {
const A = 'assets/l1/';
const L = {
  id: 1,
  en: 'Connective Tissues: Blood',
  ar: 'الأنسجة الضامة: الدم',
  source: 'Dr. Saif Ahmed — Physiology Dept., Prep Year (Bio 1)',
  objectives: [
    'Discuss the functions of blood',
    'Describe blood composition',
    'Understand the structure and functions of RBCs, WBCs and platelets',
    'Describe types of plasma proteins'
  ],

  // ===== 1) الشرح البصري =====
  cards: [
    { id: 'c-obj', title: 'أهداف الدرس', badges: [B('green', 'أساسي')],
      body: `<p>بنهاية المحاضرة لازم تقدر:</p><ol><li>تشرح <b>functions of blood</b>.</li><li>تصف <b>blood composition</b>.</li><li>تفهم تركيب ووظيفة ${T('RBCs','آر بي سي')} و${T('WBCs','دبليو بي سي')} و${T('platelets','بليتليتس')}.</li><li>تعرف أنواع <b>plasma proteins</b>.</li></ol>`,
      imgs: [{ src: A + 'slide02.jpg', cap: 'شريحة Learning Objectives' }] },

    { id: 'c-intro', title: 'مقدمة: ما هو الدم؟', badges: [B('red', 'مهم جداً')],
      body: `<ul>
        <li>Blood هو <b>the only liquid tissue</b> في الجسم.</li>
        <li><b>5 litres</b> عند البالغ، ويمثل <b>8 %</b> من وزن الجسم.</li>
        <li>نوع متخصص من ${T('connective tissue','كونكتيف تشو')}: الـ ${T('formed elements','فورمد إليمنتس')} (RBCs, WBCs, Platelets) معلّقة في سائل <b>non-living fluid matrix</b> اسمه ${T('plasma','بلازما')}.</li></ul>`,
      analogy: 'الدم مثل نهر: الماء = Plasma، والقوارب العائمة = RBCs وWBCs وPlatelets.',
      trap: 'الـ matrix هنا سائل وغير حي (non living) — يختلف عن بقية الأنسجة الضامة.',
      imgs: [{ src: A + 'slide03.jpg', cap: 'شريحة Introduction' }] },

    { id: 'c-phys', title: 'الخصائص الفيزيائية للدم', badges: [B('red', 'فخ اختبار')],
      body: `<ul>
        <li>${T('Viscosity','فيسكوسيتي')} (اللزوجة): سائل لزج <b>opaque</b> بسبب وجود الـ RBCs (sticky and thick).</li>
        <li>اللون (color):<br>🔴 <b>Scarlet red</b> = high-oxygen<br>🟤 <b>Dark red</b> = poor-oxygen</li>
        <li><b>pH: 7.35 – 7.45</b> (≈ 7.4) — قلوي قليلاً.</li></ul>
        <p>عند فصل الدم بالـ ${T('Centrifuge','سنتريفيوج')} يتفصل إلى: plasma (أعلى) ← WBCs & platelets ← RBCs (أسفل).</p>`,
      trap: 'Scarlet = عالي الأكسجين، Dark red = قليل الأكسجين. لا تعكسهم!',
      imgs: [{ src: A + 'fig_tubes.jpg', cap: 'Centrifuge: فصل مكونات الدم (من الشريحة 4)' }, { src: A + 'slide04.jpg', cap: 'الشريحة الأصلية' }] },

    { id: 'c-comp', title: 'مكونات الدم Composition', badges: [B('red', 'مهم جداً')],
      body: `<ul>
        <li>Liquid = ${T('plasma','بلازما')} <b>(55%)</b></li>
        <li>${T('Formed elements','فورمد إليمنتس')} <b>(45%)</b>:
          <ol><li>${T('Erythrocytes','إيريثروسايتس')} / red blood cells (RBCs) ← <b>O₂ transport</b></li>
          <li>${T('Leukocytes','ليوكوسايتس')} / white blood cells (WBCs) ← <b>Immunity</b></li>
          <li>${T('Thrombocytes','ثرومبوسايتس')} / Platelets (PLTs) ← <b>Blood clotting</b></li></ol></li></ul>
        <h4>الأرقام داخل رسم الشريحة 6</h4>
        <ul><li>داخل الـ formed elements: RBCs (95.1%) · Platelets (4.8%) · WBCs (0.1%)</li>
        <li>أنواع WBCs: Neutrophils (54–62%) · Eosinophils (1–3%) · Basophils (&lt;1%) · Monocytes (3–9%) · Lymphocytes (25–33%)</li>
        <li>داخل Plasma: Water (92%) · Proteins (7%) · وأيضاً Electrolytes (Na⁺ K⁺ Cl⁻) · Wastes · Nutrients (Glucose, a.a., F.A.) · Vitamins · Hormones · Gases (N₂ O₂ CO₂)</li>
        <li>البروتينات: Albumins · Globulins · Fibrinogen</li></ul>`,
      trap: 'شريحة 13 تقول RBCs = 99% من الخلايا و WBCs+platelets = 1%، بينما رقم الرسم 95.1/4.8/0.1. للاختبار احفظ: RBCs هي الأكثر عدداً بفارق كبير، وPlasma 55% / Formed 45%.',
      svgId: 'tube',
      imgs: [{ src: A + 'fig_composition.jpg', cap: 'رسم Composition of Blood (شريحة 6) — اضغط للتكبير' }, { src: A + 'slide05.jpg', cap: 'شريحة 5' }, { src: A + 'slide13.jpg', cap: 'شريحة 13: لكل خلية وظيفة' }] },

    { id: 'c-plt', title: 'الصفائح الدموية Platelets', badges: [B('red', 'مهم جداً')],
      body: `<ul>
        <li>${T('Thrombocytes','ثرومبوسايتس')} / ${T('Platelets','بليتليتس')} (PLTs) ← وظيفتها <b>Blood clotting</b>.</li>
        <li>تنشأ من <b>Megakaryocyte</b> (الخلية العملاقة في الـ bone marrow) ← تعطي Thrombocytes (Platelets).</li>
        <li>تتجمع مع WBCs في الطبقة الرقيقة <b>Buffy coat</b> (~1%) بعد الـ centrifuge.</li>
        <li>تعمل مع الـ plasma proteins: تنشّط الـ plasma proteins والـ platelets ← يبدأ تكوّن الـ clot عند كسر الوعاء (Fibrinogen ← Fibrin).</li></ul>
        <p class="extra">✦ إضافة توضيحية: الصفائح قطع صغيرة من سيتوبلازم الـ megakaryocyte بدون nucleus، عمرها نحو 7–10 أيام، وعددها 150,000–400,000 في الميكرولتر.</p>`,
      analogy: 'الصفائح = فريق الإسعاف: يسدّ الثقب أولاً، ثم الـ Fibrin يثبّته كشبكة صيد.',
      svgId: 'clot',
      imgs: [{ src: A + 'photo_plt.jpg', cap: 'صورة Platelets بالمجهر الإلكتروني (شريحة 13)' }] },

    { id: 'c-func', title: 'وظائف الدم Functions', badges: [B('red', 'مهم جداً')],
      body: `<p>الدم مسؤول عن 3 أشياء:</p><ol><li><b>Transportation</b> (Distribution) — O₂ مع RBC، nutrients</li><li><b>REGULATION</b></li><li><b>IMMUNITY</b> (WBC) <i>(+ Clotting)</i></li></ol>`,
      analogy: 'شاحنة توصيل + منظّم حرارة وحموضة + حرس أمن.',
      imgs: [{ src: A + 'slide07.jpg', cap: 'شريحة Functions of Blood' }] },

    { id: 'c-dist', title: 'الوظيفة 1: النقل Distribution', badges: [B('orange', 'متوسط')],
      body: `<p>Blood transports:</p><ul>
        <li><b>Gases:</b> Oxygen من الرئتين (مع RBC) + nutrients من الجهاز الهضمي إلى الأنسجة (مع plasma).</li>
        <li><b>Metabolic wastes:</b> من الخلايا إلى الرئتين والكلى للإخراج — CO₂ ← lungs، urea ← kidneys.</li>
        <li><b>Nutrients:</b> Glucose, Amino acids, Fatty acids…</li>
        <li><b>Hormones:</b> من الـ endocrine glands إلى الـ target organs.</li></ul>`,
      imgs: [{ src: A + 'slide08.jpg', cap: 'شريحة Distribution' }] },

    { id: 'c-reg', title: 'الوظيفة 2: التنظيم Regulation', badges: [B('orange', 'متوسط')],
      body: `<ul>
        <li><b>Body temperature:</b> بامتصاص الحرارة وتوزيعها على أجزاء الجسم (37°C).</li>
        <li><b>Maintaining body pH</b> بنظام الـ ${T('buffer','بَفر')} في الأنسجة (7.4).</li>
        <li><b>Maintaining adequate fluid volume</b> في الدورة الدموية (بدور <b>Albumin</b>).</li></ul>`,
      imgs: [{ src: A + 'slide09.jpg', cap: 'شريحة Regulations' }] },

    { id: 'c-prot', title: 'الوظيفة 3: الحماية Protection', badges: [B('red', 'مهم جداً')],
      body: `<h4>Clotting (Plasma protein and platelets)</h4><ul><li>Activates plasma proteins and platelets.</li><li>Initiating clot formation when a vessel is broken (تكوّن Fibrin من Fibrinogen).</li></ul>
        <h4>Immunity against infection (WBC)</h4><ul><li>Synthesizing and utilizing <b>antibodies</b> (B cells).</li><li>Activating WBCs to defend the body against foreign invaders: Bacteria, Virus, Parasites.</li></ul>`,
      imgs: [{ src: A + 'slide10.jpg', cap: 'شريحة Immunity (Protection)' }] },

    { id: 'c-hema', title: 'تكوين خلايا الدم Hematopoiesis', badges: [B('red', 'مهم جداً'), B('red', 'فخ اختبار')],
      body: `<ul>
        <li>${T('Hematopoiesis','هيماتوبويسيس')} = تكوين وتطور خلايا الدم.</li>
        <li>عند البالغين: تُنتج في الـ <b>bone marrow</b>.</li>
        <li>WBCs تُنتج في الـ bone marrow وبعضها في <b>lymphatic tissue</b> (lymph glands).</li>
        <li>تحتاج مغذيات لتتكوّن صح: <b>Iron</b> (for Hb / RBC) · <b>Folic acid</b> · <b>Vitamin B12</b>.</li>
        <li>كل خلايا الدم تأتي من خلية واحدة: ${T('Hematopoietic stem cell','هيماتوبويتك ستِم سيل')} (Multipotential — Hemocytoblast) ← تقدر تصير أي خلية دم.</li></ul>
        <p>تتفرع إلى: <b>Common myeloid progenitor</b> (نخاعية) و<b>Common lymphoid progenitor</b> (لمفية).</p>`,
      analogy: 'الخلية الجذعية = جذع شجرة، والفرعان myeloid وlymphoid يتفرعان إلى أغصان هي أنواع الخلايا.',
      trap: 'Megakaryocyte و Erythrocyte و Mast cell و Myeloblast من الـ Myeloid. أما B و T و NK فمن الـ Lymphoid.',
      svgId: 'tree', stepId: 'st-hema',
      imgs: [{ src: A + 'fig_tree.jpg', cap: 'رسم Formation of Blood cells من الشريحة 12' }, { src: A + 'slide11.jpg', cap: 'شريحة 11' }] },

    { id: 'c-rbc', title: 'كريات الدم الحمراء RBCs', badges: [B('red', 'مهم جداً'), B('red', 'فخ اختبار')],
      body: `<ul>
        <li>شكلها <b>biconcave disks</b>.</li>
        <li>قطرها <b>6–8 micrometers</b>.</li>
        <li><b>Most abundant cell</b> في الدم: 4 – 6 million لكل microliter.</li>
        <li>الناضجة <b>do NOT have a nucleus</b>.</li>
        <li>فيها ${T('Hemoglobin','هيموجلوبن')} (iron protein): يحمل O₂ من الرئتين لبقية الجسم، وCO₂ يرتبط بالـ RBC ويُنقل للرئتين ليُزفر.</li>
        <li>العمر: <b>~120 days</b>.</li></ul>`,
      analogy: 'الشكل القرصي المقعّر = دونات: مساحة سطح أكبر لتبادل الغاز. والـ Hemoglobin = ركّاب التاكسي الذين يحملون O₂.',
      trap: 'Most abundant cell = RBC. أما WBCs فـ lowest numbers. وRBCs ما فيها nucleus بعكس WBCs.',
      svgId: 'rbc', stepId: 'st-o2',
      imgs: [{ src: A + 'fig_rbc_photos.jpg', cap: 'صور RBCs (شريحة 14)' }, { src: A + 'fig_o2.jpg', cap: 'ارتباط الأكسجين بالهيموجلوبين: at lung ← at tissue (شريحة 15)' }] },

    { id: 'c-wbc', title: 'كريات الدم البيضاء WBCs', badges: [B('red', 'مهم جداً'), B('red', 'فخ اختبار')],
      body: `<ul>
        <li>الشكل يعتمد على نوع الخلية.</li>
        <li>الحجم <b>8–20 micrometers</b> — <b>Largest sized</b> blood cells.</li>
        <li><b>Lowest numbers</b>: 4,500 – 11,000 لكل microliter.</li>
        <li><b>Contain nuclei</b>.</li>
        <li>Immunity: الخلايا الرئيسية للجهاز المناعي، تحارب الأمراض و foreign invaders، وبعضها يُنتج antibodies (Plasma cells / active B cells).</li>
        <li>العمر: من <b>24 hours</b> إلى سنوات.</li>
        <li>تتكوّن في الـ bone marrow وبعضها في lymph glands.</li></ul>
        <h4>الأنواع (من شريحة 17)</h4>
        <ul><li>${T('Neutrophils','نيوترُفلز')} (54–62%) — أكثر WBCs عدداً، تدافع ضد البكتيريا.</li>
        <li>${T('Eosinophils','إيوزينوفلز')} (1–3%) ← Parasitic infection.</li>
        <li>${T('Basophils','بيزوفلز')} (&lt;1%) ← Allergy.</li>
        <li>${T('Monocytes','مونوسايتس')} (3–9%) ← تنتقل to tissue ← <b>Macrophage</b> (phagocytosis).</li>
        <li>${T('Lymphocytes','ليمفوسايتس')} (25–33%) ← <b>B</b> و <b>T</b>.</li></ul>`,
      analogy: 'WBCs = جيش: Neutrophils جنود الخطوط الأمامية، Macrophages عمّال التنظيف، B cells مصانع الأسلحة (antibodies)، T cells قوة الضربة.',
      trap: 'RBC أكثر عدداً لكن WBC أكبر حجماً وأقل عدداً. Eosinophils = parasites، Basophils = allergy.',
      svgId: 'wbc', stepId: 'st-imm',
      imgs: [{ src: A + 'fig_wbc.jpg', cap: 'Types of WBCs (شريحة 17) — بملاحظات المحاضر' }, { src: A + 'photo_wbc.jpg', cap: 'صورة WBCs بالمجهر الإلكتروني' }] },

    { id: 'c-plasma', title: 'البلازما Plasma', badges: [B('orange', 'متوسط')],
      body: `<p>Plasma is made of:</p><ul><li><b>90% water</b></li><li><b>10% proteins</b></li><li>lipids · carbohydrates · amino acids · antibodies · hormones</li><li>electrolytes (Na⁺, K⁺, Cl⁻…)</li><li>ions, salt &amp; water</li></ul>`,
      trap: 'الشريحة 18 تقول water 90% / proteins 10%؛ ورسم شريحة 6 يقول 92% / 7%. الفكرة: ماء ≈ 90% وبروتينات ≈ 7–10%.',
      imgs: [{ src: A + 'fig_plasma.jpg', cap: 'تركيب Plasma (شريحة 18): Plasma 55% ← Buffy coat ~1% ← RBCs 45%' }] },

    { id: 'c-pp', title: 'بروتينات البلازما Plasma Proteins', badges: [B('red', 'مهم جداً')],
      body: `<h4>${T('Albumins','ألبيومنز')}</h4><ul><li><b>Most abundant</b> plasma protein.</li><li>Carrier تنقل الجزيئات في الدورة.</li><li>Important <b>blood buffer</b>.</li><li>تحافظ على <b>osmotic pressure</b> للدم.</li></ul>
        <h4>${T('Globulins','جلوبيولنز')}</h4><ul><li><b>Second most abundant</b>.</li><li>Alpha &amp; Beta globulins: دورها في <b>transport</b>.</li><li>Gamma globulins = <b>immunoglobulins</b> (الأجسام المضادة: IgG, IgA, IgD, IgE) ← immunity.</li></ul>
        <h4>Clotting proteins</h4><ul><li>${T('Fibrinogen','فايبرينوجن')}</li><li>${T('Prothrombin','بروثرومبن')}</li></ul>`,
      analogy: 'Albumin = حافلة النقل الكبيرة وإسفنجة الماء داخل الأوعية. Globulin = الأمن (gamma). Fibrinogen = خيوط الشبكة الجاهزة.',
      trap: 'Albumin = الأكثر + osmotic pressure. Gamma globulins = antibodies وليس alpha/beta.',
      imgs: [{ src: A + 'slide19.jpg', cap: 'شريحة Plasma Proteins' }] },

    { id: 'c-serum', title: 'المصل Serum', badges: [B('red', 'فخ اختبار')],
      body: `<ul><li>السائل الصافي الذي يبقى بعد إزالة خلايا الدم و clotting proteins.</li>
        <li><b>SERUM = Blood (–) Clotting proteins</b></li>
        <li>Serum is Blood minus the clotting proteins.</li></ul>`,
      analogy: 'Plasma مثل عصير كامل، Serum هو نفس العصير بعد نزع "الغِراء" (Fibrinogen/Prothrombin).',
      trap: 'الفرق الوحيد بين Plasma و Serum: Serum لا يحتوي clotting proteins (Fibrinogen, Prothrombin).',
      stepId: 'st-serum',
      imgs: [{ src: A + 'slide20.jpg', cap: 'شريحة SERUM' }] }
  ]
};
window.__L1 = L;
})();
