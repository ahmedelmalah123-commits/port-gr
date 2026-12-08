export type Locale = "en" | "ar";
export type ProjectKind = "analytics" | "brand" | "campaign" | "graphic" | "experiment" | "interface";

export type PortfolioProject = {
  slug: string;
  kind: ProjectKind;
  title: Record<Locale, string>;
  category: Record<Locale, string>;
  summary: Record<Locale, string>;
  image?: string;
  alt?: Record<Locale, string>;
  document?: Record<Locale, string>;
  documents?: Array<{
    title: Record<Locale, string>;
    en: string;
    ar: string;
  }>;
  featured?: boolean;
  tone?: "paper" | "ink" | "rust" | "blue";
};

export const projects: PortfolioProject[] = [
  {
    slug: "account-shift",
    kind: "analytics",
    title: { en: "A month of change", ar: "شهر من التغيير" },
    category: { en: "Social media & campaigns", ar: "السوشيال ميديا والحملات" },
    summary: {
      en: "Two original Facebook Insights snapshots: declining indicators before Ahmed took responsibility for the account, and a later snapshot roughly one month into the work.",
      ar: "لقطتان أصليتان من إحصاءات فيسبوك: مؤشرات متراجعة قبل تولّي أحمد مسؤولية الحساب، ولقطة لاحقة بعد نحو شهر من العمل.",
    },
    featured: true,
    tone: "ink",
  },
  {
    slug: "kakomen",
    kind: "brand",
    title: { en: "Kakomen", ar: "كاكومين" },
    category: { en: "Brand identity", ar: "هوية بصرية" },
    summary: {
      en: "Four bilingual identity directions for an events and conferences brand: Three Beats, Launch, Door, and Pass.",
      ar: "أربعة اتجاهات لهوية بصرية ثنائية اللغة لعلامة فعاليات ومؤتمرات: ثلاث نبضات، الإطلاق، الباب، والبادج.",
    },
    image: "/assets/projects/kakomen.png",
    alt: {
      en: "Four Kakomen brand identity directions arranged as a visual contact sheet.",
      ar: "أربعة اتجاهات لهوية كاكومين مرتبة في لوحة مرئية.",
    },
    documents: [
      {
        title: { en: "Three Beats", ar: "ثلاث نبضات" },
        en: "/documents/kakomen-1-three-beats-en.pdf",
        ar: "/documents/kakomen-1-three-beats-ar.pdf",
      },
      {
        title: { en: "Launch", ar: "الإطلاق" },
        en: "/documents/kakomen-2-launch-en.pdf",
        ar: "/documents/kakomen-2-launch-ar.pdf",
      },
      {
        title: { en: "Door", ar: "الباب" },
        en: "/documents/kakomen-3-door-en.pdf",
        ar: "/documents/kakomen-3-door-ar.pdf",
      },
      {
        title: { en: "Pass", ar: "البادج" },
        en: "/documents/kakomen-4-pass-en.pdf",
        ar: "/documents/kakomen-4-pass-ar.pdf",
      },
    ],
    featured: true,
    tone: "ink",
  },
  {
    slug: "sukun",
    kind: "brand",
    title: { en: "Sukun", ar: "سكون" },
    category: { en: "Brand identity", ar: "هوية بصرية" },
    summary: {
      en: "A bilingual visual identity presentation for a dermatology and aesthetic medicine clinic.",
      ar: "عرض هوية بصرية ثنائية اللغة لعيادة جلدية وطب تجميلي.",
    },
    image: "/assets/projects/sukun.png",
    alt: {
      en: "Sukun visual identity cover with Arabic lettering and the English wordmark.",
      ar: "غلاف هوية سكون مع الشعار العربي والاسم الإنجليزي.",
    },
    document: { en: "/documents/sukun-identity.pdf", ar: "/documents/sukun-identity.pdf" },
    featured: true,
    tone: "paper",
  },
  {
    slug: "aaj-dental",
    kind: "brand",
    title: { en: "AAJ Dental Studio", ar: "AAJ Dental Studio" },
    category: { en: "Brand identity", ar: "هوية بصرية" },
    summary: {
      en: "A bilingual identity presentation for a dental studio in Cairo's Fifth Settlement.",
      ar: "عرض هوية بصرية ثنائية اللغة لاستوديو طب أسنان في التجمع الخامس بالقاهرة.",
    },
    image: "/assets/projects/aaj.png",
    alt: {
      en: "AAJ Dental Studio identity cover with a bold Arabic wordmark.",
      ar: "غلاف هوية AAJ Dental Studio مع شعار عربي واضح.",
    },
    document: { en: "/documents/aaj-identity.pdf", ar: "/documents/aaj-identity.pdf" },
    tone: "paper",
  },
  {
    slug: "hadn",
    kind: "brand",
    title: { en: "Hadn Pediatric Clinic", ar: "عيادة حضن للأطفال" },
    category: { en: "Brand identity", ar: "هوية بصرية" },
    summary: {
      en: "A visual identity presentation for a pediatric clinic in Alexandria.",
      ar: "عرض هوية بصرية لعيادة أطفال في الإسكندرية.",
    },
    image: "/assets/projects/hadn.png",
    alt: {
      en: "Hadn pediatric clinic identity with an Arabic wordmark on a warm background.",
      ar: "هوية عيادة حضن للأطفال مع شعار عربي على خلفية دافئة.",
    },
    document: { en: "/documents/hadn-identity.pdf", ar: "/documents/hadn-identity.pdf" },
    tone: "rust",
  },
  {
    slug: "rasikh",
    kind: "brand",
    title: { en: "Rasikh Clinic", ar: "عيادة راسخ" },
    category: { en: "Brand identity", ar: "هوية بصرية" },
    summary: {
      en: "A visual identity presentation for an internal medicine clinic in Cairo.",
      ar: "عرض هوية بصرية لعيادة طب باطني في القاهرة.",
    },
    image: "/assets/projects/rasikh.png",
    alt: {
      en: "Rasikh clinic identity cover with a light line motif on a deep navy field.",
      ar: "غلاف هوية عيادة راسخ مع خط فاتح على خلفية كحلية داكنة.",
    },
    document: { en: "/documents/rasikh-identity.pdf", ar: "/documents/rasikh-identity.pdf" },
    tone: "blue",
  },
  {
    slug: "zainstein-site",
    kind: "interface",
    title: { en: "Zainstein — Course Website", ar: "Zainstein — موقع تعليمي" },
    category: { en: "UI/UX & interfaces", ar: "واجهات وتجارب رقمية" },
    summary: {
      en: "A course website screenshot and identity reference supplied for the Zainstein project. Its visual identity remains distinct from Mala7.",
      ar: "لقطة موقع وهوية مشروع Zainstein التعليمي كما أُرسلت. تظل هويته البصرية مستقلة عن Mala7.",
    },
    image: "/assets/projects/interfaces/zainstein-homepage.png",
    alt: {
      en: "Zainstein course website homepage screenshot, supplied as a project visual.",
      ar: "لقطة الصفحة الرئيسية لموقع Zainstein التعليمي كما وردت ضمن أصول المشروع.",
    },
    tone: "paper",
  },
  {
    slug: "green-crescent",
    kind: "graphic",
    title: { en: "Green Crescent Hospital", ar: "مستشفى الهلال الأخضر" },
    category: { en: "Graphic design", ar: "تصميم جرافيك" },
    summary: {
      en: "A healthcare social design supplied as a finished artwork.",
      ar: "تصميم للسوشيال ميديا في المجال الصحي، متاح كعمل نهائي.",
    },
    image: "/assets/projects/green-crescent.jpg",
    alt: {
      en: "Green Crescent Hospital social artwork about care and trust.",
      ar: "تصميم لمستشفى الهلال الأخضر عن الرعاية والثقة.",
    },
    tone: "paper",
  },
  {
    slug: "graphic-design-01",
    kind: "graphic",
    title: { en: "Graphic Design 01", ar: "تصميم جرافيك 01" },
    category: { en: "Graphic design", ar: "تصميم جرافيك" },
    summary: {
      en: "Selected graphic design artwork.",
      ar: "عمل تصميم جرافيك مختار.",
    },
    image: "/assets/projects/design-01.webp",
    alt: {
      en: "Graphic design artwork 01.",
      ar: "تصميم جرافيك 01.",
    },
    tone: "paper",
  },
  {
    slug: "graphic-design-02",
    kind: "graphic",
    title: { en: "Graphic Design 02", ar: "تصميم جرافيك 02" },
    category: { en: "Graphic design", ar: "تصميم جرافيك" },
    summary: {
      en: "Selected graphic design artwork.",
      ar: "عمل تصميم جرافيك مختار.",
    },
    image: "/assets/projects/design-02.webp",
    alt: {
      en: "Graphic design artwork 02.",
      ar: "تصميم جرافيك 02.",
    },
    tone: "ink",
  },
  {
    slug: "graphic-design-03",
    kind: "graphic",
    title: { en: "Graphic Design 03", ar: "تصميم جرافيك 03" },
    category: { en: "Graphic design", ar: "تصميم جرافيك" },
    summary: {
      en: "Selected graphic design artwork.",
      ar: "عمل تصميم جرافيك مختار.",
    },
    image: "/assets/projects/design-03.webp",
    alt: {
      en: "Graphic design artwork 03.",
      ar: "تصميم جرافيك 03.",
    },
    tone: "paper",
  },
  {
    slug: "graphic-design-04",
    kind: "graphic",
    title: { en: "Graphic Design 04", ar: "تصميم جرافيك 04" },
    category: { en: "Graphic design", ar: "تصميم جرافيك" },
    summary: {
      en: "Selected graphic design artwork.",
      ar: "عمل تصميم جرافيك مختار.",
    },
    image: "/assets/projects/design-04.webp",
    alt: {
      en: "Graphic design artwork 04.",
      ar: "تصميم جرافيك 04.",
    },
    tone: "ink",
  },
  {
    slug: "graphic-design-05",
    kind: "graphic",
    title: { en: "Graphic Design 05", ar: "تصميم جرافيك 05" },
    category: { en: "Graphic design", ar: "تصميم جرافيك" },
    summary: {
      en: "Selected graphic design artwork.",
      ar: "عمل تصميم جرافيك مختار.",
    },
    image: "/assets/projects/design-05.webp",
    alt: {
      en: "Graphic design artwork 05.",
      ar: "تصميم جرافيك 05.",
    },
    tone: "paper",
  },
  {
    slug: "medical-social",
    kind: "campaign",
    title: { en: "GoodHealth", ar: "GoodHealth" },
    category: { en: "Social media & campaigns", ar: "السوشيال ميديا والحملات" },
    summary: {
      en: "A medical social advertisement for a private clinic, presented as supplied.",
      ar: "إعلان طبي للسوشيال ميديا لعيادة خاصة، معروض كما ورد.",
    },
    image: "/assets/projects/medical-social.jpg",
    alt: {
      en: "GoodHealth medical social creative featuring a clinical operating-room scene.",
      ar: "تصميم طبي لـ GoodHealth يتضمن مشهداً من غرفة عمليات.",
    },
    tone: "ink",
  },
  {
    slug: "sekka-visuals",
    kind: "experiment",
    title: { en: "SEKKA — selected identity visuals", ar: "سِكّة — مختارات من الهوية" },
    category: { en: "Creative experiments", ar: "تجارب إبداعية" },
    summary: {
      en: "Selected identity visuals only. SEKKA's product identity remains distinct from the Mala7 portfolio.",
      ar: "مختارات بصرية من الهوية فقط. تظل هوية منتج سِكّة مستقلة عن هوية موقع ملا7.",
    },
    image: "/assets/projects/sekka-identity.png",
    alt: {
      en: "SEKKA brand identity preview board.",
      ar: "لوحة معاينة لهوية سِكّة.",
    },
    document: { en: "/documents/sekka-identity.pdf", ar: "/documents/sekka-identity.pdf" },
    tone: "blue",
  },
];

export const homeCopy = {
  en: {
    nav: { gallery: "Gallery", tools: "Tools", work: "Work", digital: "Digital", about: "About", contact: "Contact" },
    switch: "عربي",
    eyebrow: "Creative design · Social media · AI-assisted workflows",
    headline: "Make the work mean something.",
    intro:
      "I design websites, visual identities, and social content with a clear point of view — connecting the story, the system, and the way people meet a brand.",
    primary: "Explore selected work",
    secondary: "Download my CV",
    heroTag: "AHMED AL-MALAH / CREATIVE PRACTICE",
    proofKicker: "A real account. A real shift.",
    proofTitle: "From declining signals to a stronger month.",
    proofBody:
      "The original Facebook Insights captures show the account before Ahmed took responsibility and roughly one month into the work. Each percentage remains the platform's own comparison for its selected period.",
    before: "Before",
    after: "About one month after",
    beforeAlt: "Original Facebook Insights screenshot showing declining account indicators.",
    afterAlt: "Original Facebook Insights screenshot showing the later account indicators.",
    openImage: "View full image",
    featuredEyebrow: "A considered selection",
    featuredTitle: "Selected work",
    featuredIntro: "A few different ways to give a brand a clear visual voice.",
    identityLabel: "Brand identity",
    identityTitle: "Systems with their own point of view.",
    identityIntro:
      "Each identity is presented in its own visual language. The work shown here is taken from the supplied project presentations.",
    campaignsLabel: "Social media & campaigns",
    campaignsTitle: "Attention is only the beginning.",
    campaignsIntro:
      "Account management and social creative, shown through original work and source material.",
    graphicLabel: "Graphic design",
    graphicTitle: "One frame can carry a whole story.",
    experimentsLabel: "Creative experiments",
    experimentsTitle: "A separate identity, a focused selection.",
    aboutEyebrow: "A little about the practice",
    aboutTitle: "Creative thinking, made visible.",
    aboutBody:
      "Ahmed Al-Malah designs websites, visual identities, social media, and campaigns, and works with AI-assisted creative workflows. The aim is to bring strategic context into the visual decisions — and make the final work feel unmistakably its own.",
    focusTitle: "The practice",
    focusOne: "Website design",
    focusTwo: "Social storytelling",
    focusThree: "Creative technology",
    toolsTitle: "A considered toolset.",
    toolsBody:
      "Product marks and technology icons are shown together by category, with no tools added beyond the supplied list.",
    contactEyebrow: "Start a conversation",
    contactTitle: "Have a project in mind?",
    contactBody:
      "For project enquiries, get in touch through the Behance profile and explore the published work there.",
    footerNote: "A portfolio by Ahmed Al-Malah.",
    backToWork: "Back to selected work",
    projectLabel: "Project",
    viewPresentation: "Open identity presentation",
    relatedTitle: "More work",
    contextNote:
      "Project details and responsibilities are limited to what is supported by the supplied artwork. No client results or personal role beyond the stated project type are inferred.",
  },
  ar: {
    nav: { gallery: "المعرض", tools: "الأدوات", work: "الأعمال", digital: "المواقع", about: "نبذة", contact: "تواصل" },
    switch: "English",
    eyebrow: "تصميم إبداعي · سوشيال ميديا · سير عمل مدعوم بالذكاء الاصطناعي",
    headline: "خلّي للشغل معنى.",
    intro:
      "أصمّم مواقع وهويات بصرية ومحتوى للسوشيال ميديا برؤية واضحة، تربط بين الحكاية والنظام والطريقة التي يقابل بها الناس العلامة.",
    primary: "استكشف مختارات الأعمال",
    secondary: "تحميل السيرة الذاتية",
    heroTag: "أحمد الملاح / ممارسة إبداعية",
    proofKicker: "حساب حقيقي. وتحوّل حقيقي.",
    proofTitle: "من مؤشرات متراجعة إلى شهر أفضل.",
    proofBody:
      "تعرض لقطتا إحصاءات فيسبوك الأصليتان الحساب قبل تولّي أحمد مسؤوليته، ثم بعد نحو شهر من العمل. تظل كل نسبة كما تعرضها المنصة لمقارنتها داخل الفترة المحددة.",
    before: "قبل",
    after: "بعد نحو شهر",
    beforeAlt: "لقطة أصلية من إحصاءات فيسبوك تعرض مؤشرات الحساب المتراجعة.",
    afterAlt: "لقطة أصلية من إحصاءات فيسبوك تعرض المؤشرات في الفترة اللاحقة.",
    openImage: "عرض الصورة كاملة",
    featuredEyebrow: "مختارات بعناية",
    featuredTitle: "مختارات الأعمال",
    featuredIntro: "طرق مختلفة لمنح العلامة صوتاً بصرياً واضحاً.",
    identityLabel: "هوية بصرية",
    identityTitle: "أنظمة لكل منها رؤيتها الخاصة.",
    identityIntro:
      "نعرض كل هوية بلغتها البصرية. الأعمال هنا مأخوذة من عروض المشاريع المتاحة.",
    campaignsLabel: "السوشيال ميديا والحملات",
    campaignsTitle: "الانتباه هو البداية فقط.",
    campaignsIntro: "إدارة حسابات وتصميم للسوشيال ميديا، كما يظهر في الأعمال الأصلية.",
    graphicLabel: "تصميم جرافيك",
    graphicTitle: "إطار واحد ممكن يحكي القصة كلها.",
    experimentsLabel: "تجارب إبداعية",
    experimentsTitle: "هوية مستقلة ومختارات محددة.",
    aboutEyebrow: "عن الممارسة الإبداعية",
    aboutTitle: "تفكير إبداعي يتحوّل إلى صورة.",
    aboutBody:
      "يصمّم أحمد الملاح المواقع والهويات البصرية ومحتوى السوشيال ميديا والحملات، ويعمل بسير عمل إبداعي مدعوم بالذكاء الاصطناعي. الفكرة أن يبدأ القرار البصري من سياقه، وأن يحتفظ العمل النهائي بشخصيته.",
    focusTitle: "مجالات العمل",
    focusOne: "تصميم المواقع",
    focusTwo: "حكايات السوشيال ميديا",
    focusThree: "التقنية الإبداعية",
    toolsTitle: "مجموعة أدوات مختارة.",
    toolsBody:
      "تظهر شعارات المنتجات وأيقونات التقنيات حسب الفئة، من دون إضافة أدوات غير موجودة في قائمتك.",
    contactEyebrow: "لنتحدث",
    contactTitle: "عندك مشروع في بالك؟",
    contactBody:
      "للتواصل بخصوص مشروع، استخدم ملف Behance واستكشف الأعمال المنشورة هناك.",
    footerNote: "موقع أعمال أحمد الملاح.",
    backToWork: "العودة إلى مختارات الأعمال",
    projectLabel: "المشروع",
    viewPresentation: "افتح عرض الهوية",
    relatedTitle: "أعمال أخرى",
    contextNote:
      "تقتصر تفاصيل المشاريع والمسؤوليات على ما تدعمه الملفات المتاحة. لا نستنتج نتائج للعميل أو دوراً شخصياً يتجاوز نوع المشروع المذكور.",
  },
} satisfies Record<Locale, Record<string, unknown>>;

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
