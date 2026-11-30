import type { Resume } from "./resume.types";

export const resumeEn: Resume = {
  name: "Haniye Mirzaei",
  title: "Front-End Developer",
  location: "Tehran, Iran",
  intro:
    "I turn Figma designs into fast, responsive, user-focused websites, and use AI tools to take them to launch faster without cutting corners.",
  summary:
    "Front-End Developer with 5+ years of experience designing and building modern, responsive, user-focused websites. Contributed to 25+ corporate and international projects for clients in the US, Canada, Italy and Turkey. I enjoy working in teams, keep learning, and use AI tools to ship faster without compromising quality.",
  email: { user: "", domain: "", tld: "" },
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
        "Worked with the UI/UX team to improve usability and interface quality.",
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
        "Started as an intern for 3 months, then joined as a Junior Front-End Developer.",
        "Built and optimized website interfaces with HTML, CSS and JavaScript.",
        "Collaborated closely with UI/UX designers; wrote clean, documented, maintainable code.",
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
        "Website for Derakht Danesh school with three sections: preschool, girls’ primary and boys’ primary. A modern, well-organized custom theme that presents the school and its services, plus a smart pre-registration form with status tracking. I collaborated on building this project.",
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
        "A modern, automated online store for phone cases and accessories. Products sync automatically every 12 hours, and each order is placed directly on the supplier’s site after checkout. I collaborated on building this project.",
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
        "The landing page and interactive parts of the web app for Qinvest, an investment platform in Canada. I collaborated on building this project.",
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
        "The responsive landing page and interactive parts of the web app for euExpress, an air-freight company in Italy. I collaborated on building this project.",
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
        "A startup that helps businesses collect genuine customer reviews on platforms like Google, BBB, Facebook and Yelp. I collaborated on building its website and panel, a great team experience.",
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
        "A complete redesign of the Parsay law group’s website on a fully custom theme.",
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
        "The Parsay Dad law group’s website on a custom theme, designed around current trends and fully optimized for speed.",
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
        "Website for the Dadgar law firm, a full platform for legal services in every field, built to capture leads through step-by-step forms and phone calls. Every page and feature was custom-built around what its users need.",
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
        "A shop and community website for runners, custom-built at Chatr Nili, with memberships, event sign-ups and a fully integrated online store.",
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
        "A custom website for the Aghaye Tablosaz sign studio, with a modern glassmorphism design that shows off the brand’s creative, professional identity.",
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
        "Website for the Charisma law group, focused on contract services. A fully custom theme built to the client’s exact needs, with a user flow that guides visitors toward signing up for the client panel.",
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
        "A full legal website for the Edalat Danan law firm covering property, family, criminal and civil law. A custom theme coded from scratch, with clear structure, easy access to information and full speed optimization.",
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
        "Website for the Faraz law group, presenting family-law and inheritance services. A custom theme with careful SEO, a simple user experience, clear structure and persuasive content.",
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
        "Website for the Tav law group, offering tax and property legal services. A custom theme focused on trust, visual order and strong information structure. I also handled the full SEO optimization.",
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
        "Website for Rassam Gostar Ravis, a supplier of raw materials for the food and industrial sectors. A custom theme built to the client’s taste, with a simple, clear and trustworthy experience for industrial buyers.",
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
        "A custom design for a Japanese restaurant in the heart of Dubai: a modern, fast and eye-catching way to present the menu and services.",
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
        "Website for the Hamrah law group, covering family, criminal, property, civil and corporate law. The design came first and, after client approval, the site was built fully tailored to the client.",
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
        "Website for the Rasa law group, focused on family-law cases, on a custom theme built entirely to the client’s brief.",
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
        "A legal website for the Misagh law group, focused on contracts. I started from the design and turned it into a custom theme, hand-coded without any page builder for the best performance.",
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
        "A responsive React app (built with Vite) for managing a list of books, using React Bootstrap, react-toastify and uuid, with data persistence via localStorage.",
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
        "A simple and responsive to-do app built with React (Vite) and Tailwind CSS.",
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
        "A platform for managing global freight shipping, built at the international company Twelfthdream. I collaborated on building this project and implemented several of its key pages.",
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
        "A corporate (not e-commerce) theme for presenting businesses professionally, with custom page-builder widgets so every part of the site can be managed without code.",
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
        "Website for Roundium, a studio that builds digital products and brands, now focused on custom AI products, fast prototypes and MVPs.",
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
        "Website for the Iran Arta law group, developed independently on a fully custom theme. A simple, minimal design with every technical-SEO fundamental carefully applied.",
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
        "Website of Insanustu, a software company based in Istanbul. Designing the company’s own site was one of my main responsibilities, and it now showcases Insanustu’s portfolio.",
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
        "A smart platform connecting patients, doctors and clinics, where users can easily book appointments and find experienced specialists.",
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
        "User panel for an online platform that teaches hand embroidery, a resource for learning and mastering the craft.",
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
        "A platform for the Alon architecture firm to present its products, courses and services on the web.",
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
        "A news website on a customized WordPress news theme that delivers daily news to a large readership with a user-focused design.",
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
        "A comprehensive website for Iran Water & Wastewater Treatment, presenting the company’s design, build and installation of drinking and industrial water treatment, sanitary and industrial wastewater treatment, prefabricated packages and sports-complex facilities.",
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
        "An online interior-design and architecture platform. A redesign of their earlier, slow site: a website and user panel where clients submit their interior-design process online.",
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
        "Website and digital menu for Nouvelle Lounge. Guests browse the menu, add dishes to a cart and show their order to the waiter. One of my more distinctive projects at Chatr Nili.",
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
        "A startup offering a points-and-rewards system that boosts employee engagement and motivation. I collaborated on building this project, on its landing page and user panel.",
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
        "Website for Aflak Electric Khorasan, a cable manufacturer, showcasing its achievements, products and global reach. Built as part of the Chatr Nili team.",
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
        "Website for Koukou, a maker of electric-vehicle chargers, presenting its products and solutions.",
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
        "A website where Kamran Group presents and sells its products. Besides the theme, I developed a plugin for product manuals and their downloads.",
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
        "A platform that removes the need for study-abroad agencies, making it simpler and cheaper for Iranian applicants to apply to Turkish universities.",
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
        "A medical-tourism platform that brings patients from around the world to Iran, handling hotel stays, hospital referrals and the trip home after treatment.",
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
        "An online store for Zelmond, selling products such as TVs, shavers and hair dryers with a user-friendly shopping experience.",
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
        "Built a collection of custom websites for Rechat, a US real-estate platform.",
      url: "https://rechat.ai/",
    },
  ],
  builtWith: {
    text: "Designed and directed by me, implemented with Claude Code (AI), then reviewed, refined and tested by me.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
};
