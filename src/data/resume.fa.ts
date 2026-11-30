import type { Resume } from "./resume.types";

export const resumeFa: Resume = {
  name: "هانیه میرزایی",
  title: "توسعه‌دهنده فرانت‌اند",
  location: "تهران، ایران",
  intro:
    "طرح‌های فیگما را به وب‌سایت‌هایی سریع، واکنش‌گرا و کاربرمحور تبدیل می‌کنم و با کمک ابزارهای هوش مصنوعی، کار را سریع‌تر و دقیق‌تر تا انتشار نهایی پیش می‌برم.",
  summary:
    "توسعه‌دهنده فرانت‌اند با بیش از ۵ سال تجربه در طراحی و پیاده‌سازی وب‌سایت‌های مدرن، واکنش‌گرا و کاربرمحور. مشارکت در توسعه بیش از ۲۵ پروژه شرکتی و بین‌المللی برای مشتریانی از آمریکا، کانادا، ایتالیا و ترکیه. علاقه‌مند به کار تیمی و یادگیری مداوم، و استفاده از ابزارهای هوش مصنوعی برای افزایش سرعت توسعه بدون افت کیفیت.",
  email: { user: "", domain: "", tld: "" },
  socials: {
    github: { label: "گیت‌هاب", href: "https://github.com/HMP1989" },
    // TODO: آدرس پروفایل لینکدین، مثلاً { label: "لینکدین", href: "https://www.linkedin.com/in/..." }
    linkedin: null,
  },
  skills: [
    {
      id: "core",
      title: "پایه",
      items: ["HTML5", "CSS3", "Sass", "JavaScript", "TypeScript", "React", "Next.js"],
    },
    {
      id: "ui",
      title: "رابط کاربری و استایل",
      items: ["Tailwind CSS", "Ant Design", "Bootstrap", "Responsive Design"],
    },
    { id: "animation", title: "انیمیشن", items: ["GSAP", "Framer Motion", "AOS"] },
    { id: "cms", title: "سیستم مدیریت محتوا", items: ["WordPress", "PHP"] },
    {
      id: "tools",
      title: "ابزارها",
      items: ["Git / GitHub", "Figma", "Adobe XD", "Postman", "Swagger", "Trello", "Linear"],
    },
    { id: "ai", title: "هوش مصنوعی", items: ["Claude Code", "Cursor", "GitHub Copilot", "ChatGPT", "Gemini", "Higgsfield"] },
  ],
  experience: [
    {
      // TODO: اطلاعات شغل فعلی را وارد کنید و سپس `visible: true` شود.
      id: "current",
      role: "TODO",
      company: "TODO",
      location: "تهران",
      period: "TODO – اکنون",
      highlights: ["TODO"],
      visible: false,
    },
    {
      id: "chatr-nili",
      role: "توسعه‌دهنده فرانت‌اند",
      company: "گستره چترنیلی",
      location: "تهران",
      period: "اردیبهشت ۱۴۰۰ – آبان ۱۴۰۵",
      highlights: [
        "ساخت کامپوننت‌های قابل‌استفاده‌ی مجدد در React و پیاده‌سازی وب‌سایت‌ها با React، Next.js و WordPress بر اساس طراحی‌های Figma و Adobe XD.",
        "توسعه‌ی قالب‌های واکنش‌گرای WordPress و تمپلیت‌های اختصاصی با HTML، CSS و JavaScript، متناسب با نیازهای کسب‌وکار هر مشتری.",
        "همکاری نزدیک با تیم UI/UX برای بهبود تجربه‌ی کاربری و کیفیت رابط.",
      ],
      visible: true,
    },
    {
      id: "simorgh",
      role: "توسعه‌دهنده فرانت‌اند (جونیور)",
      company: "سیمرغ",
      location: "تهران",
      period: "خرداد ۱۳۹۹ – فروردین ۱۴۰۰",
      highlights: [
        "شروع همکاری با یک دوره‌ی کارآموزی سه‌ماهه و سپس ادامه به‌عنوان توسعه‌دهنده‌ی فرانت‌اند جونیور.",
        "ساخت و بهینه‌سازی رابط وب‌سایت‌ها با HTML، CSS و JavaScript.",
        "همکاری نزدیک با طراحان UI/UX و نوشتن کدی تمیز، مستند و قابل‌نگهداری.",
      ],
      visible: true,
    },
  ],
  education: [
    {
      degree: "کارشناسی زیست‌شناسی",
      school: "دانشگاه دولتی اراک",
      period: "۱۳۸۸ – ۱۳۹۱",
    },
  ],
  projects: [
    {
      id: "derakht-danesh",
      screens: { desktop: "/projects/derakht-danesh-desktop-v2.jpg", mobile: "/projects/derakht-danesh-mobile.jpg" },
      featured: true,
      name: "درخت دانش",
      kind: "website-panel",
      via: "چترنیلی",
      country: "ایران",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "React", "Django"],
      description:
        "وب‌سایت مدرسه‌ی درخت دانش با سه بخش پیش‌دبستان، دبستان دخترانه و دبستان پسرانه؛ با قالبی اختصاصی، مدرن و منظم برای معرفی بهتر خدمات و محیط آموزشی، به‌همراه فرم پیش‌ثبت‌نام هوشمند با امکان پیگیری وضعیت. همکاری در ایجاد این پروژه.",
      url: "https://derakhtdanesh.com/",
    },
    {
      id: "avitacase",
      screens: { desktop: "/projects/avitacase-desktop.jpg", mobile: "/projects/avitacase-mobile.jpg" },
      featured: true,
      name: "Avitacase",
      kind: "website-panel",
      via: "فریلنسری",
      country: "ایران",
      year: 2024,
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Python"],
      description:
        "فروشگاه اینترنتی مدرن و خودکار برای فروش قاب و لوازم جانبی موبایل. محصولات هر ۱۲ ساعت به‌صورت خودکار به‌روز می‌شوند و سفارش پس از خرید مستقیم در سایت مرجع ثبت می‌شود. همکاری در ایجاد این پروژه.",
      url: "https://www.avitacase.com/",
    },
    {
      // TODO: year, via
      id: "qinvest",
      screens: { desktop: "/projects/qinvest-desktop.jpg", mobile: "/projects/qinvest-mobile.jpg" },
      featured: true,
      name: "qinvest",
      kind: "website-panel",
      country: "کانادا",
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "React", "Redux", "Ant Design"],
      description:
        "لندینگ‌پیج و بخش‌های تعاملی وب‌اپلیکیشن Qinvest، پلتفرم سرمایه‌گذاری در کانادا. همکاری در ایجاد این پروژه.",
      url: "https://app.qinvest.biz/",
    },
    {
      // TODO: year, via
      id: "euexpress",
      screens: { desktop: "/projects/euexpress-desktop.jpg", mobile: "/projects/euexpress-mobile.jpg" },
      featured: true,
      name: "euexpress",
      kind: "website-panel",
      country: "ایتالیا",
      tech: ["HTML", "CSS", "JavaScript", "React"],
      description:
        "لندینگ‌پیج واکنش‌گرا و بخش‌های تعاملی وب‌اپلیکیشن euExpress، شرکت حمل‌ونقل هوایی بار در ایتالیا. همکاری در ایجاد این پروژه.",
      url: "https://www.euexpress.it/",
    },
    {
      id: "upperly",
      screens: { desktop: "/projects/upperly-desktop.jpg", mobile: "/projects/upperly-mobile.jpg" },
      featured: true,
      name: "Upperly",
      kind: "website-panel",
      via: "Twelfthdream",
      country: "کانادا",
      year: 2021,
      tech: ["WordPress", "React", "Redux", "Ant Design", "PHP", "HTML", "CSS", "JavaScript"],
      description:
        "استارتاپی برای ثبت نظرات واقعی مشتریان در پلتفرم‌هایی مثل گوگل، BBB، فیس‌بوک و Yelp. همکاری در ایجاد وب‌سایت و پنل آن؛ تجربه‌ای عالی از کار تیمی.",
      url: "https://www.upperly.net/",
    },
    {
      id: "parsay-lawyers",
      screens: { desktop: "/projects/parsay-lawyers-desktop.jpg", mobile: "/projects/parsay-lawyers-mobile.jpg" },
      name: "گروه وکلای پارسای",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "بازطراحی کامل وب‌سایت گروه وکلای پارسای با قالبی کاملاً اختصاصی.",
      url: "https://parsaylawyers.com/",
    },
    {
      id: "parsay-dad",
      screens: { desktop: "/projects/parsay-dad-desktop.jpg", mobile: "/projects/parsay-dad-mobile.jpg" },
      name: "گروه وکلای پارسای داد",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت گروه وکلای پارسای داد با قالبی اختصاصی که بر اساس ترندهای روز طراحی شده و سرعت آن به‌طور کامل بهینه شده است.",
      url: "https://parsaydad.com/",
    },
    {
      id: "dadgar",
      screens: {
        desktop: "/projects/dadgar-desktop-v2.jpg",
        desktopAspect: "2796/1492",
        mobile: "/projects/dadgar-mobile.jpg",
      },
      featured: true,
      name: "موسسه حقوقی دادگر",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت مؤسسه‌ی حقوقی دادگر، پلتفرمی جامع برای خدمات حقوقی در همه‌ی حوزه‌ها، با تمرکز بر جذب لید از طریق فرم‌های مرحله‌به‌مرحله و تماس تلفنی. همه‌ی صفحات و امکانات به‌صورت اختصاصی و بر اساس نیاز کاربران پیاده‌سازی شده‌اند.",
      url: "https://dadgar.legal/",
    },
    {
      id: "champion-runners",
      screens: {
        desktop: "/projects/champion-runners-desktop-v2.jpg",
        desktopAspect: "2804/1506",
        mobile: "/projects/champion-runners-mobile-v2.jpg",
      },
      name: "باشگاه دوندگان قهرمان",
      kind: "website",
      via: "چترنیلی",
      country: "ایران",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "WooCommerce"],
      description:
        "وب‌سایت فروشگاهی و اجتماعی برای علاقه‌مندان به دویدن که در چترنیلی به‌صورت اختصاصی طراحی شد؛ با خرید اشتراک، ثبت‌نام در رویدادها و فروشگاه آنلاین یکپارچه.",
      url: "https://championrunners.com/",
    },
    {
      // TODO: url
      id: "tablosaz",
      screens: { desktop: "/projects/tablosaz-desktop.jpg", mobile: "/projects/tablosaz-mobile.jpg" },
      name: "آقای تابلوساز",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت اختصاصی مجموعه‌ی آقای تابلوساز با طراحی مدرن مبتنی بر Glassmorphism که هویت بصری خلاقانه و حرفه‌ای برند را نشان می‌دهد.",
    },
    {
      // TODO: url
      id: "charisma",
      screens: { desktop: "/projects/charisma-desktop.jpg", mobile: "/projects/charisma-mobile.jpg" },
      name: "گروه وکلای کاریزما",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت گروه وکلای کاریزما با تمرکز بر خدمات تخصصی قراردادها؛ با قالبی کاملاً اختصاصی و مطابق نیاز دقیق کارفرما، و تجربه‌ی کاربری‌ای که کاربر را به ثبت‌نام و استفاده از پنل اختصاصی هدایت می‌کند.",
    },
    {
      // TODO: url
      id: "edalatdanan",
      screens: { desktop: "/projects/edalatdanan-desktop.jpg", mobile: "/projects/edalatdanan-mobile.jpg" },
      name: "موسسه حقوقی عدالت‌دانان",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت حقوقی کامل موسسه‌ی عدالت‌دانان در حوزه‌های ملکی، خانواده، کیفری و حقوقی؛ با قالبی اختصاصی که از پایه کدنویسی شده، ساختار منظم، دسترسی ساده به اطلاعات و بهینه‌سازی کامل سرعت.",
    },
    {
      id: "faraz-lawyers",
      screens: { desktop: "/projects/faraz-lawyers-desktop.jpg", mobile: "/projects/faraz-lawyers-mobile.jpg" },
      name: "گروه وکلای فراز",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت گروه وکلای فراز برای معرفی خدمات حقوقی خانواده و انحصار وراثت؛ با قالبی اختصاصی، رعایت دقیق اصول سئو، تجربه‌ی کاربری ساده، ساختار منظم و محتوای متقاعدکننده.",
      url: "https://farazlawyers.com/",
    },
    {
      id: "tav-lawyers",
      screens: { desktop: "/projects/tav-lawyers-desktop.jpg", mobile: "/projects/tav-lawyers-mobile.jpg" },
      name: "گروه وکلای تاو",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت گروه وکلای تاو برای خدمات حقوقی مالیاتی و ملکی؛ با قالبی اختصاصی که بر اعتمادسازی، نظم بصری و ساختار اطلاعاتی قوی تمرکز دارد. بهینه‌سازی کامل سئو هم با من بود.",
      url: "https://tavlawyers.com/",
    },
    {
      // TODO: url: https://www.rgrgroupco.com/ returns 403
      id: "rgr-group",
      screens: { desktop: "/projects/rgr-group-desktop.jpg", mobile: "/projects/rgr-group-mobile.jpg" },
      name: "رسام گستر راویس",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت رسام گستر راویس برای معرفی خدمات تأمین مواد اولیه‌ی صنایع غذایی و صنعتی؛ با قالبی اختصاصی و مطابق سلیقه‌ی کارفرما، و تجربه‌ای ساده، شفاف و اعتمادساز برای کاربران صنعتی.",
    },
    {
      // TODO: url
      id: "japanos-dubai",
      screens: { desktop: "/projects/japanos-dubai-desktop.jpg", mobile: "/projects/japanos-dubai-mobile.jpg" },
      name: "رستوران Japanos Dubai",
      kind: "website",
      via: "فریلنسری",
      country: "امارات",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "طراحی اختصاصی برای یک رستوران ژاپنی در قلب دبی؛ تجربه‌ای مدرن، سریع و چشم‌نواز برای معرفی منو و خدمات.",
    },
    {
      // TODO: url
      id: "hamrah-lawyers",
      screens: { desktop: "/projects/hamrah-lawyers-desktop.jpg", mobile: "/projects/hamrah-lawyers-mobile.jpg" },
      name: "گروه وکلای همراه",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "Figma"],
      description:
        "وب‌سایت گروه وکلای همراه با خدمات تخصصی خانواده، کیفری، ملکی، حقوقی و شرکت‌ها. ابتدا طراحی انجام شد و پس از تأیید کارفرما، سایت کاملاً اختصاصی و مطابق سلیقه‌ی او پیاده‌سازی شد.",
    },
    {
      // TODO: url
      id: "rasa-lawyers",
      screens: { desktop: "/projects/rasa-lawyers-desktop.jpg", mobile: "/projects/rasa-lawyers-mobile.jpg" },
      name: "گروه وکلای رسا",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت گروه وکلای رسا با تمرکز بر دعاوی خانواده؛ با قالبی اختصاصی و کاملاً مطابق خواسته‌های کارفرما.",
    },
    {
      // TODO: url
      id: "misagh-lawyers",
      screens: { desktop: "/projects/misagh-lawyers-desktop.jpg", mobile: "/projects/misagh-lawyers-mobile.jpg" },
      name: "گروه وکلای میثاق",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "Figma"],
      description:
        "وب‌سایت حقوقی گروه وکلای میثاق با تمرکز بر قراردادها. کار را از طراحی شروع کردم و آن را بدون هیچ صفحه‌سازی و تماماً با کدنویسی به قالبی اختصاصی تبدیل کردم تا بهترین عملکرد را داشته باشد.",
    },
    {
      id: "list-of-books",
      screens: { desktop: "/projects/list-of-books-desktop.jpg", mobile: "/projects/list-of-books-mobile.jpg" },
      name: "List of Books",
      kind: "app",
      via: "پروژه‌ی تمرینی",
      year: 2025,
      practice: true,
      tech: [
        "React",
        "Vite",
        "JavaScript",
        "React Bootstrap",
        "React Toastify",
        "uuid",
        "HTML",
        "CSS",
      ],
      description:
        "اپلیکیشن واکنش‌گرای React (ساخته‌شده با Vite) برای مدیریت فهرست کتاب‌ها، با استفاده از React Bootstrap، react-toastify و uuid و ذخیره‌ی داده‌ها در localStorage.",
      url: "https://hmp1989.github.io/list-of-books/",
    },
    {
      id: "todolist",
      screens: { desktop: "/projects/todolist-desktop.jpg", mobile: "/projects/todolist-mobile.jpg" },
      name: "To-Do List",
      kind: "app",
      via: "پروژه‌ی تمرینی",
      year: 2025,
      practice: true,
      tech: ["React", "Vite", "JavaScript", "Tailwind CSS", "uuid", "HTML", "CSS"],
      description:
        "اپلیکیشن ساده و واکنش‌گرای مدیریت کارها (To-Do) ساخته‌شده با React (Vite) و Tailwind CSS.",
      url: "https://hmp1989.github.io/todolist/",
    },
    {
      // TODO: country, url
      id: "rw-navigator",
      screens: { desktop: "/projects/rw-navigator-desktop.jpg", mobile: "/projects/rw-navigator-mobile.jpg" },
      name: "RW Navigator",
      kind: "panel",
      via: "Twelfthdream",
      year: 2023,
      tech: ["React", "Django"],
      description:
        "پلتفرم تخصصی مدیریت حمل‌ونقل جهانی بار که در شرکت بین‌المللی Twelfthdream توسعه داده شد. همکاری در ایجاد این پروژه و پیاده‌سازی بخشی از صفحات کلیدی آن.",
    },
    {
      // TODO: url
      id: "nebula-theme",
      screens: { desktop: "/projects/nebula-theme-desktop.jpg", mobile: "/projects/nebula-theme-mobile.jpg" },
      name: "Nebula",
      kind: "theme",
      via: "Insanustu",
      country: "ترکیه",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "Elementor"],
      description:
        "پوسته‌ی شرکتی (نه فروشگاهی) برای معرفی حرفه‌ای کسب‌وکارها؛ با ویجت‌های اختصاصی صفحه‌ساز، تا همه‌ی بخش‌های سایت بدون کدنویسی قابل مدیریت باشد.",
    },
    {
      // TODO: via (Chatr Nili or Insanustu?), country (Turkey?)
      id: "roundium",
      screens: { desktop: "/projects/roundium-desktop.jpg", mobile: "/projects/roundium-mobile.jpg" },
      name: "Roundium",
      kind: "website",
      via: "چترنیلی",
      country: "ترکیه",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت Roundium، استودیویی برای ساخت محصولات دیجیتال و برند که امروز روی محصولات اختصاصی هوش مصنوعی، نمونه‌های اولیه‌ی سریع و MVP تمرکز دارد.",
      url: "https://roundium.com/",
    },
    {
      id: "iran-arta-lawyers",
      screens: { desktop: "/projects/iran-arta-lawyers-desktop.jpg", mobile: "/projects/iran-arta-lawyers-mobile.jpg" },
      name: "گروه وکلای ایران‌آرتا",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت گروه وکلای ایران‌آرتا که به‌صورت مستقل توسعه دادم؛ با قالبی کاملاً سفارشی و طراحی ساده و مینیمال، که همه‌ی مبانی سئوی تکنیکال در آن با دقت رعایت شده است.",
      url: "https://iranartalawyers.com/",
    },
    {
      id: "insanustu",
      screens: { desktop: "/projects/insanustu-desktop.jpg", mobile: "/projects/insanustu-mobile.jpg" },
      name: "Insanustu",
      kind: "website",
      via: "Insanustu",
      country: "ترکیه",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت شرکت Insanustu، شرکت توسعه‌ی نرم‌افزار در استانبول. طراحی وب‌سایت خود شرکت یکی از مسئولیت‌های اصلی من بود و امروز فضایی برای نمایش نمونه‌کارهای Insanustu است.",
      url: "https://www.insanustu.co/",
    },
    {
      // limancare.com is now a later rebuild (Next.js, hair-transplant quotes) by others; screenshots are from the design archive of this version.
      id: "limancare",
      screens: { desktop: "/projects/limancare-desktop-v2.jpg", mobile: "/projects/limancare-mobile-v2.jpg" },
      name: "Limancare",
      kind: "website",
      via: "Insanustu",
      country: "ترکیه",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "پلتفرمی هوشمند میان بیماران، پزشکان و کلینیک‌ها؛ کاربران به‌راحتی نوبت رزرو می‌کنند و متخصصان باتجربه را پیدا می‌کنند.",
    },
    {
      // TODO: url; via (Chatr Nili or Twelfthdream?)
      id: "mah-art",
      screens: { desktop: "/projects/mah-art-desktop.jpg", mobile: "/projects/mah-art-mobile.jpg" },
      name: "MahArt",
      kind: "panel",
      via: "چترنیلی",
      country: "ایران",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "پنل کاربری پلتفرم آموزش آنلاین گلدوزی دستی؛ مرجعی برای یادگیری و تسلط بر این هنر.",
    },
    {
      // TODO: url
      id: "alon-architecture",
      screens: { desktop: "/projects/alon-architecture-desktop.jpg", mobile: "/projects/alon-architecture-mobile.jpg" },
      name: "گروه معماری الون",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "پلتفرمی برای شرکت معماری الون تا محصولات، آموزش‌ها و خدماتش را در وب معرفی کند.",
    },
    {
      id: "eghtesad-azad",
      screens: { desktop: "/projects/eghtesad-azad-desktop.jpg", mobile: "/projects/eghtesad-azad-mobile.jpg" },
      name: "اقتصاد آزاد",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت خبری روی قالب خبری سفارشی‌سازی‌شده‌ی وردپرس که اخبار روز را با طراحی کاربرمحور به مخاطبان زیادی می‌رساند.",
      url: "https://eghtesadazad.com/",
    },
    {
      id: "tavfi",
      screens: { desktop: "/projects/tavfi-desktop.jpg", mobile: "/projects/tavfi-mobile.jpg" },
      name: "شرکت تصفیه آب و فاضلاب ایران",
      kind: "website",
      via: "چترنیلی",
      country: "ایران",
      year: 2022,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایت جامع شرکت تصفیه آب و فاضلاب ایران برای معرفی خدمات طراحی، ساخت و اجرای سیستم‌های تصفیه‌ی آب شرب و صنعتی، تصفیه‌ی فاضلاب بهداشتی و صنعتی، پکیج‌های پیش‌ساخته و تأسیسات مجتمع‌های ورزشی.",
      url: "https://tavfi.ir/",
    },
    {
      // TODO: url
      id: "good-space-plans",
      screens: { desktop: "/projects/good-space-plans-desktop.jpg", mobile: "/projects/good-space-plans-mobile.jpg" },
      name: "Good Space Plans",
      kind: "website-panel",
      via: "Twelfthdream",
      country: "کانادا",
      year: 2022,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "پلتفرم آنلاین طراحی داخلی و معماری. بازطراحی نسخه‌ی قبلی که پرفورمنس پایینی داشت؛ وب‌سایت و پنل کاربری برای ثبت آنلاین فرآیند طراحی داخلی توسط مشتریان.",
    },
    {
      // TODO: tech; url: nouvellelounge.com no longer resolves (domain likely expired, 2026-11-29); screenshot is from the design archive
      id: "nouvelle-lounge",
      screens: { desktop: "/projects/nouvelle-lounge-desktop.jpg", mobile: "/projects/nouvelle-lounge-mobile.jpg" },
      name: "نوول لانژ",
      kind: "website",
      via: "چترنیلی",
      country: "ایران",
      year: 2021,
      tech: [],
      description:
        "وب‌سایت و منوی دیجیتال نوول لانژ؛ مشتریان منو را مرور می‌کنند، غذاها را به سبد اضافه می‌کنند و انتخابشان را به گارسون نشان می‌دهند. از کارهای مدرن و خاص من در چترنیلی.",
    },
    {
      // TODO: url
      id: "rewardue",
      screens: { desktop: "/projects/rewardue-desktop.jpg", mobile: "/projects/rewardue-mobile.jpg" },
      name: "Rewardue",
      kind: "website-panel",
      via: "Insanustu",
      country: "ترکیه",
      year: 2021,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "React"],
      description:
        "استارتاپی برای سیستم امتیاز و پاداش کارمندان که مشارکت و انگیزه‌ی آن‌ها را بالا می‌برد. همکاری در ایجاد این پروژه، در بخش لندینگ‌پیج و پنل کاربری.",
    },
    {
      id: "aflak-electric",
      screens: { desktop: "/projects/aflak-electric-desktop.jpg", mobile: "/projects/aflak-electric-mobile.jpg" },
      name: "افلاک الکتریک خراسان",
      kind: "website",
      via: "چترنیلی",
      country: "ایران",
      year: 2021,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "WooCommerce", "Elementor"],
      description:
        "وب‌سایت گروه افلاک الکتریک خراسان، تولیدکننده‌ی کابل، برای نمایش دستاوردها، محصولات و حضور جهانی این شرکت؛ به‌عنوان بخشی از تیم چترنیلی.",
      url: "https://aflakelectric.com/",
    },
    {
      // TODO: country, url
      id: "koukou",
      screens: { desktop: "/projects/koukou-desktop.jpg", mobile: "/projects/koukou-mobile.jpg" },
      name: "Koukou",
      kind: "website",
      via: "چترنیلی",
      year: 2020,
      tech: ["HTML", "CSS", "JavaScript"],
      description:
        "وب‌سایت شرکت Koukou، سازنده‌ی دستگاه‌های شارژ خودروهای برقی، برای معرفی محصولات و راه‌حل‌های آن.",
    },
    {
      // TODO: url
      id: "kamran-group",
      screens: { desktop: "/projects/kamran-group-desktop.jpg", mobile: "/projects/kamran-group-mobile.jpg" },
      name: "گروه کامران",
      kind: "website",
      via: "چترنیلی",
      country: "ایران",
      year: 2020,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایتی برای نمایش و فروش محصولات گروه کامران. علاوه بر قالب، افزونه‌ای برای دفترچه‌ی راهنمای محصولات و دانلود آن توسط کاربر توسعه دادم.",
    },
    {
      // TODO: url
      id: "marsapply",
      screens: { desktop: "/projects/marsapply-desktop.jpg", mobile: "/projects/marsapply-mobile.jpg" },
      name: "MarsApply",
      kind: "website",
      via: "Insanustu",
      country: "ترکیه",
      year: 2020,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "پلتفرمی که نیاز به موسسه‌های اعزام دانشجو را از بین می‌برد و اقدام متقاضیان ایرانی برای دانشگاه‌های ترکیه را ساده‌تر و ارزان‌تر می‌کند.",
    },
    {
      // TODO: url
      id: "nowdoctor",
      screens: { desktop: "/projects/nowdoctor-desktop.jpg", mobile: "/projects/nowdoctor-mobile.jpg" },
      name: "NowDoctor",
      kind: "website",
      via: "چترنیلی",
      country: "ترکیه",
      year: 2019,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "پلتفرم گردشگری سلامت که بیماران را از سراسر جهان به ایران می‌آورد؛ از اقامت در هتل و معرفی بیمارستان تا بازگشت پس از درمان.",
    },
    {
      id: "zelmond",
      screens: { desktop: "/projects/zelmond-desktop-v2.jpg", mobile: "/projects/zelmond-mobile.jpg" },
      name: "زلموند",
      kind: "website",
      via: "چترنیلی",
      country: "ایران",
      year: 2019,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "WooCommerce"],
      description:
        "وب‌سایت فروشگاهی گروه زلموند برای فروش محصولاتی مثل تلویزیون، ماشین اصلاح و سشوار، با تجربه‌ی خرید کاربرپسند.",
      url: "https://zelmond.com/",
    },
    {
      // TODO: year, description, kind
      id: "rechat",
      screens: { desktop: "/projects/rechat-desktop.jpg", mobile: "/projects/rechat-mobile.jpg" },
      name: "Rechat",
      kind: "website",
      via: "Insanustu",
      country: "آمریکا",
      tech: ["WordPress (Custom Templates)", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "ساخت مجموعه‌ای از وب‌سایت‌های اختصاصی برای Rechat، یک پلتفرم املاک در آمریکا.",
      url: "https://rechat.ai/",
    },
  ],
  builtWith: {
    text: "طراحی و هدایت پروژه با خودم بود، پیاده‌سازی با Claude Code (هوش مصنوعی) انجام شد و در نهایت بازبینی، اصلاح و تست را خودم انجام دادم.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
};
