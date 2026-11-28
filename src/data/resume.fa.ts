import type { Resume } from "./resume.types";

export const resumeFa: Resume = {
  name: "هانیه میرزایی",
  title: "توسعه‌دهنده فرانت‌اند",
  location: "تهران، ایران",
  intro:
    "وب‌سایت‌هایی آرام، واکنش‌گرا و کاربرمحور طراحی و پیاده‌سازی می‌کنم؛ از فیگما تا انتشار نهایی.",
  summary:
    "توسعه‌دهنده فرانت‌اند با بیش از ۵ سال تجربه در طراحی و پیاده‌سازی وب‌سایت‌های مدرن، واکنش‌گرا و کاربرمحور. مشارکت در توسعه بیش از ۲۵ پروژه شرکتی و بین‌المللی برای مشتریانی از آمریکا، کانادا، ایتالیا، عمان و ترکیه. علاقه‌مند به کار تیمی و یادگیری مداوم، و استفاده از ابزارهای هوش مصنوعی برای افزایش سرعت توسعه بدون افت کیفیت.",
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
    { id: "cms", title: "سیستم مدیریت محتوا", items: ["WordPress"] },
    {
      id: "tools",
      title: "ابزارها",
      items: ["Git / GitHub", "Figma", "Adobe XD", "Postman", "Swagger", "Trello", "Linear"],
    },
    { id: "ai", title: "هوش مصنوعی", items: ["Claude Code", "Cursor", "GitHub Copilot"] },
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
      period: "اردیبهشت ۱۴۰۰ – خرداد ۱۴۰۵",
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
      // TODO: نام دقیق دانشگاه را تأیید کنید.
      school: "اراک",
      period: "۱۳۸۸ – ۱۳۹۱",
    },
  ],
  projects: [
    {
      id: "qinvest",
      name: "qinvest",
      country: "کانادا",
      tech: ["WordPress", "React"],
      description:
        "لندینگ‌پیج با WordPress و پیاده‌سازی بخش‌های تعاملی وب‌اپلیکیشن با React.",
      url: "https://app.qinvest.biz/",
    },
    {
      id: "upperly",
      name: "upperly",
      country: "کانادا",
      tech: ["WordPress", "React"],
      description:
        "مشارکت در ساخت لندینگ‌پیج WordPress و فرانت‌اند React یک وب‌اپلیکیشن فعال.",
      url: "https://www.upperly.net/",
    },
    {
      id: "euexpress",
      name: "euexpress",
      country: "ایتالیا",
      tech: ["WordPress", "React"],
      description: "لندینگ‌پیج واکنش‌گرا با WordPress به‌همراه کامپوننت‌های React برای وب‌اپلیکیشن.",
      url: "https://www.euexpress.it/",
    },
    {
      id: "derakht-danesh",
      name: "درخت دانش",
      country: "ایران",
      tech: ["WordPress", "React"],
      description:
        "ساخت لندینگ‌پیج WordPress و مشارکت در فرانت‌اند React یک پلتفرم فعال.",
      url: "https://derakhtdanesh.com/",
    },
    {
      id: "nouvelle-lounge",
      name: "نوول لانژ",
      country: "ایران",
      // TODO: تکنولوژی‌های استفاده‌شده در Nouvelle Lounge را تأیید کنید.
      tech: [],
      description: "وب‌سایت رستوران: پیاده‌سازی صفحات و یکپارچه‌سازی بخش‌های مختلف سایت.",
      url: "https://nouvellelounge.com/",
    },
    {
      id: "rechat",
      name: "Rechat",
      country: "آمریکا",
      tech: ["WordPress (Custom Templates)"],
      description:
        "شخصی‌سازی تمپلیت‌ها و ساختار صفحات WordPress برای یک پلتفرم املاک در آمریکا.",
      url: "https://rechat.ai/",
    },
    {
      id: "dadgar",
      name: "دادگر",
      country: "ایران",
      tech: ["WordPress"],
      description: "طراحی ساختار سایت و ساخت صفحات محتوایی برای یک وب‌سایت حقوقی.",
      url: "https://dadgar.legal/",
    },
    {
      id: "limancare",
      name: "LimanCare",
      country: "ترکیه",
      tech: ["WordPress"],
      description: "راه‌اندازی سایت و ساخت صفحات واکنش‌گرا بر اساس ساختار محتوا.",
      url: "https://limancare.com/",
    },
    {
      id: "eftekhari",
      name: "دفتر حقوقی بین‌المللی اسدالله افتخاری",
      country: "عمان",
      tech: ["WordPress"],
      description:
        "شخصی‌سازی یک قالب حقوقی و ساخت صفحات خدمات و درباره‌ی ما با چیدمان واکنش‌گرا.",
      url: "https://vakiloman.com/",
    },
  ],
  builtWith: {
    text: "طراحی و هدایت پروژه با خودم بود، پیاده‌سازی با Claude Code (هوش مصنوعی) انجام شد و در نهایت بازبینی، اصلاح و تست را خودم انجام دادم.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
};
