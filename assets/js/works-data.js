/* =========================================================
   بيانات الأعمال — كل الشغل بيجي من هنا
   ---------------------------------------------------------
   عشان تضيف أو تبدّل عمل:
   1) حط الصور في: assets/img/works/
      سمّيها بنفس النمط:  <slug>-01.webp ، <slug>-02.webp ، <slug>-03.webp
      مثال: zaghloul-01.webp
   2) ضيف بلوك جديد في قائمة WORKS تحت (انسخ بلوك قديم وعدّله).
   3) cover = الصورة اللي تظهر في الشبكة، images = كل صور العمل (بتتفتح في المعرض).

   الأقسام (categories): identity / social / motion / print / sports
   sports = قسم «سوشل ميديا رياضة» — بيتعرض في سكشن لوحده (#sports) مش في شبكة الأعمال.
   الفلتر بيتولّد لوحده من الأعمال الموجودة، فما بتظهر قسم فاضي.
   ========================================================= */

const CATEGORIES = [
  { id: 'identity', label: 'هوية بصرية' },
  { id: 'social',   label: 'سوشيال ميديا' },
  { id: 'motion',   label: 'موشن جرافيك' },
  { id: 'print',    label: 'إعلانات وطباعة' },
  { id: 'sports',   label: 'سوشل ميديا رياضة' }
];

const WORKS = [

  {
    slug: 'zahraa',
    title: 'Zahraa',
    categories: ['identity', 'print'],
    line: 'هوية بصرية لعلامة أزياء محتشمة: شعار مبني على الكوفية، ونظام ألوان هادي، وتطبيقات على اللوحات والأكياس والسوشيال.',
    cover: 'assets/img/works/zahraa-01.webp',
    images: [
      'assets/img/works/zahraa-01.webp',
      'assets/img/works/zahraa-02.webp',
      'assets/img/works/zahraa-03.webp'
    ]
  },

  {
    slug: 'bitenow',
    title: 'BiteNow',
    categories: ['identity', 'print'],
    line: 'علامة توصيل طعام كاملة: شعار، نظام ألوان أحمر، ولوحات إعلانية وتغليف وحساب سوشيال بنفس اللغة.',
    cover: 'assets/img/works/bitenow-01.webp',
    images: [
      'assets/img/works/bitenow-01.webp',
      'assets/img/works/bitenow-02.webp',
      'assets/img/works/bitenow-03.webp'
    ]
  },

  {
    slug: 'sharetaxi',
    title: 'ShareTaxi',
    categories: ['identity'],
    line: 'شعار وهوية لتطبيق مشاركة رحلات: علامة مبنيّة على إشارة الطريق، بلون أصفر يشتغل على العربية والشاشة.',
    cover: 'assets/img/works/sharetaxi-01.webp',
    images: [
      'assets/img/works/sharetaxi-01.webp',
      'assets/img/works/sharetaxi-02.webp'
    ]
  },

  {
    slug: 'rena-beauty',
    title: 'RENA Beauty',
    categories: ['identity', 'print'],
    line: 'هوية مستحضرات عناية بالبشرة: لون بنفسجي متدرّج، شعار بزهرة اللافندر، وتطبيقات على المنتجات ولوحات المترو.',
    cover: 'assets/img/works/rena-beauty-01.webp',
    images: [
      'assets/img/works/rena-beauty-01.webp',
      'assets/img/works/rena-beauty-02.webp'
    ]
  },

  {
    slug: 'pronouns',
    title: 'PRONOUNS',
    categories: ['identity', 'social'],
    line: 'هوية لمنصة بودكاست: نظام ألوان أخضر/برتقالي، وكتالوج هوية، وتصاميم منشورات وريلز للمنصة.',
    cover: 'assets/img/works/pronouns-01.webp',
    images: [
      'assets/img/works/pronouns-01.webp',
      'assets/img/works/pronouns-02.webp'
    ]
  },

  {
    slug: 'nabd-alsmile',
    title: 'نبض الابتسامة',
    categories: ['social'],
    line: 'حملة سوشيال ميديا لعيادة أسنان: ستة منشورات بنظام بصري واحد — عنوان من سطرين، مشهد واحد لكل فكرة، وشريط سفلي ثابت — تتنقّل بين الألم والإهمال والرعاية بنفس التوقيع.',
    cover: 'assets/img/works/nabd-alsmile-04-cover.webp',
    images: [
      'assets/img/works/nabd-alsmile-04.webp',
      'assets/img/works/nabd-alsmile-01.webp',
      'assets/img/works/nabd-alsmile-02.webp',
      'assets/img/works/nabd-alsmile-03.webp',
      'assets/img/works/nabd-alsmile-05.webp',
      'assets/img/works/nabd-alsmile-06.webp'
    ]
  }

  ,

  {
    slug: 'reema-beauty',
    title: 'Reema Beauty',
    categories: ['identity', 'print'],
    line: 'هوية متجر هدايا إلكتروني: اخترت الاسم والألوان، وأدرت المشروع من جهة المنافسين وقنوات البيع — علامة في الإمارات بتتوسّع في الخليج.',
    cover: 'assets/img/works/reema-beauty-cover.webp',
    images: [
      'assets/img/works/reema-beauty-01.webp',
      'assets/img/works/reema-beauty-02.webp',
      'assets/img/works/reema-beauty-03.webp'
    ]
  },

  {
    slug: 'headboss',
    title: 'Headboss',
    categories: ['identity', 'print'],
    line: 'شعار حرفي لشركة تسويق: اخترت الألوان، ونسّقت الخط، ودرست المنافسين وحلّلت السوق — علامة بتشتغل من أيقونة التطبيق لحد جدار المكتب.',
    cover: 'assets/img/works/headboss-cover.webp',
    images: [
      'assets/img/works/headboss-01.webp',
      'assets/img/works/headboss-02.webp',
      'assets/img/works/headboss-03.webp'
    ]
  },

  /* ================= سوشل ميديا رياضة (sports) =================
     بوسترات ماتش داي — شغل شخصي، توقيع AbuBakr designer.
     الصور: sports-01 … sports-06
     ============================================================ */

  {
    slug: 'sports-atletico-arsenal',
    title: 'Match Day — أتلتيكو × أرسنال',
    categories: ['sports'],
    tag: 'ماتش داي',
    line: 'بوستر ماتش داي لدوري الأبطال: بورتريتين متقابلين على أحمر، وشريط «Match Day» مكتوب بإيد حرة.',
    cover: 'assets/img/works/sports-01.webp',
    images: [
      'assets/img/works/sports-01.webp'
    ]
  },

  {
    slug: 'sports-psg-arsenal',
    title: 'Match Day — PSG × أرسنال',
    categories: ['sports'],
    tag: 'ماتش داي',
    line: 'بوستر نهائي دوري الأبطال: تمثال اللاعب فوق، وكرة البطولة في النص، واللاعب راكع على العشب.',
    cover: 'assets/img/works/sports-02.webp',
    images: [
      'assets/img/works/sports-02.webp'
    ]
  },

  {
    slug: 'sports-real-bayern',
    title: 'Match Day — ريال مدريد × بايرن',
    categories: ['sports'],
    tag: 'ماتش داي',
    line: 'بورتريت مغسول بالأحمر، وشريط «Crime Scene» أصفر قاطع أسفل الصورة.',
    cover: 'assets/img/works/sports-03.webp',
    images: [
      'assets/img/works/sports-03.webp'
    ]
  },

  {
    slug: 'sports-brazil-morocco',
    title: 'Match Day — البرازيل × المغرب',
    categories: ['sports'],
    tag: 'كأس العالم',
    line: 'كأس العالم ٢٠٢٦: ألوان العلمين في صورة واحدة، وتمثال الحرية في الخلفية.',
    cover: 'assets/img/works/sports-04.webp',
    images: [
      'assets/img/works/sports-04.webp'
    ]
  },

  {
    slug: 'sports-clasico',
    title: 'الكلاسيكو',
    categories: ['sports'],
    tag: 'كلاسيكو',
    line: 'لامين يامال بقميص برشلونة في المقدمة، وفريق في الخلفية على أرضية الملعب، و«El Clasico» بذهبي.',
    cover: 'assets/img/works/sports-05.webp',
    images: [
      'assets/img/works/sports-05.webp'
    ]
  },

  {
    slug: 'sports-spain',
    title: 'Match Day — إسبانيا',
    categories: ['sports'],
    tag: 'كأس العالم',
    line: 'بوستر ستوري ٩:١٦ لمباراة إسبانيا: يامال كبير في النص، ونسخته الكاملة على الشمال، وتمثال الحرية في الخلفية.',
    cover: 'assets/img/works/sports-06.webp',
    images: [
      'assets/img/works/sports-06.webp'
    ]
  }
,

  {
    slug: 'sports-atletico-barcelona',
    title: 'Match Day — أتلتيكو × برشلونة',
    categories: ['sports'],
    tag: 'ماتش داي',
    line: 'بوستر دوري أبطال أوروبا: لاعب برشلونة ببدلة سوداء ماسك قناع «لا كاسا دي بابيل» في إيده، على أحمر غامق، وشريط «Crime Scene» أصفر في الخلفية، و«BELLA CIAO» و«Today\'s task» عنوان البوستر.',
    cover: 'assets/img/works/sports-07.webp',
    images: [
      'assets/img/works/sports-07.webp'
    ]
  },

  {
    slug: 'sports-barcelona-atletico',
    title: 'Match Day — برشلونة × أتلتيكو',
    categories: ['sports'],
    tag: 'ماتش داي',
    line: 'لامين يامال بقميص برشلونة واقف في نفق الكامب نو قبل النزول: سماء ليلية بألعاب نارية، والمدرجات والملعب مضاءين وراه، و«Match day» بخط فضي فوق.',
    cover: 'assets/img/works/sports-08.webp',
    images: [
      'assets/img/works/sports-08.webp'
    ]
  }

];

