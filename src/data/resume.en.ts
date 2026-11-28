import type { Resume } from "./resume.types";

export const resumeEn: Resume = {
  name: "Haniye Mirzaei",
  title: "Front-End Developer",
  location: "Tehran, Iran",
  intro:
    "I design and build calm, responsive, user-focused websites — from Figma to production.",
  summary:
    "Front-End Developer with 5+ years of experience designing and building modern, responsive, user-focused websites. Contributed to 25+ corporate and international projects for clients in the US, Canada, Italy, Oman and Turkey. I enjoy working in teams, keep learning, and use AI tools to ship faster without compromising quality.",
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
    { id: "cms", title: "CMS", items: ["WordPress"] },
    {
      id: "tools",
      title: "Tools",
      items: ["Git / GitHub", "Figma", "Adobe XD", "Postman", "Swagger", "Trello", "Linear"],
    },
    { id: "ai", title: "AI", items: ["Claude Code", "Cursor", "GitHub Copilot"] },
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
      period: "May 2021 – Jun 2026",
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
      // TODO: confirm the exact university name.
      school: "Arak",
      period: "2009 – 2012",
    },
  ],
  projects: [
    {
      id: "qinvest",
      name: "qinvest",
      country: "Canada",
      tech: ["WordPress", "React"],
      description:
        "Landing page in WordPress and interactive parts of the web app in React.",
      url: "https://app.qinvest.biz/",
    },
    {
      id: "upperly",
      name: "upperly",
      country: "Canada",
      tech: ["WordPress", "React"],
      description:
        "Contributed to the WordPress landing page and React front-end of a production web app.",
      url: "https://www.upperly.net/",
    },
    {
      id: "euexpress",
      name: "euexpress",
      country: "Italy",
      tech: ["WordPress", "React"],
      description: "Responsive WordPress landing page plus React components for the web app.",
      url: "https://www.euexpress.it/",
    },
    {
      id: "derakht-danesh",
      name: "Derakht Danesh",
      country: "Iran",
      tech: ["WordPress", "React"],
      description:
        "WordPress landing page and React front-end contributions for a production platform.",
      url: "https://derakhtdanesh.com/",
    },
    {
      id: "nouvelle-lounge",
      name: "Nouvelle Lounge",
      country: "Iran",
      // TODO: confirm the technologies used for Nouvelle Lounge.
      tech: [],
      description:
        "Restaurant website: page implementation and integration of site sections.",
      url: "https://nouvellelounge.com/",
    },
    {
      id: "rechat",
      name: "Rechat",
      country: "USA",
      tech: ["WordPress (Custom Templates)"],
      description:
        "Customized WordPress templates and page structures for a US real-estate platform.",
      url: "https://rechat.ai/",
    },
    {
      id: "dadgar",
      name: "Dadgar",
      country: "Iran",
      tech: ["WordPress"],
      description: "Built the site structure and content pages for a legal website.",
      url: "https://dadgar.legal/",
    },
    {
      id: "limancare",
      name: "LimanCare",
      country: "Turkey",
      tech: ["WordPress"],
      description: "Set up the site and built responsive pages based on the content structure.",
      url: "https://limancare.com/",
    },
    {
      id: "eftekhari",
      name: "Eftekhari International Law Office",
      country: "Oman",
      tech: ["WordPress"],
      description:
        "Customized a legal theme and built services and about pages with a responsive layout.",
      url: "https://vakiloman.com/",
    },
  ],
  builtWith: {
    text: "Designed and directed by me, implemented with Claude Code (AI), then reviewed, refined and tested by me.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
};
