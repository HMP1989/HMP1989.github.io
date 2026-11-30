import type { Resume } from "./resume.types";

export const resumeEn: Resume = {
  name: "Haniye Mirzaei",
  title: "Front-End Developer",
  location: "Tehran, Iran",
  intro:
    "I turn Figma designs into fast, responsive, user-focused websites, using AI tools to bring them to launch faster and with greater precision.",
  summary:
    "Front-End Developer with over five years of experience developing modern, responsive, user-focused websites, and a contributor to more than 25 corporate and international projects for clients in the US, Canada, Italy and Turkey. I value teamwork and continuous learning, and I use AI tools to accelerate development without compromising quality.",
  socials: {
    github: { label: "GitHub", href: "https://github.com/HMP1989" },
    // TODO: add LinkedIn profile URL, e.g. { label: "LinkedIn", href: "https://www.linkedin.com/in/..." }
    linkedin: null,
  },
  skills: [
    {
      id: "core",
      title: "Core",
      items: ["HTML5", "CSS3", "Sass", "JavaScript", "TypeScript", "React", "Next.js"],
    },
    {
      id: "ui",
      title: "UI & Styling",
      items: ["Tailwind CSS", "Ant Design", "Bootstrap", "Responsive Design"],
    },
    { id: "animation", title: "Animation", items: ["GSAP", "Framer Motion", "AOS"] },
    { id: "cms", title: "CMS", items: ["WordPress", "PHP"] },
    {
      id: "tools",
      title: "Tools",
      items: ["Git / GitHub", "Figma", "Adobe XD", "Postman", "Swagger", "Trello", "Linear"],
    },
    { id: "ai", title: "AI", items: ["Claude Code", "Cursor", "GitHub Copilot", "ChatGPT", "Gemini", "Higgsfield"] },
  ],
  experience: [
    {
      // TODO: fill in the current position, then set `visible: true`.
      id: "current",
      role: "TODO",
      company: "TODO",
      location: "Tehran",
      period: "TODO – Present",
      highlights: ["TODO"],
      visible: false,
    },
    {
      id: "chatr-nili",
      role: "Front-End Developer",
      company: "Gostareh Chatr Nili",
      location: "Tehran",
      period: "May 2021 – Nov 2026",
      highlights: [
        "Built reusable React components and implemented websites with React, Next.js and WordPress from Figma and Adobe XD designs.",
        "Developed responsive WordPress themes and custom templates with HTML, CSS and JavaScript based on client business needs.",
        "Worked closely with the UI/UX team to improve usability and interface quality.",
      ],
      visible: true,
    },
    {
      id: "simorgh",
      role: "Junior Front-End Developer",
      company: "Simorgh",
      location: "Tehran",
      period: "Jun 2020 – Apr 2021",
      highlights: [
        "Started with a three-month internship and then continued as a Junior Front-End Developer.",
        "Built and optimized website interfaces with HTML, CSS and JavaScript.",
        "Collaborated closely with UI/UX designers and wrote clean, well-documented, maintainable code.",
      ],
      visible: true,
    },
  ],
  education: [
    {
      degree: "B.Sc. in Biology",
      school: "Arak University",
      period: "2009 – 2012",
    },
  ],
  projects: [
    {
      id: "derakht-danesh",
      screens: { desktop: "/projects/derakht-danesh-desktop-v2.jpg", mobile: "/projects/derakht-danesh-mobile.jpg" },
      featured: true,
      name: "Derakht Danesh",
      kind: "website-panel",
      via: "Chatr Nili",
      country: "Iran",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "React", "Django"],
      description:
        "A website for Derakht Danesh school that brings its preschool, girls’ primary and boys’ primary sections together. Its clean, modern custom theme introduces the school’s services and learning environment, and a smart pre-registration form lets parents follow their application’s status. I collaborated on building this project.",
      url: "https://derakhtdanesh.com/",
    },
    {
      id: "avitacase",
      screens: { desktop: "/projects/avitacase-desktop.jpg", mobile: "/projects/avitacase-mobile.jpg" },
      featured: true,
      name: "Avitacase",
      kind: "website-panel",
      via: "Freelance",
      country: "Iran",
      year: 2024,
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Python"],
      description:
        "An automated online shop for phone cases and accessories. The catalogue refreshes itself every 12 hours, and once a customer checks out, the order goes straight to the supplier’s site. I collaborated on building this project.",
      url: "https://www.avitacase.com/",
    },
    {
      // TODO: year, via
      id: "qinvest",
      screens: { desktop: "/projects/qinvest-desktop.jpg", mobile: "/projects/qinvest-mobile.jpg" },
      featured: true,
      name: "qinvest",
      kind: "website-panel",
      country: "Canada",
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "React", "Redux", "Ant Design"],
      description:
        "Qinvest is an investment platform in Canada; my part covered its landing page and the interactive sections of the web app. I collaborated on building this project.",
      url: "https://app.qinvest.biz/",
    },
    {
      // TODO: year, via
      id: "euexpress",
      screens: { desktop: "/projects/euexpress-desktop.jpg", mobile: "/projects/euexpress-mobile.jpg" },
      featured: true,
      name: "euexpress",
      kind: "website-panel",
      country: "Italy",
      tech: ["HTML", "CSS", "JavaScript", "React"],
      description:
        "euExpress is an air-freight company in Italy; my part covered its responsive landing page and the interactive sections of the web app. I collaborated on building this project.",
      url: "https://www.euexpress.it/",
    },
    {
      id: "upperly",
      screens: { desktop: "/projects/upperly-desktop.jpg", mobile: "/projects/upperly-mobile.jpg" },
      featured: true,
      name: "Upperly",
      kind: "website-panel",
      via: "Twelfthdream",
      country: "Canada",
      year: 2021,
      tech: ["WordPress", "React", "Redux", "Ant Design", "PHP", "HTML", "CSS", "JavaScript"],
      description:
        "Upperly helps businesses gather real customer reviews on Google, BBB, Facebook, Yelp and similar platforms. I collaborated on building its website and panel, and it was a rewarding team effort.",
      url: "https://www.upperly.net/",
    },
    {
      id: "parsay-lawyers",
      screens: { desktop: "/projects/parsay-lawyers-desktop.jpg", mobile: "/projects/parsay-lawyers-mobile.jpg" },
      name: "Parsay Lawyers",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "The Parsay law group’s website, rebuilt from the ground up on a fully custom theme.",
      url: "https://parsaylawyers.com/",
    },
    {
      id: "parsay-dad",
      screens: { desktop: "/projects/parsay-dad-desktop.jpg", mobile: "/projects/parsay-dad-mobile.jpg" },
      name: "Parsay Dad Lawyers",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "A website for the Parsay Dad law group with a custom theme in an up-to-date style, tuned for fast loading.",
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
      name: "Dadgar Law Firm",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "Dadgar is a law firm offering services across every area of law. Its website is built to turn visitors into clients through guided multi-step forms and phone calls, and every page and feature was made specifically around its users’ needs.",
      url: "https://dadgar.legal/",
    },
    {
      id: "champion-runners",
      screens: {
        desktop: "/projects/champion-runners-desktop-v2.jpg",
        desktopAspect: "2804/1506",
        mobile: "/projects/champion-runners-mobile-v2.jpg",
      },
      name: "Champion Runners Club",
      kind: "website",
      via: "Chatr Nili",
      country: "Iran",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "WooCommerce"],
      description:
        "A custom-built site for a running community, made at Chatr Nili: members can buy memberships, sign up for events and shop in a fully integrated online store.",
      url: "https://championrunners.com/",
    },
    {
      // TODO: url
      id: "tablosaz",
      screens: { desktop: "/projects/tablosaz-desktop.jpg", mobile: "/projects/tablosaz-mobile.jpg" },
      name: "Aghaye Tablosaz",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "A bespoke website for the Aghaye Tablosaz sign studio. Its modern glassmorphism look reflects the brand’s creative yet professional character.",
    },
    {
      // TODO: url
      id: "charisma",
      screens: { desktop: "/projects/charisma-desktop.jpg", mobile: "/projects/charisma-mobile.jpg" },
      name: "Charisma Lawyers",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "The Charisma law group specialises in contracts. Its website runs on a fully custom theme shaped by the client’s exact requirements, and the user journey leads visitors to sign up and use the client panel.",
    },
    {
      // TODO: url
      id: "edalatdanan",
      screens: { desktop: "/projects/edalatdanan-desktop.jpg", mobile: "/projects/edalatdanan-mobile.jpg" },
      name: "Edalat Danan Law Firm",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2025,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "A complete website for the Edalat Danan law firm across property, family, criminal and civil cases. The custom theme was coded from scratch, with an organised structure, easy-to-reach information and fully optimised speed.",
    },
    {
      id: "faraz-lawyers",
      screens: { desktop: "/projects/faraz-lawyers-desktop.jpg", mobile: "/projects/faraz-lawyers-mobile.jpg" },
      name: "Faraz Lawyers",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "The Faraz law group’s website for its family-law and inheritance services, built on a custom theme with solid SEO, a clear structure, an easy user experience and convincing copy.",
      url: "https://farazlawyers.com/",
    },
    {
      id: "tav-lawyers",
      screens: { desktop: "/projects/tav-lawyers-desktop.jpg", mobile: "/projects/tav-lawyers-mobile.jpg" },
      name: "Tav Lawyers",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "The Tav law group handles tax and property cases. Its custom theme is built around trust, visual clarity and well-organised information, and the site’s full SEO optimisation was also my work.",
      url: "https://tavlawyers.com/",
    },
    {
      // TODO: url: https://www.rgrgroupco.com/ returns 403
      id: "rgr-group",
      screens: { desktop: "/projects/rgr-group-desktop.jpg", mobile: "/projects/rgr-group-mobile.jpg" },
      name: "Rassam Gostar Ravis",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "Rassam Gostar Ravis supplies raw materials to food and industrial businesses. Its website uses a custom theme matched to the client’s taste and gives industrial buyers a simple, transparent and trustworthy experience.",
    },
    {
      // TODO: url
      id: "japanos-dubai",
      screens: { desktop: "/projects/japanos-dubai-desktop.jpg", mobile: "/projects/japanos-dubai-mobile.jpg" },
      name: "Japanos Dubai",
      kind: "website",
      via: "Freelance",
      country: "UAE",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "A bespoke website for a Japanese restaurant in central Dubai, presenting its menu and services in a modern, fast and striking way.",
    },
    {
      // TODO: url
      id: "hamrah-lawyers",
      screens: { desktop: "/projects/hamrah-lawyers-desktop.jpg", mobile: "/projects/hamrah-lawyers-mobile.jpg" },
      name: "Hamrah Lawyers",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "Figma"],
      description:
        "The Hamrah law group covers family, criminal, property, civil and corporate law. Once the client approved the design, the site was built entirely to their preferences.",
    },
    {
      // TODO: url
      id: "rasa-lawyers",
      screens: { desktop: "/projects/rasa-lawyers-desktop.jpg", mobile: "/projects/rasa-lawyers-mobile.jpg" },
      name: "Rasa Lawyers",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "A website for the Rasa law group, which focuses on family cases, built on a custom theme that closely follows the client’s brief.",
    },
    {
      // TODO: url
      id: "misagh-lawyers",
      screens: { desktop: "/projects/misagh-lawyers-desktop.jpg", mobile: "/projects/misagh-lawyers-mobile.jpg" },
      name: "Misagh Lawyers",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2024,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "Figma"],
      description:
        "The Misagh law group focuses on contracts. Starting from the design, I turned it into a custom theme coded entirely by hand, with no page builder, for the best possible performance.",
    },
    {
      id: "list-of-books",
      screens: { desktop: "/projects/list-of-books-desktop.jpg", mobile: "/projects/list-of-books-mobile.jpg" },
      name: "List of Books",
      kind: "app",
      via: "Practice project",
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
        "A responsive book-list manager made with React and Vite. It uses React Bootstrap, react-toastify and uuid, and keeps the data in localStorage.",
      url: "https://hmp1989.github.io/list-of-books/",
    },
    {
      id: "todolist",
      screens: { desktop: "/projects/todolist-desktop.jpg", mobile: "/projects/todolist-mobile.jpg" },
      name: "To-Do List",
      kind: "app",
      via: "Practice project",
      year: 2025,
      practice: true,
      tech: ["React", "Vite", "JavaScript", "Tailwind CSS", "uuid", "HTML", "CSS"],
      description:
        "A clean, responsive to-do list app made with React (Vite) and Tailwind CSS.",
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
        "RW Navigator, built at the international company Twelfthdream, is a platform for managing freight shipping worldwide. I collaborated on building this project and developed several of its key pages.",
    },
    {
      // TODO: url
      id: "nebula-theme",
      screens: { desktop: "/projects/nebula-theme-desktop.jpg", mobile: "/projects/nebula-theme-mobile.jpg" },
      name: "Nebula",
      kind: "theme",
      via: "Insanustu",
      country: "Turkey",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "Elementor"],
      description:
        "A business theme (not a shop) for presenting companies professionally. Custom page-builder widgets make every part of the site editable without code.",
    },
    {
      // TODO: via (Chatr Nili or Insanustu?), country (Turkey?)
      id: "roundium",
      screens: { desktop: "/projects/roundium-desktop.jpg", mobile: "/projects/roundium-mobile.jpg" },
      name: "Roundium",
      kind: "website",
      via: "Chatr Nili",
      country: "Turkey",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "The website of Roundium, a studio that creates digital products and brands and now concentrates on custom AI products, quick prototypes and MVPs.",
      url: "https://roundium.com/",
    },
    {
      id: "iran-arta-lawyers",
      screens: { desktop: "/projects/iran-arta-lawyers-desktop.jpg", mobile: "/projects/iran-arta-lawyers-mobile.jpg" },
      name: "Iran Arta Lawyers",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "I developed the Iran Arta law group’s website on my own, on a fully custom theme. The design is simple and minimal, and every technical SEO basic was applied with care.",
      url: "https://iranartalawyers.com/",
    },
    {
      id: "insanustu",
      screens: { desktop: "/projects/insanustu-desktop.jpg", mobile: "/projects/insanustu-mobile.jpg" },
      name: "Insanustu",
      kind: "website",
      via: "Insanustu",
      country: "Turkey",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "The website of Insanustu, an Istanbul-based software company. Building the company’s own site was one of my core responsibilities, and today it presents Insanustu’s portfolio.",
      url: "https://www.insanustu.co/",
    },
    {
      // limancare.com is now a later rebuild (Next.js, hair-transplant quotes) by others; screenshots are from the design archive of this version.
      id: "limancare",
      screens: { desktop: "/projects/limancare-desktop-v2.jpg", mobile: "/projects/limancare-mobile-v2.jpg" },
      name: "Limancare",
      kind: "website",
      via: "Insanustu",
      country: "Turkey",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "A smart platform that links patients with doctors and clinics, so people can find experienced specialists and book appointments with ease.",
    },
    {
      // TODO: url; via (Chatr Nili or Twelfthdream?)
      id: "mah-art",
      screens: { desktop: "/projects/mah-art-desktop.jpg", mobile: "/projects/mah-art-mobile.jpg" },
      name: "MahArt",
      kind: "panel",
      via: "Chatr Nili",
      country: "Iran",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "The user panel of an online hand-embroidery school, a place to learn the craft and master it.",
    },
    {
      // TODO: url
      id: "alon-architecture",
      screens: { desktop: "/projects/alon-architecture-desktop.jpg", mobile: "/projects/alon-architecture-mobile.jpg" },
      name: "Alon Architecture",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "A web platform where the Alon architecture firm presents its products, courses and services.",
    },
    {
      id: "eghtesad-azad",
      screens: { desktop: "/projects/eghtesad-azad-desktop.jpg", mobile: "/projects/eghtesad-azad-mobile.jpg" },
      name: "Eghtesad Azad",
      kind: "website",
      via: "Freelance",
      country: "Iran",
      year: 2023,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "A news site built on a customised WordPress news theme, bringing the day’s news to a wide audience through a reader-focused design.",
      url: "https://eghtesadazad.com/",
    },
    {
      id: "tavfi",
      screens: { desktop: "/projects/tavfi-desktop.jpg", mobile: "/projects/tavfi-mobile.jpg" },
      name: "Iran Water & Wastewater Treatment",
      kind: "website",
      via: "Chatr Nili",
      country: "Iran",
      year: 2022,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "A full website for Iran Water & Wastewater Treatment that showcases the company’s work: designing, building and installing drinking and industrial water treatment, sanitary and industrial wastewater treatment, prefabricated packages and facilities for sports complexes.",
      url: "https://tavfi.ir/",
    },
    {
      // TODO: url
      id: "good-space-plans",
      screens: { desktop: "/projects/good-space-plans-desktop.jpg", mobile: "/projects/good-space-plans-mobile.jpg" },
      name: "Good Space Plans",
      kind: "website-panel",
      via: "Twelfthdream",
      country: "Canada",
      year: 2022,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "An online interior-design and architecture service. Their old site was slow, so it was rebuilt as a website and client panel where customers go through the interior-design process online.",
    },
    {
      // TODO: tech; url: nouvellelounge.com no longer resolves (domain likely expired, 2026-11-29); screenshot is from the design archive
      id: "nouvelle-lounge",
      screens: { desktop: "/projects/nouvelle-lounge-desktop.jpg", mobile: "/projects/nouvelle-lounge-mobile.jpg" },
      name: "Nouvelle Lounge",
      kind: "website",
      via: "Chatr Nili",
      country: "Iran",
      year: 2021,
      tech: [],
      description:
        "A website and digital menu for Nouvelle Lounge, where guests browse dishes, add them to a cart and show the waiter what they’d like. One of the more special projects I did at Chatr Nili.",
    },
    {
      // TODO: url
      id: "rewardue",
      screens: { desktop: "/projects/rewardue-desktop.jpg", mobile: "/projects/rewardue-mobile.jpg" },
      name: "Rewardue",
      kind: "website-panel",
      via: "Insanustu",
      country: "Turkey",
      year: 2021,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "React"],
      description:
        "Rewardue is a startup whose points-and-rewards system raises employee engagement and motivation. I collaborated on building this project, working on the landing page and user panel.",
    },
    {
      id: "aflak-electric",
      screens: { desktop: "/projects/aflak-electric-desktop.jpg", mobile: "/projects/aflak-electric-mobile.jpg" },
      name: "Aflak Electric Khorasan",
      kind: "website",
      via: "Chatr Nili",
      country: "Iran",
      year: 2021,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "WooCommerce", "Elementor"],
      description:
        "The website of Aflak Electric Khorasan, a cable maker, highlighting its products, achievements and international presence. I built it as a member of the Chatr Nili team.",
      url: "https://aflakelectric.com/",
    },
    {
      // TODO: country, url
      id: "koukou",
      screens: { desktop: "/projects/koukou-desktop.jpg", mobile: "/projects/koukou-mobile.jpg" },
      name: "Koukou",
      kind: "website",
      via: "Chatr Nili",
      year: 2020,
      tech: ["HTML", "CSS", "JavaScript"],
      description:
        "The website of Koukou, which makes charging stations for electric cars, introducing its products and solutions.",
    },
    {
      // TODO: url
      id: "kamran-group",
      screens: { desktop: "/projects/kamran-group-desktop.jpg", mobile: "/projects/kamran-group-mobile.jpg" },
      name: "Kamran Group",
      kind: "website",
      via: "Chatr Nili",
      country: "Iran",
      year: 2020,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "Kamran Group’s website for showcasing and selling its products. Alongside the theme, I built a plugin that manages product manuals and lets users download them.",
    },
    {
      // TODO: url
      id: "marsapply",
      screens: { desktop: "/projects/marsapply-desktop.jpg", mobile: "/projects/marsapply-mobile.jpg" },
      name: "MarsApply",
      kind: "website",
      via: "Insanustu",
      country: "Turkey",
      year: 2020,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "A platform that lets Iranian students apply to Turkish universities directly, without an agency, making the process easier and less expensive.",
    },
    {
      // TODO: url
      id: "nowdoctor",
      screens: { desktop: "/projects/nowdoctor-desktop.jpg", mobile: "/projects/nowdoctor-mobile.jpg" },
      name: "NowDoctor",
      kind: "website",
      via: "Chatr Nili",
      country: "Turkey",
      year: 2019,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "A health-tourism platform that brings patients from all over the world to Iran for treatment, taking care of their hotel stay, hospital referral and journey home.",
    },
    {
      id: "zelmond",
      screens: { desktop: "/projects/zelmond-desktop-v2.jpg", mobile: "/projects/zelmond-mobile.jpg" },
      name: "Zelmond",
      kind: "website",
      via: "Chatr Nili",
      country: "Iran",
      year: 2019,
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "WooCommerce"],
      description:
        "Zelmond’s online store for products like TVs, shavers and hair dryers, built for an easy, pleasant shopping experience.",
      url: "https://zelmond.com/",
    },
    {
      // TODO: year, description, kind
      id: "rechat",
      screens: { desktop: "/projects/rechat-desktop.jpg", mobile: "/projects/rechat-mobile.jpg" },
      name: "Rechat",
      kind: "website",
      via: "Insanustu",
      country: "USA",
      tech: ["WordPress (Custom Templates)", "HTML", "CSS", "JavaScript", "PHP"],
      description:
        "For Rechat, a real-estate platform in the US, I built a collection of custom websites.",
      url: "https://rechat.ai/",
    },
  ],
  builtWith: {
    text: "I designed and directed this project; it was implemented with Claude Code (AI), and I personally reviewed, refined and tested the final result.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
};
