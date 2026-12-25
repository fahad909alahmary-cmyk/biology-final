// الدرس 1 — الجزء 3: Flashcards + الاختبار + الزبدة (ثم تسجيل الدرس)
(function () {
const L = window.__L1;
const F = (en, pron, ar, fn) => ({ en, pron, ar, fn });

L.flashcards = [
 F('Blood','بلَد','الدم','النسيج الضام السائل الوحيد؛ 5 لتر و8% من وزن الجسم.'),
 F('Plasma','بلازما','البلازما','الـ matrix السائل غير الحي (55%): ماء ~90% وبروتينات وأملاح وهرمونات ومغذيات.'),
 F('Formed elements','فورمد إليمنتس','العناصر المتكوّنة','45% من الدم: RBCs وWBCs وPlatelets.'),
 F('Erythrocytes (RBCs)','إيريثروسايتس','كريات الدم الحمراء','تنقل O₂؛ biconcave؛ بدون nucleus؛ 6–8 µm؛ عمرها 120 يوم.'),
 F('Leukocytes (WBCs)','ليوكوسايتس','كريات الدم البيضاء','Immunity؛ 8–20 µm؛ أكبر الخلايا وأقلها عدداً؛ فيها nucleus.'),
 F('Thrombocytes (Platelets)','ثرومبوسايتس / بليتليتس','الصفائح الدموية','Blood clotting؛ تنشأ من Megakaryocyte؛ تجلس في الـ buffy coat.'),
 F('Hemoglobin (Hb)','هيموجلوبين','الهيموجلوبين','Iron protein داخل RBC يحمل O₂ من الرئتين ← الأنسجة (Hb-O₂).'),
 F('Biconcave disc','بايكونكيف ديسك','قرص مقعّر الوجهين','شكل الـ RBC.'),
 F('Hematopoiesis','هيماتوبويسيس','تكوّن الدم','تكوين وتطور خلايا الدم؛ في الـ bone marrow عند البالغين.'),
 F('Bone marrow','بون مارو','نخاع العظم','مكان إنتاج خلايا الدم عند البالغين (وWBCs بعضها في lymphatic tissue).'),
 F('Hematopoietic stem cell','هيماتوبويتك ستِم سيل','الخلية الجذعية المكوّنة للدم','Multipotential (Hemocytoblast)؛ منها تأتي كل خلايا الدم.'),
 F('Common myeloid progenitor','كومن مايلويد بروجينيتر','السلف النخاعي','يعطي Megakaryocyte, Erythrocyte, Mast cell, Myeloblast.'),
 F('Common lymphoid progenitor','كومن ليمفويد بروجينيتر','السلف اللمفي','يعطي Small lymphocyte (B, T) وNK cell.'),
 F('Megakaryocyte','ميجاكاريوسايت','الخلية النواء','خلية عملاقة تعطي Thrombocytes (Platelets).'),
 F('Myeloblast','مايلوبلاست','الأرومة النخاعية','تعطي Basophil, Neutrophil, Eosinophil وMonocyte.'),
 F('Granulocytes','جرانيولوسايتس','الخلايا المحببة','Basophil + Neutrophil + Eosinophil.'),
 F('Neutrophils','نيوترُفلز','العدلات','54–62%؛ الأكثر عدداً بين WBCs؛ ضد البكتيريا.'),
 F('Eosinophils','إيوزينوفلز','الحمضات','1–3%؛ Parasitic infection.'),
 F('Basophils','بيزوفلز','القعدات','<1%؛ Allergy.'),
 F('Monocytes','مونوسايتس','الوحيدات','3–9%؛ تنتقل to tissue وتصير Macrophage.'),
 F('Lymphocytes','ليمفوسايتس','اللمفاويات','25–33%؛ B و T (و NK).'),
 F('Macrophage','ماكروفيج','البلعم الكبير','في الأنسجة؛ وظيفته phagocytosis.'),
 F('Phagocytosis','فاجوسايتوسيس','البلعمة','ابتلاع الميكروبات والغزاة بواسطة الخلايا مثل Macrophage.'),
 F('Plasma cell','بلازما سيل','الخلية البلازمية','تنشأ من B cell المنشطة؛ تنتج Antibodies.'),
 F('Antibodies (Immunoglobulins)','أنتي بودييز / إيميونوجلوبيولنز','الأجسام المضادة','Gamma globulins: IgG, IgA, IgD, IgE ← immunity.'),
 F('Natural killer (NK) cell','ناتشورال كيلر','الخلية القاتلة الطبيعية','Large granular lymphocyte من الـ lymphoid.'),
 F('Albumins','ألبيومنز','الألبومين','Most abundant plasma protein؛ carrier؛ buffer؛ osmotic pressure.'),
 F('Globulins','جلوبيولنز','الجلوبيولين','Second most abundant؛ α, β ← transport؛ γ ← immunity.'),
 F('Fibrinogen','فايبرينوجن','الفايبرينوجين','Clotting protein ← يتحول إلى Fibrin.'),
 F('Prothrombin','بروثرومبن','البروثرومبين','Clotting protein.'),
 F('Serum','سيروم','المصل','Blood (–) Clotting proteins.'),
 F('Osmotic pressure','أوزموتيك بريشر','الضغط الأسموزي','تحافظ عليه Albumins ← يحفظ fluid volume.'),
 F('Buffer','بَفر','محلول منظّم','يحافظ على pH الدم 7.35–7.45؛ Albumin من البفرات.'),
 F('Centrifuge','سنتريفيوج','جهاز الطرد المركزي','يفصل الدم إلى Plasma / Buffy coat / RBCs.'),
 F('Buffy coat','بَفي كوت','الطبقة الرقيقة','WBCs & Platelets (~1%).'),
 F('Viscosity','فيسكوسيتي','اللزوجة','الدم لزج opaque بسبب RBCs.'),
 F('Electrolytes','إلكتروليتس','الشوارد','Na⁺ · K⁺ · Cl⁻ في plasma.'),
 F('Distribution (Transports)','ديستريبيوشن','النقل','Gases, wastes, nutrients, hormones.')
];

// الاختبار: كل خيار = [النص, سبب (للصحيح: لماذا صح — للخاطئ: لماذا خطأ)]
const Q = (q, o, a, extra) => Object.assign({ q, o, a }, extra || {});
L.quiz = [
 Q('ما نسبة الـ plasma من حجم الدم؟', [['45%','هذه نسبة الـ formed elements.'],['55%','صح: plasma 55% و formed elements 45%.'],['8%','8% هي نسبة الدم من وزن الجسم.'],['99%','99% ذُكرت لنسبة RBCs من الخلايا وليس للـ plasma.']], 1),
 Q('أي عبارة عن الدم صحيحة؟', [['نسيج ضام سائل matrix غير حي','صح: Blood هو الـ only liquid tissue وmatrix غير حي (plasma).'],['نسيج عضلي','الدم نسيج ضام.'],['matrix حي فيه خلايا ثابتة','الـ matrix سائل غير حي والخلايا معلّقة.'],['يمثل 45% من وزن الجسم','يمثل حوالي 8% فقط.']], 0),
 Q('ما مدى الـ pH الطبيعي للدم؟', [['6.35–6.45','أقل من الطبيعي (حامضي).'],['7.35–7.45','صح: ≈ 7.4.'],['8.35–8.45','قلوي جداً.'],['7.0 بالضبط','pH الدم 7.35–7.45 وليس 7.0.']], 1),
 Q('الدم Scarlet red يعني:', [['Poor-oxygen','هذا Dark red.'],['High-oxygen','صح: Scarlet red = high-oxygen.'],['Lack of RBCs','لا علاقة له بنقص RBCs.'],['زيادة الـ plasma','اللون سببه الأكسجين.']], 1),
 Q('أي خلية هي الأكثر عدداً في الدم؟', [['RBCs','صح: 4–6 million/µL.'],['WBCs','WBCs هي الأقل عدداً.'],['Platelets','أقل بكثير من RBCs.'],['Neutrophils','أكثر WBCs لكنها ليست الأكثر في الدم.']], 0),
 Q('ما خصائص RBCs الناضجة؟', [['Biconcave وبدون nucleus','صح.'],['Spherical وبها nucleus','لا؛ قرصية مقعّرة وبدون nucleus.'],['8–20 µm وتحتوي nucleus','هذا وصف WBCs.'],['تنتج antibodies','هذه وظيفة Plasma cells.']], 0),
 Q('أين يوجد Hemoglobin؟', [['Plasma','Hb داخل RBC.'],['WBCs','لا يوجد فيها.'],['RBCs','صح: iron protein داخل RBC.'],['Platelets','Platelets تشارك في clotting.']], 2),
 Q('متوسط عمر RBC:', [['24 hours','هذا أقل عمر لبعض WBCs.'],['7 days','ليس عمر RBC.'],['120 days','صح.'],['several years','بعض WBCs قد تعيش سنوات.']], 2),
 Q('أي خلية هي الأكبر حجماً والأقل عدداً؟', [['RBCs','أصغر وأكثر عدداً.'],['WBCs','صح: 8–20 µm و4,500–11,000.'],['Platelets','أصغر خلايا الدم.'],['Plasma cells فقط','ليست التصنيف الرئيس.']], 1),
 Q('أي نوع من WBCs ترتبط بـ Parasitic infection؟', [['Basophils','ترتبط بالحساسية Allergy.'],['Neutrophils','ضد البكتيريا.'],['Eosinophils','صح.'],['Monocytes','تتحول إلى Macrophage.']], 2),
 Q('Basophils ترتبط بـ:', [['Allergy','صح.'],['Parasites','هذه Eosinophils.'],['Antibodies','هذه Plasma cells.'],['O₂ transport','هذه RBC.']], 0),
 Q('الـ Monocyte عند انتقاله to tissue يصبح:', [['Plasma cell','تأتي من B cell.'],['Macrophage','صح: يقوم بـ phagocytosis.'],['Megakaryocyte','سلف الصفائح.'],['Basophil','Granulocyte مختلف.']], 1),
 Q('أي نوع من WBCs يمثل 54–62%؟', [['Lymphocytes','25–33%.'],['Monocytes','3–9%.'],['Neutrophils','صح.'],['Eosinophils','1–3%.']], 2),
 Q('الخلية التي تنتج antibodies:', [['Plasma cell','صح: من B lymphocyte المنشطة.'],['Erythrocyte','تنقل O₂.'],['Platelet','clotting.'],['Mast cell','ليست منتجة للأجسام المضادة هنا.']], 0),
 Q('الخلية الأم لجميع خلايا الدم:', [['Myeloblast','يعطي Granulocytes وMonocyte فقط.'],['Hematopoietic stem cell','صح: Multipotential.'],['Plasma cell','نهاية مسار B cell.'],['Macrophage','خلية نهائية.']], 1),
 Q('Megakaryocyte ينتج:', [['RBCs','من Erythrocyte lineage.'],['Platelets (Thrombocytes)','صح.'],['Monocytes','من Myeloblast.'],['NK cells','من Lymphoid.']], 1),
 Q('أي مما يلي يتبع الـ Common lymphoid progenitor؟', [['Erythrocyte','Myeloid.'],['Mast cell','Myeloid.'],['NK cell','صح.'],['Megakaryocyte','Myeloid.']], 2),
 Q('أي من المغذيات التالية مطلوب لتكوّن RBCs وHb؟', [['Iron, Folic acid, Vitamin B12','صح.'],['Vitamin C فقط','غير مذكور في المحاضرة.'],['Sodium only','ليس مغذياً للتكوين.'],['Calcium فقط','ليس من الأمثلة المذكورة.']], 0),
 Q('أكثر بروتين وفرة في البلازما:', [['Globulin','ثاني أكثر وفرة.'],['Fibrinogen','Clotting protein.'],['Albumin','صح.'],['Prothrombin','Clotting protein.']], 2),
 Q('أي بروتين يحافظ على الـ osmotic pressure؟', [['Albumin','صح.'],['Gamma globulin','Immunity.'],['Fibrinogen','Clotting.'],['Alpha globulin','Transport.']], 0),
 Q('Gamma globulins هي:', [['Immunoglobulins (antibodies)','صح.'],['Clotting proteins','هذه Fibrinogen وProthrombin.'],['Transport فقط','Alpha وBeta.'],['Hormones','ليست هرمونات.']], 0),
 Q('Serum =', [['Plasma + clotting proteins','هذا يقارب Plasma.'],['Blood (–) Clotting proteins','صح.'],['Blood + Platelets','غير صحيح.'],['Formed elements فقط','هذه الخلايا.']], 1),
 Q('أي مكوّن يوجد في Plasma ولا يوجد في Serum؟', [['Albumin','موجود في كليهما.'],['Fibrinogen','صح.'],['Water','موجود في كليهما.'],['Electrolytes','موجودة في كليهما.']], 1),
 Q('أي مما يلي ليس من وظائف الدم؟', [['Transportation','وظيفة.'],['Regulation','وظيفة.'],['Immunity','وظيفة.'],['Synthesis of bile','ليس وظيفة للدم (الكبد).']], 3),
 Q('Platelets وظيفتها:', [['O₂ transport','RBC.'],['Immunity','WBC.'],['Blood clotting','صح.'],['Maintaining pH فقط','بفر وبروتينات.']], 2),
 // أسئلة رسومات (تظهر رسمة بدون مسميات ويُضاء الجزء المطلوب)
 Q('الجزء المضاء في الرسم هو:', [['Plasma','هذه الطبقة العليا.'],['Buffy coat','صح: WBCs & Platelets (~1%).'],['RBCs','الطبقة السفلى.'],['Serum','لا يظهر في الأنبوب.']], 1, { svg: { id: 'tube', part: 'buffy' } }),
 Q('الجزء المضاء في الأنبوب (الطبقة السفلى) هو:', [['Plasma','الطبقة العليا.'],['Buffy coat','طبقة رقيقة بالوسط.'],['RBCs (45%)','صح.'],['Serum','ليس في الرسم.']], 2, { svg: { id: 'tube', part: 'rbcs' } }),
 Q('ما اسم الشكل المضاء في الرسم؟', [['Biconcave disc','صح.'],['Spherical cell','الشكل ليس كروياً.'],['Granulocyte','نوع من WBCs.'],['Megakaryocyte','خلية ضخمة.']], 0, { svg: { id: 'rbc', part: 'biconcave' } }),
 Q('المنطقة المنقطة داخل الـ RBC تشير إلى:', [['Hemoglobin','الدوائر الداكنة.'],['Oxygen','النقاط الزرقاء.'],['Absence of nucleus','صح.'],['Platelet','ليست في الـ RBC.']], 2, { svg: { id: 'rbc', part: 'nonucleus' } }),
 Q('الخلية المضاءة (نواة كلوية وأكبر WBC) هي:', [['Monocyte','صح.'],['Lymphocyte','نواة مستديرة كبيرة.'],['Basophil','حبيبات داكنة.'],['Neutrophil','نواة متعددة الفصوص.']], 0, { svg: { id: 'wbc', part: 'mono' } }),
 Q('الخلية المضاءة بحبيبات حمراء ونواة ثنائية الفص:', [['Eosinophil','صح: Parasitic infection.'],['Basophil','حبيبات زرقاء.'],['Neutrophil','متعددة الفصوص.'],['Lymphocyte','نواة مستديرة.']], 0, { svg: { id: 'wbc', part: 'eos' } }),
 Q('العنصر المضاء في رسم الجلطة هو:', [['Platelets','صح.'],['Fibrin','الشبكة.'],['RBCs','الدوائر الحمراء.'],['Fibrinogen','العصي الذائبة.']], 0, { svg: { id: 'clot', part: 'platelets' } }),
 Q('الشبكة المضاءة في رسم الجلطة هي:', [['Fibrin','صح: ناتجة من Fibrinogen.'],['Albumin','بروتين transport/osmotic.'],['Globulin','Immunity.'],['Serum','ليست شبكة.']], 0, { svg: { id: 'clot', part: 'fibrin' } }),
 Q('الخلية المضاءة في شجرة تكوّن الدم (قرب الـ Myeloblast) والتي تتحول لـ Macrophage:', [['Monocyte','صح.'],['Basophil','Granulocyte.'],['Plasma cell','من B.'],['NK cell','من Lymphoid.']], 0, { svg: { id: 'tree', part: 'mono' } })
];

L.summary = {
  bullets: [
    'Blood = <b>the only liquid tissue</b>، 5 L، 8% من وزن الجسم، connective tissue متخصص (matrix غير حي).',
    'pH <b>7.35–7.45</b> (≈7.4). Scarlet = high-O₂، Dark red = poor-O₂. لزوجة بسبب RBCs.',
    'Plasma <b>55%</b> + Formed elements <b>45%</b> (RBCs → O₂ · WBCs → immunity · Platelets → clotting).',
    'الوظائف: <b>Distribution</b> (gases, wastes, nutrients, hormones) · <b>Regulation</b> (temp, pH, fluid volume) · <b>Protection</b> (clotting + immunity).',
    'Hematopoiesis في bone marrow؛ يحتاج <b>Iron + Folic acid + B12</b>؛ كل الخلايا من Hematopoietic stem cell ← Myeloid أو Lymphoid.',
    'RBC: biconcave، 6–8 µm، لا nucleus، Hb، 120 يوم، الأكثر عدداً (4–6 million/µL).',
    'WBC: 8–20 µm، فيها nucleus، الأكبر والأقل عدداً (4,500–11,000)، تعيش 24 ساعة ← سنوات.',
    'Neutrophils 54–62% (بكتيريا) · Eosinophils 1–3% (parasites) · Basophils &lt;1% (allergy) · Monocytes 3–9% (→ Macrophage) · Lymphocytes 25–33% (B, T).',
    'Platelets (Thrombocytes) من Megakaryocyte ← Clotting مع Fibrinogen → Fibrin.',
    'Plasma proteins: <b>Albumin</b> (الأكثر، osmotic pressure، buffer، carrier) · <b>Globulins</b> (α β transport، γ = antibodies) · <b>Clotting</b> (Fibrinogen, Prothrombin).',
    '<b>Serum = Blood – clotting proteins</b>.'
  ],
  traps: [
    'Scarlet ≠ poor oxygen!',
    'RBC بلا nucleus، WBC بها nucleus.',
    'RBC الأكثر عدداً، WBC الأكبر والأقل.',
    'Eosinophils = parasites، Basophils = allergy.',
    'Albumin = الأكثر وفرة؛ Gamma globulins = antibodies.',
    'Serum لا يحتوي clotting proteins؛ Plasma يحتويها.'
  ],
  numbers: [['5 L','حجم الدم'],['8%','من وزن الجسم'],['55% / 45%','Plasma / Formed'],['7.35–7.45','pH'],['6–8 µm','RBC'],['4–6 million','RBC/µL'],['120 days','عمر RBC'],['8–20 µm','WBC'],['4,500–11,000','WBC/µL']]
};

window.registerLesson(L);
})();
