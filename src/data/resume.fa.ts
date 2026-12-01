import type { Resume } from "./resume.types";

export const resumeFa: Resume = {
  name: "هانیه میرزایی",
  title: "توسعه‌دهنده‌ی فرانت‌اند",
  location: "تهران، ایران",
  intro:
    "طرح‌های فیگما را به وب‌سایت‌هایی سریع، واکنش‌گرا و کاربرمحور تبدیل می‌کنم و با بهره‌گیری از ابزارهای هوش مصنوعی، فرایند توسعه را با سرعت و دقت بیشتری تا انتشار نهایی پیش می‌برم.",
  summary:
    "توسعه‌دهنده‌ی فرانت‌اند با بیش از ۵ سال سابقه در توسعه و پیاده‌سازی وب‌سایت‌های مدرن، واکنش‌گرا و کاربرمحور، و مشارکت در بیش از ۲۵ پروژه‌ی شرکتی و بین‌المللی برای مشتریانی از آمریکا، کانادا، ایتالیا و ترکیه. به کار تیمی و یادگیری مستمر علاقه‌مندم و از ابزارهای هوش مصنوعی برای افزایش سرعت توسعه، بدون کاهش کیفیت، بهره می‌گیرم.",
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
      role: "توسعه‌دهنده‌ی فرانت‌اند",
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
      role: "توسعه‌دهنده‌ی فرانت‌اند (جونیور)",
      company: "سیمرغ",
      location: "تهران",
      period: "خرداد ۱۳۹۹ – فروردین ۱۴۰۰",
      highlights: [
        "آغاز همکاری با یک دوره‌ی کارآموزی سه‌ماهه و سپس ادامه‌ی فعالیت به‌عنوان توسعه‌دهنده‌ی فرانت‌اند جونیور.",
        "ساخت و بهینه‌سازی رابط وب‌سایت‌ها با HTML، CSS و JavaScript.",
        "همکاری نزدیک با طراحان UI/UX و نگارش کدی تمیز، مستند و قابل‌نگهداری.",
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
        "وب‌سایتی برای مدرسه‌ی درخت دانش که سه بخش پیش‌دبستان، دبستان دخترانه و دبستان پسرانه را کنار هم معرفی می‌کند. قالب اختصاصی، مدرن و مرتب آن خدمات و فضای آموزشی مدرسه را نشان می‌دهد و فرم هوشمند پیش‌ثبت‌نام امکان پیگیری وضعیت درخواست را به والدین می‌دهد. در ایجاد این پروژه همکاری داشتم.",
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
        "فروشگاه آنلاین و خودکار قاب و لوازم جانبی موبایل. فهرست محصولات هر ۱۲ ساعت خودبه‌خود به‌روز می‌شود و هر سفارش بلافاصله پس از پرداخت در سایت تأمین‌کننده ثبت می‌شود. در ایجاد این پروژه همکاری داشتم.",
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
        "Qinvest یک پلتفرم سرمایه‌گذاری در کانادا است؛ سهم من لندینگ‌پیج و بخش‌های تعاملی وب‌اپلیکیشن آن بود.",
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
        "euExpress یک شرکت حمل بار هوایی در ایتالیا است؛ سهم من لندینگ‌پیج واکنش‌گرا و بخش‌های تعاملی وب‌اپلیکیشن آن بود.",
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
        "Upperly به کسب‌وکارها کمک می‌کند نظرات واقعی مشتریانشان را در گوگل، BBB، فیس‌بوک، Yelp و پلتفرم‌های مشابه جمع کنند. در ایجاد وب‌سایت و پنل آن همکاری داشتم؛ یک کار تیمی ارزشمند بود.",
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
        "وب‌سایت گروه وکلای پارسای که از پایه و روی قالبی کاملاً اختصاصی از نو ساخته شد.",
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
        "وب‌سایت گروه وکلای پارسای داد با قالبی اختصاصی و ظاهری به‌روز که برای بارگذاری سریع بهینه شده است.",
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
      name: "مؤسسه حقوقی دادگر",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "دادگر مؤسسه‌ای حقوقی با خدمات در همه‌ی زمینه‌های حقوقی است. وب‌سایت آن طوری ساخته شده که بازدیدکننده را از طریق فرم‌های چندمرحله‌ای و تماس تلفنی به مشتری تبدیل کند، و همه‌ی صفحات و امکاناتش مخصوص نیاز کاربرانش پیاده‌سازی شده‌اند.",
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
        "سایتی اختصاصی برای جامعه‌ی دوندگان که در چترنیلی ساخته شد؛ اعضا می‌توانند اشتراک بخرند، در رویدادها ثبت‌نام کنند و از فروشگاه آنلاین یکپارچه‌ی آن خرید کنند.",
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
        "وب‌سایتی سفارشی برای مجموعه‌ی آقای تابلوساز که ظاهر مدرن Glassmorphism آن، شخصیت خلاق و در عین حال حرفه‌ای برند را منعکس می‌کند.",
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
        "گروه وکلای کاریزما در حوزه‌ی قراردادها تخصص دارد. وب‌سایت آن روی قالبی کاملاً اختصاصی و بر اساس نیازهای دقیق کارفرما ساخته شده و مسیر کاربری، بازدیدکننده را به ثبت‌نام و استفاده از پنل کاربری می‌رساند.",
    },
    {
      // TODO: url
      id: "edalatdanan",
      screens: { desktop: "/projects/edalatdanan-desktop.jpg", mobile: "/projects/edalatdanan-mobile.jpg" },
      name: "مؤسسه حقوقی عدالت‌دانان",
      kind: "website",
      via: "فریلنسری",
      country: "ایران",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "وب‌سایتی کامل برای مؤسسه‌ی حقوقی عدالت‌دانان در پرونده‌های ملکی، خانواده، کیفری و حقوقی. قالب اختصاصی آن از صفر کدنویسی شده و ساختاری مرتب، دسترسی آسان به اطلاعات و سرعتی کاملاً بهینه دارد.",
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
        "وب‌سایت گروه وکلای فراز برای خدمات خانواده و انحصار وراثت، روی قالبی اختصاصی با سئوی اصولی، ساختار روشن، تجربه‌ی کاربری آسان و متن‌هایی قانع‌کننده.",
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
        "گروه وکلای تاو در پرونده‌های مالیاتی و ملکی فعالیت می‌کند. قالب اختصاصی آن بر پایه‌ی اعتمادسازی، وضوح بصری و اطلاعات منظم ساخته شده و بهینه‌سازی کامل سئوی سایت هم کار من بود.",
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
        "رسام گستر راویس مواد اولیه‌ی صنایع غذایی و صنعتی را تأمین می‌کند. وب‌سایت آن قالبی اختصاصی و هماهنگ با سلیقه‌ی کارفرما دارد و تجربه‌ای ساده، شفاف و قابل‌اعتماد برای خریداران صنعتی فراهم می‌کند.",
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
        "وب‌سایتی سفارشی برای یک رستوران ژاپنی در مرکز دبی که منو و خدمات آن را به شکلی مدرن، سریع و چشم‌گیر معرفی می‌کند.",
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
        "گروه وکلای همراه در حوزه‌های خانواده، کیفری، ملکی، حقوقی و شرکت‌ها فعالیت می‌کند. پس از تأیید طراحی از سوی کارفرما، سایت به‌طور کامل مطابق سلیقه‌ی او پیاده‌سازی شد.",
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
        "وب‌سایت گروه وکلای رسا که بر پرونده‌های خانواده تمرکز دارد، روی قالبی اختصاصی که دقیقاً طبق خواسته‌های کارفرما ساخته شد.",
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
        "گروه وکلای میثاق بر قراردادها تمرکز دارد. از روی طراحی شروع کردم و آن را بدون صفحه‌ساز و کاملاً با کدنویسی دستی به قالبی اختصاصی تبدیل کردم تا بهترین کارایی ممکن را داشته باشد.",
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
        "برنامه‌ای واکنش‌گرا برای مدیریت فهرست کتاب‌ها که با React و Vite ساخته شده؛ از React Bootstrap، react-toastify و uuid استفاده می‌کند و داده‌ها را در localStorage نگه می‌دارد.",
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
        "اپلیکیشن ساده و واکنش‌گرای فهرست کارها (To-Do) که با React (Vite) و Tailwind CSS ساخته شده است.",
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
        "RW Navigator پلتفرمی برای مدیریت حمل بار در سطح جهانی است که در شرکت بین‌المللی Twelfthdream ساخته شد. در ایجاد این پروژه همکاری داشتم و چند صفحه‌ی کلیدی آن را توسعه دادم.",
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
        "پوسته‌ای شرکتی (و نه فروشگاهی) برای معرفی حرفه‌ای کسب‌وکارها؛ ویجت‌های اختصاصی صفحه‌ساز آن امکان ویرایش همه‌ی بخش‌های سایت را بدون کدنویسی فراهم می‌کنند.",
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
        "وب‌سایت Roundium؛ استودیویی که محصولات دیجیتال و برند می‌سازد و امروز تمرکزش روی محصولات اختصاصی هوش مصنوعی، نمونه‌سازی سریع و MVP است.",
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
        "وب‌سایت گروه وکلای ایران‌آرتا را به‌تنهایی و روی قالبی کاملاً سفارشی توسعه دادم؛ طراحی آن ساده و مینیمال است و همه‌ی اصول پایه‌ی سئوی تکنیکال با دقت در آن رعایت شده.",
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
        "وب‌سایت Insanustu، شرکت نرم‌افزاری مستقر در استانبول. ساخت سایت خود شرکت یکی از مسئولیت‌های اصلی من بود و امروز نمونه‌کارهای Insanustu را به نمایش می‌گذارد.",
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
        "پلتفرمی هوشمند که بیماران را به پزشکان و کلینیک‌ها وصل می‌کند تا متخصصان باتجربه را پیدا کنند و به‌آسانی نوبت بگیرند.",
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
        "پنل کاربری یک آموزشگاه آنلاین گلدوزی دستی؛ جایی برای یادگیری این هنر و رسیدن به مهارت در آن.",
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
        "پلتفرمی وب که شرکت معماری الون محصولات، دوره‌های آموزشی و خدماتش را در آن معرفی می‌کند.",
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
        "سایت خبری که روی قالب خبری سفارشی‌شده‌ی وردپرس ساخته شده و اخبار روز را با طراحی خواننده‌محور به مخاطبان گسترده می‌رساند.",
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
        "وب‌سایتی کامل برای شرکت تصفیه آب و فاضلاب ایران که کارهای این شرکت را معرفی می‌کند: طراحی، ساخت و نصب سیستم‌های تصفیه‌ی آب آشامیدنی و صنعتی، تصفیه‌ی فاضلاب بهداشتی و صنعتی، پکیج‌های پیش‌ساخته و تأسیسات مجموعه‌های ورزشی.",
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
        "سرویس آنلاین طراحی داخلی و معماری. سایت قبلی آن کند بود، پس به‌صورت وب‌سایت و پنل مشتری از نو ساخته شد تا مشتریان فرآیند طراحی داخلی را آنلاین پیش ببرند.",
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
        "وب‌سایت و منوی دیجیتال نوول لانژ؛ مهمان‌ها غذاها را مرور می‌کنند، به سبد اضافه می‌کنند و سفارششان را به گارسون نشان می‌دهند. یکی از پروژه‌های متفاوت و ویژه‌ی من در چترنیلی.",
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
        "Rewardue استارتاپی است که با سیستم امتیاز و پاداش، مشارکت و انگیزه‌ی کارکنان را افزایش می‌دهد. در ایجاد این پروژه همکاری داشتم و روی لندینگ‌پیج و پنل کاربری آن کار کردم.",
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
        "وب‌سایت افلاک الکتریک خراسان، تولیدکننده‌ی کابل، که محصولات، افتخارات و حضور بین‌المللی این شرکت را معرفی می‌کند؛ ساخته‌شده به‌عنوان عضوی از تیم چترنیلی.",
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
        "وب‌سایت Koukou، سازنده‌ی ایستگاه‌های شارژ خودروی برقی، برای معرفی محصولات و راهکارهای آن.",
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
        "وب‌سایت گروه کامران برای معرفی و فروش محصولات. در کنار قالب، افزونه‌ای ساختم که دفترچه‌های راهنمای محصولات را مدیریت می‌کند و امکان دانلود آن‌ها را به کاربران می‌دهد.",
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
        "پلتفرمی که دانشجویان ایرانی را از مؤسسه‌های اعزام بی‌نیاز می‌کند تا مستقیم، ساده‌تر و کم‌هزینه‌تر برای دانشگاه‌های ترکیه اقدام کنند.",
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
        "پلتفرم گردشگری سلامت که بیماران را از سراسر دنیا برای درمان به ایران می‌آورد و اقامت در هتل، معرفی به بیمارستان و سفر بازگشت آن‌ها را مدیریت می‌کند.",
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
        "فروشگاه آنلاین زلموند برای محصولاتی مثل تلویزیون، ماشین اصلاح و سشوار، با تجربه‌ی خریدی ساده و دلپذیر.",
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
        "برای Rechat، پلتفرم املاک در آمریکا، مجموعه‌ای از وب‌سایت‌های اختصاصی ساختم.",
      url: "https://rechat.ai/",
    },
  ],
  builtWith: {
    text: "طراحی و هدایت این پروژه بر عهده‌ی من بود؛ پیاده‌سازی با Claude Code (هوش مصنوعی) انجام شد و بازبینی، اصلاح و آزمون نهایی را شخصاً انجام دادم.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
};
