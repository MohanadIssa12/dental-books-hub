/* ==========================================================
   مختصر طب الأسنان — قاعدة بيانات الكتب العلمية المبسّطة
   كل كتاب مختار بعناية ليكون سهل الفهم، مختصراً، وموثوقاً علمياً
   ========================================================== */

const SPECIALTIES = [
  {
    id: "all",
    name: "الكل",
    en: "All Specialties",
    icon: "grid",
    desc: "جميع الكتب المبسّطة في كافة مجالات طب الأسنان.",
    focus: ["مبسّطة ومختصرة", "موثوقة علمياً", "تغطية شاملة"]
  },
  {
    id: "implants",
    name: "زراعة الأسنان",
    en: "Implant Dentistry",
    icon: "implant",
    colors: ["#0e7490", "#0c4a6e"],
    featured: true,
    starterBookId: "implant-at-a-glance",
    desc: "أفضل الكتب المبسّطة لتعلّم الزراعة من الصفر: تخطيط الحالة، الجراحة خطوة بخطوة، والتركيبات فوق الزرعات بدون تعقيد أكاديمي.",
    focus: ["التشخيص وCBCT", "وضع الزرعة خطوة بخطوة", "التركيبات والـ Abutments", "تجنب المضاعفات"],
    roadmap: [
      { step: "1", title: "الفهم البصري السريع", bookId: "implant-at-a-glance", note: "خذ الصورة الكاملة للمجال في صفحات مصوّرة." },
      { step: "2", title: "أول خطوة في الجراحة", bookId: "garg-implant-practical", note: "لغة سهلة بدون مصطلحات معقدة + قوائم أدوات جاهزة." },
      { step: "3", title: "التركيبات والحالات العملية", bookId: "drago-implant-restorations", note: "خطوات الطبعات واختيار القطع والتعويض النهائي." }
    ]
  },
  {
    id: "general",
    name: "شامل وطوارئ",
    en: "General & Emergencies",
    icon: "shield",
    colors: ["#0f766e", "#115e59"],
    starterBookId: "oxford-clinical-dentistry",
    desc: "أدلة الجيب والمراجع السريعة التي تغطي كل العيادة والطوارئ في مكان واحد.",
    focus: ["الفحص والتشخيص", "الطوارئ الطبية", "جرعات الأدوية"]
  },
  {
    id: "anatomy",
    name: "تشريح الأسنان",
    en: "Dental Anatomy",
    icon: "tooth",
    colors: ["#0369a1", "#0c4a6e"],
    starterBookId: "phulari-dental-anatomy",
    desc: "مورفولوجيا الأسنان والإطباق بجداول مقارنة ورسوم ثلاثية الأبعاد سهلة الحفظ.",
    focus: ["معالم كل سن", "النحت (Carving)", "الإطباق الأساسي"]
  },
  {
    id: "histology",
    name: "الأنسجة والأجنة",
    en: "Oral Histology",
    icon: "microscope",
    colors: ["#6d28d9", "#4c1d95"],
    starterBookId: "chatterjee-oral-histology",
    desc: "مراحل تكوّن السن وطبقات المينا والعاج واللثة برسوم تخطيطية واضحة.",
    focus: ["مراحل التكوّن", "المينا والعاج", "أسئلة MCQs"]
  },
  {
    id: "pathology",
    name: "الأمراض والتشخيص",
    en: "Oral Pathology & Medicine",
    icon: "search",
    colors: ["#be123c", "#881337"],
    starterBookId: "oral-med-path-glance",
    desc: "تعرّف على الآفات الفموية بسرعة بالصور الإكلينيكية والتشخيص التفريقي المختصر.",
    focus: ["الآفات البيضاء والحمراء", "التشخيص التفريقي", "صور إكلينيكية"]
  },
  {
    id: "operative",
    name: "العلاج التحفظي",
    en: "Operative Dentistry",
    icon: "sparkles",
    colors: ["#0d9488", "#155e75"],
    starterBookId: "preclinical-skills-glance",
    desc: "تحضير التجاويف والعزل والحشوات التجميلية بخطوات عملية بدون حشو.",
    focus: ["تحضير التجاويف", "الكمبوزيت والـ Bonding", "العزل بالمطاط"]
  },
  {
    id: "endo",
    name: "علاج الجذور",
    en: "Endodontics",
    icon: "zap",
    colors: ["#c2410c", "#9a3412"],
    starterBookId: "gopikrishna-preclinical-endo",
    desc: "من فتح العصب وتنظيف القنوات إلى الحشو والطوارئ ببروتوكولات واضحة.",
    focus: ["Access Cavity", "تشكيل القنوات", "حشو الجذور"]
  },
  {
    id: "prostho",
    name: "التركيبات",
    en: "Prosthodontics",
    icon: "crown",
    colors: ["#1d4ed8", "#1e3a8a"],
    starterBookId: "prosthodontics-at-a-glance",
    desc: "التيجان والجسور والأطقم برسوم هندسية وتصميم بصري يزيل أي تعقيد.",
    focus: ["التيجان والجسور", "خطوط الإنهاء", "الطبعات"]
  },
  {
    id: "perio",
    name: "أمراض اللثة",
    en: "Periodontics",
    icon: "heart",
    colors: ["#047857", "#064e3b"],
    starterBookId: "perio-at-a-glance",
    desc: "تصنيفات أمراض اللثة والتنظيف والجراحة في ملخصات سريعة وجداول منظمة.",
    focus: ["التصنيفات الحديثة", "أدوات التنظيف", "جراحة اللثة"]
  },
  {
    id: "surgery",
    name: "جراحة الفم",
    en: "Oral Surgery",
    icon: "activity",
    colors: ["#b91c1c", "#7f1d1d"],
    starterBookId: "oxford-oral-surgery",
    desc: "الخلع والغرز والأمراض المزمنة والتعامل الآمن مع المضاعفات الجراحية.",
    focus: ["الخلع البسيط والجراحي", "إدارة المضاعفات", "قوائم أمان"]
  },
  {
    id: "anesthesia",
    name: "التخدير والأدوية",
    en: "Local Anesthesia & Pharm",
    icon: "syringe",
    colors: ["#a16207", "#713f12"],
    starterBookId: "malamed-local-anesthesia",
    desc: "تقنيات الحقن الموضعي وجداول الجرعات القصوى والمضادات والمسكنات.",
    focus: ["تقنيات الحقن", "حساب الجرعات", "التداخلات الدوائية"]
  },
  {
    id: "ortho",
    name: "تقويم الأسنان",
    en: "Orthodontics",
    icon: "sliders",
    colors: ["#0284c7", "#1e40af"],
    starterBookId: "ortho-at-a-glance",
    desc: "أساسيات حركة الأسنان والتشخيص والأجهزة التقويمية بلغة سلسة وواضحة.",
    focus: ["تصنيف Angle", "تحليل الأشعة", "الأجهزة الثابتة والمتحركة"]
  },
  {
    id: "pediatric",
    name: "طب أسنان الأطفال",
    en: "Pediatric Dentistry",
    icon: "smile",
    colors: ["#db2777", "#9d174d"],
    starterBookId: "cameron-pediatric",
    desc: "بروتوكولات عيادة الأطفال وإدارة السلوك والصدمات وعلاج العصب اللبني.",
    focus: ["إدارة السلوك", "علاج عصب الأطفال", "إصابات الأسنان"]
  },
  {
    id: "radiology",
    name: "أشعة الأسنان",
    en: "Oral Radiology",
    icon: "scan",
    colors: ["#334155", "#0f172a"],
    starterBookId: "whaites-radiology",
    desc: "زوايا التصوير وقراءة الأشعة البانورامية والـ Periapical برسوم تبسيطية.",
    focus: ["تقنيات التصوير", "قراءة الأشعة", "تفسير الآفات"]
  },
  {
    id: "materials",
    name: "المواد السنية",
    en: "Dental Materials",
    icon: "layers",
    colors: ["#4f46e5", "#312e81"],
    starterBookId: "dental-materials-glance",
    desc: "خواص واستخدامات المواد السنية في جداول مقارنة بعيداً عن ملل الكيمياء.",
    focus: ["السيمنتات والراتنج", "السيراميك والمعادن", "مقارنات عملية"]
  }
];

const FORMAT_LABELS = {
  visual: "مصوّر ومخططات",
  pocket: "كتيّب جيب عملي",
  clinical: "خطوات إكلينيكية",
  exam: "مراجعة سريعة وامتحانات"
};

const BOOKS = [
  /* ===== 1. شامل وطوارئ ===== */
  {
    id: "oxford-clinical-dentistry",
    title: "Oxford Handbook of Clinical Dentistry",
    arTitle: "كتيّب أكسفورد الإكلينيكي لطب الأسنان",
    author: "Bethany Rushworth & Anastasios Kanatas",
    publisher: "Oxford University Press",
    specialty: "general",
    format: "pocket",
    simplicity: 5,
    bestFor: "العيادة والامتياز والمراجعة اليومية",
    replaces: "موسوعات طب الأسنان المتفرقة",
    summary: "أشهر كتاب جيب في العالم؛ يعرض كل موضوع في صفحة واحدة بنقاط سريعة وواضحة جداً، من الفحص والطوارئ حتى الجراحة والتركيبات.",
    highlights: [
      "كل موضوع في صفحة واحدة (صفحة للعلم وصفحة للعمل) بلا إطالة.",
      "يشمل الطوارئ الطبية، جرعات الأدوية، والبروتوكولات اليومية.",
      "حجم عملي مثالي ليبقى معك في جيب البالطو أو الموبايل."
    ]
  },
  {
    id: "dentistry-at-a-glance",
    title: "Dentistry at a Glance",
    arTitle: "طب الأسنان في لمحة سريعة",
    author: "Elizabeth Kay",
    publisher: "Wiley-Blackwell",
    specialty: "general",
    format: "visual",
    simplicity: 5,
    bestFor: "طلاب السنوات الأولى وبناء الصورة الكاملة",
    replaces: "مقدمات طب الأسنان النظرية الطويلة",
    summary: "يمنحك نظرة شاملة ومصوّرة على عالم طب الأسنان بالكامل في صفحات مزدوجة خفيفة وسهلة الحفظ.",
    highlights: [
      "صفحة رسوم ومخططات مقابل صفحة نص مختصر ومباشر.",
      "يربط بين كل التخصصات لتفهم المسار العلاجي للمريض بسرعة.",
      "ممتاز للمراجعة قبل المقابلات والامتحانات الشفوية."
    ]
  },
  {
    id: "master-dentistry-1",
    title: "Master Dentistry (Vol. 1): Oral Surgery, Radiology, Pathology & Medicine",
    arTitle: "ماستر دنتستري — الجزء الأول",
    author: "Paul Coulthard et al.",
    publisher: "Elsevier",
    specialty: "general",
    format: "exam",
    simplicity: 4,
    bestFor: "الامتحانات النهائية والمعادلات (ORE / MJDF)",
    replaces: "4 كتب منفصلة للمراجعة",
    summary: "يجمع الجراحة والأشعة والأمراض والطب الفموي في ملخصات عالية التركيز مع أسئلة تقييم ذاتي بعد كل فصل.",
    highlights: [
      "يركّز على المعلومات عالية الأهمية للامتحانات فقط.",
      "يحتوي على أسئلة اختيار من متعدد (MCQs) وشرح مبسّط للإجابات.",
      "يوفر ساعات طويلة من تلخيص الكتب الضخمة."
    ]
  },
  {
    id: "master-dentistry-2",
    title: "Master Dentistry (Vol. 2): Restorative, Paediatric & Orthodontics",
    arTitle: "ماستر دنتستري — الجزء الثاني",
    author: "Peter Heasman et al.",
    publisher: "Elsevier",
    specialty: "general",
    format: "exam",
    simplicity: 4,
    bestFor: "امتحانات البكالوريوس والبورد",
    replaces: "مراجع التحفظي والأطفال والتقويم المطوّلة",
    summary: "نفس أسلوب الجزء الأول المبسّط، لكنه يركز على التحفظي والتركيبات وأسنان الأطفال والتقويم برسوم واضحة وأسئلة تدريبية.",
    highlights: [
      "مقسم إلى فصول قصيرة سهلة القراءة والمراجعة ليلة الامتحان.",
      "يضم ملخصات بصرية وصوراً إكلينيكية حقيقية.",
      "مثالي كخارطة طريق للمراجعة الشاملة."
    ]
  },

  /* ===== 2. تشريح الأسنان ===== */
  {
    id: "phulari-dental-anatomy",
    title: "Textbook of Dental Anatomy, Physiology and Occlusion",
    arTitle: "تشريح الأسنان والفسيولوجيا والإطباق المبسّط",
    author: "Rashmi G.S. Phulari",
    publisher: "Jaypee Brothers",
    specialty: "anatomy",
    format: "visual",
    simplicity: 5,
    bestFor: "طلاب سنة أولى وثانية أسنان",
    replaces: "Wheeler's Dental Anatomy (الطويل نسبياً)",
    summary: "يشرح شكل كل سن ومعالمه التشريحية والإطباق في جداول مقارنة واضحة ورسومات ملونة تجعل الحفظ أسهل بكثير.",
    highlights: [
      "جداول مقارنة مباشرة بين الأسنان المتشابهة (مثلاً العلوي والسفلي).",
      "أسلوب لغة بسيط ومباشر مناسب للطلاب العرب.",
      "ملخصات سريعة في نهاية كل فصل مع أسئلة امتحان."
    ]
  },
  {
    id: "dental-anatomy-riquieri",
    title: "Dental Anatomy and Morphology",
    arTitle: "أطلس تشريح ومورفولوجيا الأسنان",
    author: "Hilton Riquieri",
    publisher: "Quintessence Publishing",
    specialty: "anatomy",
    format: "visual",
    simplicity: 5,
    bestFor: "النحت (Carving) والحشوات التجميلية",
    replaces: "الشرح النصي المجرد لشكل الأسنان",
    summary: "كتاب بصري مذهل يعرض تضاريس الأسنان وخطوطها وزواياها بدقة عالية، فتشاهد الشكل وتفهمه فوراً بدل قراءة صفحات وصفية.",
    highlights: [
      "صور ثلاثية الأبعاد ورسومات فائقة الوضوح لكل سطح.",
      "مفيد جداً أثناء جلسات النحت بالشمع وبناء الحشوات.",
      "أقل نص ممكن وأكبر قدر من الإيضاح البصري."
    ]
  },

  /* ===== 3. الأنسجة والأجنة ===== */
  {
    id: "chatterjee-oral-histology",
    title: "Essentials of Oral Histology",
    arTitle: "أساسيات علم الأنسجة الفموية",
    author: "K. Chatterjee",
    publisher: "Jaypee Brothers",
    specialty: "histology",
    format: "exam",
    simplicity: 5,
    bestFor: "طلاب السنوات الأولى قبل الامتحان",
    replaces: "Orban's & Ten Cate's (الموسوعية)",
    summary: "يلخص مراحل تكوّن السن وطبقات المينا والعاج واللب واللثة في نقاط مرتبة ورسومات بسيطة سهلة الرسم في الامتحان.",
    highlights: [
      "مخططات تخطيطية بسيطة يمكنك إعادة رسمها بسهولة.",
      "يختصر تفاصيل المجهر المعقدة إلى نقاط أساسية واضحة.",
      "لغة سلسة وبدون استطراد أكاديمي ممل."
    ]
  },
  {
    id: "chandra-oral-histology",
    title: "Textbook of Dental and Oral Histology with Embryology & MCQs",
    arTitle: "أنسجة وأجنة الفم مع أسئلة اختيار من متعدد",
    author: "Satish Chandra",
    publisher: "Jaypee Brothers",
    specialty: "histology",
    format: "exam",
    simplicity: 4,
    bestFor: "المذاكرة السريعة وحل الأسئلة",
    replaces: "Ten Cate's Oral Histology",
    summary: "يجمع بين التبسيط الواضح للأنسجة والأجنة مع بنك أسئلة MCQs بعد كل وحدة لتثبيت المعلومة فوراً.",
    highlights: [
      "يقسم المعلومة إلى عناوين فرعية قصيرة ومنظمة.",
      "مناسب جداً للامتحانات العملية والنظرية.",
      "يضم مقارنات واضحة بين الأنسجة المختلفة."
    ]
  },

  /* ===== 4. الأمراض والتشخيص ===== */
  {
    id: "oral-med-path-glance",
    title: "Oral Medicine and Pathology at a Glance",
    arTitle: "الطب الفموي وأمراض الفم في لمحة",
    author: "C. Scully, O.P. de Almeida, J. Bagan, P.D. Dios & A. Mosqueda",
    publisher: "Wiley-Blackwell",
    specialty: "pathology",
    format: "visual",
    simplicity: 5,
    bestFor: "فهم الآفات الفموية والتشخيص السريع",
    replaces: "Shafer's / Neville's (ضخمة جداً)",
    summary: "يحوّل مئات أمراض الفم الصعبة إلى صفحات مصوّرة جذابة تلخص الأسباب والأعراض والتشخيص التفريقي في لمحة واحدة.",
    highlights: [
      "صور إكلينيكية حقيقية لكل مرض مع وصف مختصر جداً.",
      "يرتب الأمراض حسب المظهر (أبيض، أحمر، قرح، تورّم).",
      "أسرع طريقة لمراجعة مادة الـ Oral Pathology."
    ]
  },
  {
    id: "prabhu-oral-pathology",
    title: "Handbook of Oral Pathology and Oral Medicine",
    arTitle: "دليل أمراض الفم والطب الفموي",
    author: "S.R. Prabhu",
    publisher: "Wiley",
    specialty: "pathology",
    format: "clinical",
    simplicity: 4,
    bestFor: "الطلاب والأطباء الممارسين",
    replaces: "Neville's Oral & Maxillofacial Pathology",
    summary: "دليل عملي منظم يربط بين الصورة الإكلينيكية والأشعة والفحص المجهري بلغة واضحة خالية من التعقيد.",
    highlights: [
      "يعرض كل مرض بنفس القالب الثابت ليسهل تذكره.",
      "يشمل صوراً إكلينيكية وشعاعية ومجهرية في مكان واحد.",
      "مناسب للمراجعة السريعة قبل العيادة."
    ]
  },

  /* ===== 5. العلاج التحفظي ===== */
  {
    id: "preclinical-skills-glance",
    title: "Pre-Clinical Dental Skills at a Glance",
    arTitle: "مهارات ما قبل العيادة في لمحة",
    author: "James Field",
    publisher: "Wiley-Blackwell",
    specialty: "operative",
    format: "visual",
    simplicity: 5,
    bestFor: "طلاب الفانتوم (Pre-clinical) وبداية الحشوات",
    replaces: "الشروحات النظرية الطويلة لتحضير التجاويف",
    summary: "يشرح كيفية الإمساك بالأدوات وتحضير التجاويف والحشوات خطوة بخطوة برسوم توضيحية واضحة جداً.",
    highlights: [
      "مصمم خصيصاً لطلاب المعامل قبل التعامل مع المرضى.",
      "يتجنب السرد النظري ويركّز على التطبيق العملي.",
      "يوضح الأخطاء الشائعة وكيفية تجنبها."
    ]
  },
  {
    id: "garg-operative-dentistry",
    title: "Textbook of Operative Dentistry",
    arTitle: "العلاج التحفظي والحشوات بأسلوب مبسّط",
    author: "Nisha Garg & Amit Garg",
    publisher: "Jaypee Brothers",
    specialty: "operative",
    format: "clinical",
    simplicity: 4,
    bestFor: "الطلاب في مرحلة البكالوريوس",
    replaces: "Sturdevant's Art and Science of Operative Dentistry",
    summary: "النسخة الأسهل والأخف بكثير من المراجع الأمريكية الثقيلة؛ يقدم خطوات الحفر والحشو والعزل بنقاط واضحة وصور عملية.",
    highlights: [
      "صناديق ملخصة وخطوات مرقمة لكل إجراء.",
      "يغطي الكمبوزيت والأملغم والعزل والـ Bonding بوضوح.",
      "ممتاز للمذاكرة السريعة والامتحانات."
    ]
  },

  /* ===== 6. علاج الجذور ===== */
  {
    id: "gopikrishna-preclinical-endo",
    title: "Preclinical Manual of Conservative Dentistry and Endodontics",
    arTitle: "الدليل العملي للعلاج التحفظي وعلاج الجذور",
    author: "V. Gopikrishna",
    publisher: "Elsevier",
    specialty: "endo",
    format: "clinical",
    simplicity: 5,
    bestFor: "إتقان الـ Access Cavity وخطوات سحب العصب",
    replaces: "Cohen's Pathways & Ingle's Endodontics",
    summary: "واحد من أكثر الكتب المحبوبة بين الطلاب؛ يشرح تشريح القنوات وفتح العصب والحشو بخطوات مباشرة وصور متسلسلة بلا أي حشو.",
    highlights: [
      "بروتوكولات واضحة ومختصرة خطوة بخطوة.",
      "يركّز على شكل فتح العصب (Access Outline) لكل سن.",
      "يوفر عليك القراءة المطولة في Cohen's عند البداية."
    ]
  },
  {
    id: "garg-endodontics",
    title: "Textbook of Endodontics",
    arTitle: "علاج الجذور بأسلوب سلس ومنظم",
    author: "Nisha Garg & Amit Garg",
    publisher: "Jaypee Brothers",
    specialty: "endo",
    format: "exam",
    simplicity: 4,
    bestFor: "طلاب العيادات والامتحانات النظرية",
    replaces: "Ingle's Endodontics (أكثر من 1200 صفحة)",
    summary: "يلخص أساسيات الـ Endodontics من التشخيص حتى الحشو والطوارئ بصناديق معلومات وجداول مقارنة تسهل المذاكرة.",
    highlights: [
      "أسلوب نقاط واضحة وجداول لكل تصنيف وأداة.",
      "يدعم كل فصل برسوم توضيحية ملونة ومخططات.",
      "مناسب للامتحانات السريرية والنظرية."
    ]
  },
  {
    id: "torabinejad-endo",
    title: "Endodontics: Principles and Practice",
    arTitle: "مبادئ وممارسة علاج الجذور",
    author: "Mahmoud Torabinejad, Ashraf F. Fouad & Shahrokh Shabahang",
    publisher: "Elsevier",
    specialty: "endo",
    format: "clinical",
    simplicity: 4,
    bestFor: "الأطباء الجدد والامتياز",
    replaces: "Cohen's Pathways of the Pulp (الأكثر تعمقاً)",
    summary: "رغم دقته العلمية العالية، يُعد أكثر سلاسة ووضوحاً وتنظيماً من Cohen's لفهم المبادئ العملية لعلاج العصب.",
    highlights: [
      "تنظيم عصري وصور إكلينيكية وشعاعية ممتازة.",
      "يربط المبدأ العلمي بالتصرف داخل العيادة مباشرة.",
      "خطوة مثالية بعد الكتيّبات المختصرة."
    ]
  },

  /* ===== 7. التركيبات ===== */
  {
    id: "prosthodontics-at-a-glance",
    title: "Prosthodontics at a Glance",
    arTitle: "التركيبات الثابتة والمتحركة في لمحة",
    author: "Irfan Ahmad",
    publisher: "Wiley-Blackwell",
    specialty: "prostho",
    format: "visual",
    simplicity: 5,
    bestFor: "فهم التيجان والجسور والأطقم بسرعة",
    replaces: "Rosenstiel's & Zarb-Bolender (المطوّلة)",
    summary: "يختصر عالم التركيبات الثابتة والمتحركة بالكامل في صفحات مزدوجة غنية بالرسوم التوضيحية والخطوات المتسلسلة.",
    highlights: [
      "يغطي التشخيص، تحضير الأسنان، الطبعات، والتجميل.",
      "أسلوب بصري يزيل تعقيد مصطلحات الـ Prosthodontics.",
      "مفيد جداً للمراجعة السريعة قبل العيادة."
    ]
  },
  {
    id: "shillingburg-fixed-prostho",
    title: "Fundamentals of Fixed Prosthodontics",
    arTitle: "أساسيات التركيبات الثابتة",
    author: "Herbert T. Shillingburg et al.",
    publisher: "Quintessence Publishing",
    specialty: "prostho",
    format: "clinical",
    simplicity: 4,
    bestFor: "إتقان تحضير التيجان والجسور (Crown & Bridge)",
    replaces: "Rosenstiel's Contemporary Fixed Prosthodontics",
    summary: "أوضح مرجع كلاسيكي عملي للتركيبات الثابتة؛ رسوماته الخطية تجعلك تفهم زوايا التحضير والـ Margin في ثوانٍ.",
    highlights: [
      "رسومات هندسية دقيقة جداً لتحضير كل نوع تاج.",
      "يشرح السبب العملي وراء كل خطوة بدون إطالة فلسفية.",
      "المرجع المفضل للطلاب قبل البدء بالحالات الحقيقية."
    ]
  },

  /* ===== 8. أمراض اللثة ===== */
  {
    id: "perio-at-a-glance",
    title: "Periodontology at a Glance",
    arTitle: "طب وجراحة اللثة في لمحة",
    author: "Valerie Clerehugh, Aradhna Tugnait, Michael Milward & Iain Chapple",
    publisher: "Wiley-Blackwell",
    specialty: "perio",
    format: "visual",
    simplicity: 5,
    bestFor: "فهم تصنيفات اللثة وطرق العلاج بسرعة",
    replaces: "Carranza's & Lindhe's (الضخمة جداً)",
    summary: "بديل رائع ومختصر عن Carranza؛ يعرض أمراض اللثة والتشخيص والتنظيف والجراحة في صفحات مصوّرة واضحة جداً.",
    highlights: [
      "يختصر آلاف الصفحات إلى فصول من صفحتين فقط.",
      "ممتاز لحفظ تصنيفات وأشكال فقدان العظم.",
      "سهل القراءة للمبتدئين والامتياز."
    ]
  },
  {
    id: "reddy-perio",
    title: "Essentials of Clinical Periodontology and Periodontics",
    arTitle: "أساسيات طب وجراحة اللثة الإكلينيكية",
    author: "Shantipriya Reddy",
    publisher: "Jaypee Brothers",
    specialty: "perio",
    format: "exam",
    simplicity: 4,
    bestFor: "الامتحانات والمذاكرة المنتظمة",
    replaces: "Carranza's Clinical Periodontology",
    summary: "يلخص علم اللثة في لغة واضحة ومنظمة جداً مع جداول للأدوات والخيوط الجراحية والـ Flaps.",
    highlights: [
      "نقاط منظمة وسهلة الحفظ للمراجعة قبل الامتحان.",
      "يشمل صور الأدوات واستخدام كل أداة باختصار.",
      "مبسط جداً مقارنة بالمراجع العالمية الكبيرة."
    ]
  },

  /* ===== 9. جراحة الفم ===== */
  {
    id: "oxford-oral-surgery",
    title: "Oxford Handbook of Oral and Maxillofacial Surgery",
    arTitle: "كتيّب أكسفورد لجراحة الفم والوجه والفكين",
    author: "Luke Cascarini, Clare Schilling, Ben Gurney & Peter Brennan",
    publisher: "Oxford University Press",
    specialty: "surgery",
    format: "pocket",
    simplicity: 5,
    bestFor: "الخلع والغرز والمضاعفات والطوارئ في العيادة",
    replaces: "Hupp's Contemporary Oral Surgery (للمراجعة)",
    summary: "دليل جيب عبقري للجراحة البسيطة والمتقدمة، يقدم قوائم تحقق (Checklists) وخطوات عملية للتعامل مع كل حالة بأمان.",
    highlights: [
      "يوضح كيف تتعامل مع الأمراض المزمنة قبل الخلع.",
      "خطوات سريعة لإدارة المضاعفات (النزيف، الجذر المكسور، Dry Socket).",
      "صيغة نقطية خفيفة وسريعة القراءة."
    ]
  },
  {
    id: "malik-oral-surgery",
    title: "Textbook of Oral and Maxillofacial Surgery",
    arTitle: "جراحة الفم والوجه والفكين المبسّطة",
    author: "Neelima Anil Malik",
    publisher: "Jaypee Brothers",
    specialty: "surgery",
    format: "clinical",
    simplicity: 4,
    bestFor: "طلاب البكالوريوس وتأسيس الجراحة",
    replaces: "Fonseca / Peterson's (الموسوعية)",
    summary: "يشرح أدوات الخلع ومبادئه والجراحات الصغرى والكسور بأسلوب سلس جداً ومليء بالرسوم التوضيحية.",
    highlights: [
      "جداول ومخططات انسيابية (Flowcharts) لتشخيص وعلاج الحالات.",
      "لغة سهلة وتنظيم أكاديمي مناسب للمذاكرة.",
      "يجمع الأساس النظري بالتطبيق الجراحي."
    ]
  },

  /* ===== 10. التخدير والأدوية ===== */
  {
    id: "malamed-local-anesthesia",
    title: "Handbook of Local Anesthesia",
    arTitle: "دليل التخدير الموضعي في طب الأسنان",
    author: "Stanley F. Malamed",
    publisher: "Elsevier",
    specialty: "anesthesia",
    format: "clinical",
    simplicity: 5,
    bestFor: "إتقان الحقن وحساب الجرعات بأمان",
    replaces: "المصادر المتفرقة في التخدير والألم",
    summary: "المرجع الأسهل والأقوى في العالم للتخدير الموضعي؛ يشرح كل تقنية حقن بالصور وجداول الجرعات القصوى بوضوح تام.",
    highlights: [
      "خطوات مرقمة ومصوّرة لكل عصب وحقنة (مثل IANB).",
      "جداول جاهزة لحساب الجرعات القصوى للأطفال والكبار.",
      "يعلمك كيف تتعامل مع فشل التخدير أو المضاعفات."
    ]
  },
  {
    id: "tripathi-dental-pharma",
    title: "Essentials of Pharmacology for Dentistry",
    arTitle: "أساسيات الفارماكولوجي لطب الأسنان",
    author: "K.D. Tripathi",
    publisher: "Jaypee Brothers",
    specialty: "anesthesia",
    format: "exam",
    simplicity: 4,
    bestFor: "المسكنات والمضادات الحيوية والامتحانات",
    replaces: "مراجع الفارما الطبية العامة الضخمة",
    summary: "يركز فقط على الأدوية التي تهم طبيب الأسنان (المضادات، المسكنات، المخدرات، وأدوية الطوارئ) بدون حشو طبي غير مطلوب.",
    highlights: [
      "جداول مقارنة للمضادات الحيوية والمسكنات والجرعات.",
      "يركز على التداخلات الدوائية المهمة في عيادة الأسنان.",
      "أسهل بكثير من كتب الفارما الطبية التقليدية."
    ]
  },

  /* ===== 11. تقويم الأسنان ===== */
  {
    id: "ortho-at-a-glance",
    title: "Orthodontics at a Glance",
    arTitle: "تقويم الأسنان في لمحة",
    author: "Daljit S. Gill",
    publisher: "Wiley-Blackwell",
    specialty: "ortho",
    format: "visual",
    simplicity: 5,
    bestFor: "فهم أساسيات التشخيص والتقويم في أسرع وقت",
    replaces: "Graber's Orthodontics (الموسوعة الضخمة)",
    summary: "يبسّط مفاهيم حركة الأسنان وتصنيف Angle وتحليل الـ Cephalometric والأجهزة الثابتة والمتحركة في صفحات مصوّرة جذابة.",
    highlights: [
      "صفحة واحدة لكل فكرة مع رسومات واضحة جداً.",
      "مثالي كمدخل سريع قبل التعمق في الميكانيكا.",
      "أفضل كتاب للمراجعة قبل امتحانات التقويم."
    ]
  },
  {
    id: "cobourne-handbook-ortho",
    title: "Handbook of Orthodontics",
    arTitle: "كتيّب تقويم الأسنان العملي",
    author: "Martyn T. Cobourne & Andrew T. DiBiase",
    publisher: "Elsevier",
    specialty: "ortho",
    format: "clinical",
    simplicity: 4,
    bestFor: "طلاب البكالوريوس والدراسات العليا المبكرة",
    replaces: "Proffit's Contemporary Orthodontics (للبدء)",
    summary: "يشتهر بأنه أنيق ومختصر ومليء بالرسوم الذكية؛ يوصلك مباشرة إلى جوهر التشخيص وخطة العلاج بدون كلام زائد.",
    highlights: [
      "يشرح آليات حركة الأسنان والأجهزة بأسلوب بصري حديث.",
      "توازن ممتاز بين الإيجاز والدقة العلمية.",
      "مناسب للطلبة والأطباء العامين."
    ]
  },
  {
    id: "mitchell-intro-ortho",
    title: "An Introduction to Orthodontics",
    arTitle: "مقدمة مبسّطة في تقويم الأسنان",
    author: "Laura Mitchell",
    publisher: "Oxford University Press",
    specialty: "ortho",
    format: "clinical",
    simplicity: 5,
    bestFor: "المبتدئين في دراسة التقويم",
    replaces: "Proffit / Graber",
    summary: "اسمه يعبر عنه بدقة؛ يشرح التقويم بلغة هادئة وسهلة جداً كأن أستاذاً خبيراً يجلس معك ويشرح المبادئ ببساطة.",
    highlights: [
      "واضح ومنظم جداً مع أمثلة وحالات إكلينيكية حقيقية.",
      "نقاط تلخيصية سريعة في نهاية كل موضوع.",
      "من أكثر كتب التقويم توصية على مستوى العالم للطلاب."
    ]
  },

  /* ===== 12. طب أسنان الأطفال ===== */
  {
    id: "cameron-pediatric",
    title: "Handbook of Pediatric Dentistry",
    arTitle: "كتيّب طب أسنان الأطفال الذهبي",
    author: "Angus C. Cameron & Richard P. Widmer",
    publisher: "Elsevier",
    specialty: "pediatric",
    format: "pocket",
    simplicity: 5,
    bestFor: "العيادة وحالات الصدمات وعلاج عصب الأطفال",
    replaces: "McDonald & Avery's (الأكثر إطالة)",
    summary: "يُعتبر الكتاب الذهبي المختصر في طب أسنان الأطفال؛ يعتمد على الخوارزميات والصور والخطوات العملية السريعة.",
    highlights: [
      "بروتوكولات جاهزة للـ Pulpotomy والـ Trauma وحافظات المسافة.",
      "مختصر ومركّز جداً لتراجعه في 3 دقائق قبل دخول الطفل.",
      "مناسب للطلاب وأطباء الامتياز والممارسين العامين."
    ]
  },
  {
    id: "paediatric-at-a-glance",
    title: "Paediatric Dentistry at a Glance",
    arTitle: "طب أسنان الأطفال في لمحة",
    author: "Monty Duggal, Angus Cameron & Jack Toumba",
    publisher: "Wiley-Blackwell",
    specialty: "pediatric",
    format: "visual",
    simplicity: 5,
    bestFor: "المراجعة البصرية السريعة قبل الامتحانات",
    replaces: "مراجع الأطفال النظرية الطويلة",
    summary: "يحوّل إدارة سلوك الطفل، الوقاية، التسوس، والكسور إلى صفحات مزدوجة مشوقة وسهلة التذكر.",
    highlights: [
      "رسومات وصور إكلينيكية توضح المعلومة فوراً.",
      "ممتاز لحفظ مواعيد بزوغ الأسنان وخطط العلاج.",
      "خفيف جداً في القراءة ولا يسبب الملل."
    ]
  },

  /* ===== 13. أشعة الأسنان ===== */
  {
    id: "whaites-radiology",
    title: "Essentials of Dental Radiography and Radiology",
    arTitle: "أساسيات تصوير وقراءة أشعة الأسنان",
    author: "Eric Whaites & Nicholas Drage",
    publisher: "Elsevier",
    specialty: "radiology",
    format: "visual",
    simplicity: 5,
    bestFor: "تعلّم تقنيات التصوير وقراءة الأشعة بثقة",
    replaces: "White & Pharoah's (الأكثر تعقيداً في الفيزياء)",
    summary: "يشرح زوايا التصوير والفيزياء وقراءة الأشعة البانورامية والـ Periapical برسومات تخطيطية مبسّطة مذهلة.",
    highlights: [
      "يمتاز برسومات تشبه الكاريكاتير التعليمي تشرح أصعب الأفكار بسهولة.",
      "يتجنب المعادلات الفيزيائية المملة ويركّز على التطبيق.",
      "يشرح كيف تميز بين الآفات في الأشعة خطوة بخطوة."
    ]
  },
  {
    id: "ghom-oral-radiology",
    title: "Textbook of Oral Medicine with Basic Oral Radiology",
    arTitle: "الطب الفموي وأساسيات الأشعة السنية",
    author: "A.S. Ghom",
    publisher: "Jaypee Brothers",
    specialty: "radiology",
    format: "exam",
    simplicity: 4,
    bestFor: "المراجعة السريعة لامتحانات الأشعة والتشخيص",
    replaces: "كتب الأشعة الموسوعية المنفصلة",
    summary: "يدمج مبادئ الأشعة الأساسية مع التشخيص الفموي بأسلوب مباشر وسهل الحفظ يناسب الطلاب.",
    highlights: [
      "يلخص علامات الآفات الشعاعية (Radiolucent vs Radiopaque).",
      "واضح ومنظم بنقاط سهلة المراجعة.",
      "مفيد جداً في حل حالات الامتحان."
    ]
  },

  /* ===== 14. المواد السنية ===== */
  {
    id: "dental-materials-glance",
    title: "Dental Materials at a Glance",
    arTitle: "المواد السنية في لمحة",
    author: "J. Anthony von Fraunhofer",
    publisher: "Wiley-Blackwell",
    specialty: "materials",
    format: "visual",
    simplicity: 5,
    bestFor: "فهم خواص المواد بدون معادلات كيميائية مملة",
    replaces: "Phillips' Science of Dental Materials (الثقيل جداً)",
    summary: "ينقذك من ملل الكيمياء في المواد السنية؛ يعرض الإسمنت والراتنج والسيراميك والمعادن في مخططات ومقارنات مريحة للعين.",
    highlights: [
      "صفحة نص مبسّط مقابل صفحة مخططات وجداول مقارنة.",
      "يركّز على الاستخدام الإكلينيكي والأخطاء الشائعة.",
      "ممتاز للمذاكرة السريعة في السنوات الأولى."
    ]
  },
  {
    id: "manappallil-materials",
    title: "Basic Dental Materials",
    arTitle: "أساسيات المواد السنية المبسّطة",
    author: "John J. Manappallil",
    publisher: "Jaypee Brothers",
    specialty: "materials",
    format: "exam",
    simplicity: 4,
    bestFor: "طلاب البكالوريوس والامتحانات النظرية",
    replaces: "Craig's / Phillips' Dental Materials",
    summary: "الكتاب الأشهر عند الطلاب لاجتياز مادة الـ Dental Materials بسهولة، بفضل جداوله المقارنة وتصنيفاته الواضحة.",
    highlights: [
      "يعرض التركيب والخواص والمزايا والعيوب في نقاط قصيرة.",
      "ممتاز لمقارنة مواد الطبعات والسيمنتات.",
      "لغة سهلة ومباشرة بعيداً عن التعقيد."
    ]
  },

  /* ===== 15. زراعة الأسنان (Implant Dentistry) ===== */
  {
    id: "implant-at-a-glance",
    title: "Implant Dentistry at a Glance",
    arTitle: "زراعة الأسنان في لمحة سريعة",
    author: "Jacques Malet, Francis Mora & Philippe Bouchard",
    publisher: "Wiley-Blackwell",
    specialty: "implants",
    format: "visual",
    simplicity: 5,
    level: "implant",
    bestFor: "البداية السريعة وفهم الزراعة بالصور",
    replaces: "Misch's Contemporary Implant Dentistry (الضخم)",
    summary: "أسرع وأجمل مدخل علمي لعالم زراعة الأسنان؛ يشرح المرحلة الجراحية والتعويضية ومضاعفات الزراعة في صفحات مصوّرة عالية الجودة وبلا حشو.",
    highlights: [
      "صفحة نص مبسّط مقابل صفحة رسوم ومخططات واضحة جداً.",
      "يغطي اختيار الحالة، التحضير العظمي، والتركيبات فوق الزرعات.",
      "يمنحك خريطة ذهنية كاملة قبل ما تبدأ أي كورس أو كتاب عملي."
    ]
  },
  {
    id: "garg-implant-practical",
    title: "Implant Dentistry: A Practical Approach",
    arTitle: "زراعة الأسنان: نهج عملي مبسّط للمبتدئين",
    author: "Arun K. Garg",
    publisher: "Elsevier",
    specialty: "implants",
    format: "clinical",
    simplicity: 5,
    level: "implant",
    bestFor: "أول خطوة عملية للأطباء الجدد والمبتدئين",
    replaces: "Misch's / Resnik (الثقيل للبداية)",
    summary: "أفضل كتاب للمبتدئين في الزراعة بلا منازع؛ أسلوب شرح مباشر وسلس بعيداً عن المصطلحات المعقدة، ويمشي معك من تجهيز الصينية الجراحية حتى الخياطة.",
    highlights: [
      "أسلوب واضح جداً يركز على المريض والتطبيق الفعلي بدون تعقيد نظري.",
      "يغطي التاريخ الطبي، الأشعة، الأدوات، تصميم الـ Flap والخياطة.",
      "يحتوي ملحقاً جاهزاً لقوائم الأدوات (Tray Setup) وإقرارات المرضى."
    ]
  },
  {
    id: "drago-implant-restorations",
    title: "Implant Restorations: A Step-by-Step Guide",
    arTitle: "التركيبات فوق الزرعات خطوة بخطوة",
    author: "Carl J. Drago",
    publisher: "Wiley-Blackwell",
    specialty: "implants",
    format: "clinical",
    simplicity: 5,
    level: "implant",
    bestFor: "المرحلة التعويضية (الطبعات واختيار القطع)",
    replaces: "مراجع تعويضات الزراعة الضخمة",
    summary: "إذا كانت مرحلة التركيبات فوق الزرعات مربكة لك، هذا الكتاب يشرحها خطوة بخطوة: اختيار الـ Abutment، الطبعات، والتواصل مع المعمل بكل سهولة.",
    highlights: [
      "مقسم لخطوات مرقمة مع صور عملية لكل حالة حقيقية.",
      "يبسّط أسماء ومقاسات قطع الزراعة والـ Impression Copings.",
      "مثالي للأطباء العامين وأطباء التركيبات."
    ]
  },
  {
    id: "sethi-practical-implant",
    title: "Practical Implant Dentistry: The Science and Art",
    arTitle: "زراعة الأسنان العملية: خوارزميات وبروتوكولات",
    author: "Ashok Sethi & Thomas Kaus",
    publisher: "Quintessence Publishing",
    specialty: "implants",
    format: "clinical",
    simplicity: 4,
    level: "implant",
    bestFor: "الربط بين الجراحة والتركيبات بخطوات واضحة",
    replaces: "الكتب الأكاديمية المطولة بدون خطوات تنفيذ",
    summary: "يعتمد على الخوارزميات السريرية وقوائم التحقق (Checklists) ليعلمك بالضبط ماذا تفعل قبل وأثناء وبعد الزراعة من الجراحة حتى التركيب النهائي.",
    highlights: [
      "غني بالصور الفائقة الجودة من دار Quintessence.",
      "يشرح التخطيط بالـ CBCT والبروتوكولات المضمونة للنتائج.",
      "مناسب بعد قراءة الكتب التمهيدية لترتيب شغلك الإكلينيكي."
    ]
  },
  {
    id: "iti-treatment-guide",
    title: "ITI Treatment Guide Series",
    arTitle: "سلسلة أدلة ITI لحالات زراعة الأسنان",
    author: "International Team for Implantology (ITI)",
    publisher: "Quintessence Publishing",
    specialty: "implants",
    format: "visual",
    simplicity: 4,
    level: "implant",
    bestFor: "التعلّم من حالات سريرية حقيقية مصوّرة",
    replaces: "الدراسات والأبحاث المتفرقة",
    summary: "كل جزء من السلسلة يركز على سيناريو واحد فقط (مثلاً سن أمامي، ما بعد الخلع، أو بروتوكولات التحميل) مع توثيق خطوة بخطوة وتقييم خطورة الحالة.",
    highlights: [
      "تصنيف واضح لمستوى صعوبة الحالة (SAC Classification).",
      "حالات إكلينيكية حقيقية موثّقة بالصور من البداية للنهاية.",
      "مبني على أدلة علمية حديثة ومختصر في العرض."
    ]
  }
];

/* جدول المقارنة: المرجع الضخم vs البديل المبسّط */
const HEAVY_VS_SIMPLE = [
  {
    specialty: "كل التخصصات (طوارئ وعيادة)",
    heavy: "موسوعات ومراجع متفرقة",
    simple: "Oxford Handbook of Clinical Dentistry",
    why: "كل موضوع في صفحة واحدة بنقاط عملية جاهزة"
  },
  {
    specialty: "المواد السنية (Dental Materials)",
    heavy: "Phillips' Science of Dental Materials",
    simple: "Dental Materials at a Glance",
    why: "بدون حشو كيميائي؛ جداول ورسوم مقارنة مباشرة"
  },
  {
    specialty: "أمراض اللثة (Periodontics)",
    heavy: "Carranza's Clinical Periodontology",
    simple: "Periodontology at a Glance",
    why: "صفحتان فقط لكل موضوع مع تصنيفات واضحة"
  },
  {
    specialty: "علاج الجذور (Endodontics)",
    heavy: "Ingle's / Cohen's Pathways",
    simple: "Preclinical Manual (V. Gopikrishna)",
    why: "خطوات عملية مرقمة لفتح العصب والحشو بلا إطالة"
  },
  {
    specialty: "الأمراض الفموية (Oral Pathology)",
    heavy: "Neville's / Shafer's Pathology",
    simple: "Oral Medicine and Pathology at a Glance",
    why: "صور إكلينيكية حقيقية ومقارنة سريعة للمظهر والتشخيص"
  },
  {
    specialty: "تقويم الأسنان (Orthodontics)",
    heavy: "Graber's / Proffit's Orthodontics",
    simple: "Orthodontics at a Glance / Laura Mitchell",
    why: "لغة هادئة ومخططات واضحة لبناء الأساس قبل التعمق"
  },
  {
    specialty: "طب أسنان الأطفال (Pediatric)",
    heavy: "McDonald & Avery's Dentistry",
    simple: "Handbook of Pediatric Dentistry (Cameron)",
    why: "خوارزميات علاج جاهزة للطوارئ وعيادة الأطفال"
  },
  {
    specialty: "أشعة الأسنان (Radiology)",
    heavy: "White & Pharoah's Oral Radiology",
    simple: "Essentials of Dental Radiography (Whaites)",
    why: "رسومات تبسيطية ذكية تغنيك عن تعقيد الفيزياء"
  },
  {
    specialty: "التركيبات (Prosthodontics)",
    heavy: "Rosenstiel's Fixed Prosthodontics",
    simple: "Prosthodontics at a Glance",
    why: "يختصر الخطوات الإكلينيكية والتصميم البصري بوضوح"
  },
  {
    specialty: "زراعة الأسنان (Implants)",
    heavy: "Misch's Contemporary Implant Dentistry",
    simple: "Implant Dentistry at a Glance",
    why: "أسرع مدخل بصري من التخطيط حتى التركيب النهائي"
  }
];
