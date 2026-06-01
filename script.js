const body = document.body;
const themeToggle = document.querySelector("#theme-toggle");
const langToggle = document.querySelector("#lang-toggle");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const navLinks = document.querySelectorAll(".site-nav a");
const revealElements = document.querySelectorAll(".reveal");

const translations = {
  en: {
    brand: "Yomna Rabah",
    navAbout: "About",
    navProjects: "Projects",
    navGallery: "Gallery",
    navSkills: "Skills",
    navExperience: "Experience",
    navContact: "Contact",
    heroEyebrow: "Architectural Portfolio",
    heroTitle: "Designing spaces that feel thoughtful, human, and calm.",
    heroText:
      "I am Yomna Rabah, a recent architecture graduate with a strong passion for architectural design, visualization, and artistic creativity. I enjoy turning ideas into clear, elegant, and functional spaces.",
    viewCv: "View CV",
    viewProjectWork: "View Project Work",
    quickProfile: "Quick Profile",
    degreeLabel: "Degree:",
    degreeValue: "Bachelor of Architecture (2026)",
    focusLabel: "Focus:",
    focusValue: "Design + 3D Visualization",
    locationLabel: "Location:",
    locationValue: "Syria",
    languagesLabel: "Languages:",
    languagesValue: "Arabic, English",
    aboutEyebrow: "About",
    aboutTitle: "Creative architect with a practical mindset.",
    aboutText:
      "I combine architectural planning with visual storytelling to communicate projects clearly. Through studio projects and internship experience, I have built confidence in developing concepts, preparing drawings, and delivering compelling presentations.",
    projectsEyebrow: "Academic Projects",
    projectsTitle: "Selected design work",
    filterAll: "All",
    filterHealthcare: "Healthcare",
    filterSustainable: "Sustainable",
    filterPublic: "Public Space",
    p1Title: "Specialized Oncology Hospital",
    p1Text:
      "Designed a patient-centered hospital with efficient medical workflows, clear zoning, and supportive healing spaces.",
    p1Tools: "Tools: AutoCAD, Revit",
    p2Title: "Sustainable Environmental Research Center",
    p2Text:
      "Proposed an eco-focused research facility integrating sustainable strategies and landscape responsiveness.",
    p2Tools: "Tools: Lumion, Photoshop",
    p3Title: "Public Park Design",
    p3Text:
      "Developed a public landscape concept that encourages community interaction, recreation, and spatial comfort.",
    p3Tools: "Tools: 3D Visualization, Concept Design",
    p4Title: "Bus Station Design",
    p4Text: "Created a functional transit hub focused on accessibility, user flow, and modern form.",
    p4Tools: "Tools: Architectural Planning",
    galleryEyebrow: "Visual Gallery",
    galleryTitle: "Project atmosphere and concept moods",
    galleryNote:
      "Replace these preview images with your actual renders anytime by editing the image files in the assets folder.",
    galleryCap1: "Healthcare planning concept",
    galleryCap2: "Environmental integration concept",
    galleryCap3: "Public park and landscape concept",
    galleryCap4: "Transit flow and form concept",
    showcaseEyebrow: "Animated Showcase",
    showcaseTitle: "Design principles in motion",
    showcase1: "Human comfort first",
    showcase2: "Clear circulation logic",
    showcase3: "Calm material expression",
    showcase4: "Sustainable planning mindset",
    showcase5: "Artistic drawing spirit",
    showcase6: "Visual storytelling",
    skillsEyebrow: "Skills",
    skillsTitle: "Software and strengths",
    expEyebrow: "Experience & Education",
    expTitle: "Current journey",
    e1Title: "Intern Architect — Vertex Design",
    e1Text:
      "Currently receiving practical training and gaining experience in architectural design processes and office workflow.",
    e2Title: "Bachelor's Degree in Architecture — Arab International University",
    e2Text: "Graduation year: 2026",
    e3Title: "Activities & Achievements",
    e3Text:
      "Participated in an art exhibition with a hand-drawn portrait of Nelson Mandela and continue practicing artistic drawing.",
    contactTitle: "Let's design meaningful spaces together.",
    contactText: "Open to internship and junior architect opportunities.",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formSend: "Send Message",
    whatsappCta: "Chat on WhatsApp",
    downloadCv: "Download CV",
    themeLight: "Calm Mode",
    themeDark: "Light Calm",
    langButton: "AR",
  },
  ar: {
    brand: "يمنى رباح",
    navAbout: "نبذة",
    navProjects: "المشاريع",
    navGallery: "المعرض",
    navSkills: "المهارات",
    navExperience: "الخبرات",
    navContact: "تواصل",
    heroEyebrow: "ملف أعمال هندسي",
    heroTitle: "تصميم مساحات مدروسة وإنسانية وهادئة.",
    heroText:
      "أنا يمنى رباح، خريجة عمارة حديثا لدي شغف قوي بالتصميم المعماري والإظهار البصري والإبداع الفني. أستمتع بتحويل الأفكار إلى مساحات واضحة وأنيقة وعملية.",
    viewCv: "عرض السيرة الذاتية",
    viewProjectWork: "عرض ملف المشاريع",
    quickProfile: "نبذة سريعة",
    degreeLabel: "الدرجة:",
    degreeValue: "بكالوريوس هندسة معمارية (2026)",
    focusLabel: "التركيز:",
    focusValue: "التصميم + الإظهار ثلاثي الأبعاد",
    locationLabel: "الموقع:",
    locationValue: "سوريا",
    languagesLabel: "اللغات:",
    languagesValue: "العربية، الإنجليزية",
    aboutEyebrow: "نبذة",
    aboutTitle: "معمارية مبدعة بعقلية عملية.",
    aboutText:
      "أجمع بين التخطيط المعماري والسرد البصري لعرض المشاريع بوضوح. ومن خلال مشاريع الجامعة والتدريب العملي اكتسبت ثقة في تطوير الأفكار وتحضير المخططات وتقديم عروض قوية.",
    projectsEyebrow: "المشاريع الأكاديمية",
    projectsTitle: "أعمال مختارة",
    filterAll: "الكل",
    filterHealthcare: "الرعاية الصحية",
    filterSustainable: "الاستدامة",
    filterPublic: "الفراغ العام",
    p1Title: "مشروع مشفى متخصص بالأورام",
    p1Text:
      "تصميم مشفى يركز على راحة المريض وكفاءة الحركة الطبية مع تنظيم واضح للوظائف ومساحات داعمة للتعافي.",
    p1Tools: "الأدوات: أوتوكاد، ريفيت",
    p2Title: "مركز أبحاث بيئي مستدام",
    p2Text:
      "اقتراح مركز بحثي صديق للبيئة يدمج استراتيجيات الاستدامة مع الاستجابة للمشهد الطبيعي.",
    p2Tools: "الأدوات: لوميـون، فوتوشوب",
    p3Title: "تصميم حديقة عامة",
    p3Text:
      "تطوير مفهوم حديقة عامة يعزز التفاعل المجتمعي والترفيه والراحة المكانية.",
    p3Tools: "الأدوات: إظهار ثلاثي الأبعاد، تطوير المفهوم",
    p4Title: "تصميم محطة باص",
    p4Text: "تصميم محطة نقل عملية وسهلة الوصول تركّز على انسيابية الحركة والشكل المعماري الحديث.",
    p4Tools: "الأدوات: التخطيط المعماري",
    galleryEyebrow: "المعرض البصري",
    galleryTitle: "أجواء المشاريع ومفاهيمها",
    galleryNote:
      "يمكنك استبدال صور المعاينة الحالية بإظهارك الحقيقي في أي وقت عبر تعديل ملفات الصور داخل مجلد assets.",
    galleryCap1: "مفهوم تخطيط الرعاية الصحية",
    galleryCap2: "مفهوم الدمج البيئي",
    galleryCap3: "مفهوم الحديقة والمنظر الطبيعي",
    galleryCap4: "مفهوم حركة النقل والشكل",
    showcaseEyebrow: "عرض متحرك",
    showcaseTitle: "مبادئ التصميم في حركة مستمرة",
    showcase1: "راحة الإنسان أولا",
    showcase2: "منطق حركة واضح",
    showcase3: "تعبير مادي هادئ",
    showcase4: "فكر تخطيطي مستدام",
    showcase5: "روح الرسم الفني",
    showcase6: "سرد بصري للمشروع",
    skillsEyebrow: "المهارات",
    skillsTitle: "البرامج ونقاط القوة",
    expEyebrow: "الخبرة والتعليم",
    expTitle: "رحلتي الحالية",
    e1Title: "متدربة عمارة — Vertex Design",
    e1Text:
      "أتلقى حاليا تدريبا عمليا وأكتسب خبرة في عمليات التصميم المعماري وسير العمل المكتبي.",
    e2Title: "بكالوريوس عمارة — الجامعة العربية الدولية",
    e2Text: "سنة التخرج: 2026",
    e3Title: "أنشطة وإنجازات",
    e3Text:
      "شاركت في معرض فني ببورتريه مرسوم يدويا لنيلسون مانديلا، وأواصل تطوير الرسم الفني.",
    contactTitle: "لنصمم مساحات ذات معنى معا.",
    contactText: "متاحة لفرص التدريب والعمل المعماري المبتدئ.",
    formName: "الاسم",
    formEmail: "البريد الإلكتروني",
    formMessage: "الرسالة",
    formSend: "إرسال الرسالة",
    whatsappCta: "تواصل عبر واتساب",
    downloadCv: "تحميل السيرة الذاتية",
    themeLight: "وضع هادئ",
    themeDark: "إضاءة هادئة",
    langButton: "EN",
  },
};

function applyLanguage(lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    const value = translations[lang][key];
    if (!value) return;
    node.textContent = value;
  });

  const dark = body.classList.contains("dark");
  themeToggle.textContent = dark ? translations[lang].themeDark : translations[lang].themeLight;
  langToggle.textContent = translations[lang].langButton;
  localStorage.setItem("portfolio-lang", lang);
}

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
}
const savedLang = localStorage.getItem("portfolio-lang") || "en";
applyLanguage(savedLang);

themeToggle.addEventListener("click", () => {
  const dark = body.classList.toggle("dark");
  localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  const activeLang = document.documentElement.lang || "en";
  themeToggle.textContent = dark
    ? translations[activeLang].themeDark
    : translations[activeLang].themeLight;
});

langToggle.addEventListener("click", () => {
  const current = document.documentElement.lang || "en";
  applyLanguage(current === "en" ? "ar" : "en");
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
    });
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => sectionObserver.observe(element));

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", active);
      });
    });
  },
  { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
);

document.querySelectorAll("main section[id]").forEach((section) => navObserver.observe(section));
