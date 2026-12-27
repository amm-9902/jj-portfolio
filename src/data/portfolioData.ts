export type SkillIconKey = "code" | "database" | "tools" | "layers";

export interface NavItem {
  id: string;
  label: string;
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  desc: string;
  type: "Education" | "Experience";
}

export interface ProjectItem {
  id: number;
  title: string;
  desc: string;
  details: string;
  highlights: string[];
  tags: string[];
  img: string;
  metrics: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  category: string;
  icon: SkillIconKey;
  items: string[];
}

// data/portfolioData.ts

export const PORTFOLIO_DATA = {
  brand: {
    initials: "AMM.",
    fullName: "Aung Myint Myat",
    footerTech: "React, Tailwind & Three.js",
  },
  nav: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Work" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ] as NavItem[],
  hero: {
    eyebrow: "Welcome to my digital space",
    title: "Aung Myint Myat.",
    subtitle:
      "Full-Stack Developer and Computer Science student building interactive learning platforms and scalable digital products.",
    primaryCta: { label: "View My Work", href: "#projects" },
    secondaryCta: { label: "Download Resume", href: "/resume.pdf" },
  },
  about: {
    journeyTitle: "The Journey",
    journeyParagraphs: [
      "I'm a software developer currently pursuing a B.Sc. in Computer Science at Rangsit University (expected 2027). Before starting my degree, I jumped directly into commercial software development in 2023, working on language-education applications built for everyday learners.",
      "Since then, I've delivered independent freelance projects and am currently building Nova, an interactive language-learning platform. Combining hands-on industry work with formal computer science studies keeps my engineering grounded in both solid fundamentals and real user needs.",
    ],
    focusTitle: "Focus Areas",
    focusParagraphs: [
      "My core strength lies in crafting responsive, full-stack applications—especially interactive EdTech products where smooth lesson flows, clean state management, and engaging UI directly shape how people learn.",
      "I enjoy working end-to-end across frontend interfaces, backend APIs, and data modeling, focusing on maintainable architecture that scales cleanly as products evolve.",
    ],
  },
  experiences: [
    {
      id: 1,
      role: "Software Developer", // TODO: Adjust if Full-Stack / Mobile / Co-Founder
      company: "Nova",
      period: "2025 – 2027",
      desc: "Developing an interactive language-education application focused on gamified lessons, structured progression, and engaging daily learning experiences.",
      type: "Experience",
    },
    {
      id: 2,
      role: "B.Sc. in Computer Science",
      company: "Rangsit University",
      period: "2025 – Expected 2028",
      desc: "Pursuing a bachelor's degree in Computer Science, strengthening foundations in data structures, algorithms, database systems, and software architecture.",
      type: "Education",
    },
    {
      id: 3,
      role: "Freelance Software Developer",
      company: "Independent / Client Projects",
      period: "2025",
      desc: "Designed and delivered custom software solutions for clients end-to-end, handling technical scoping, frontend and backend development, and deployment.",
      type: "Experience",
    },
    {
      id: 4,
      role: "Software Developer", // TODO: Adjust to your exact title at Anaget
      company: "Anaget",
      period: "2023 – 2024",
      desc: "Worked on language-education app development, building interactive learning features, refining user interfaces, and maintaining core application functionality.",
      type: "Experience",
    },
  ] as ExperienceItem[],

  // TODO: Replace with your real personal projects & Nova/freelance showcases
  projects: [
    {
      id: 1,
      title: "Neon Nexus",
      desc: "A futuristic e-commerce platform built with Next.js and Three.js featuring real-time 3D product configuration and AR previews.",
      details:
        "Placeholder case study overview. Replace with the problem you solved, architecture choices, and technical challenges overcome.",
      highlights: [
        "Real-time 3D product configurator with instanced geometry",
        "Optimistic cart updates and sub-second page transitions",
        "Responsive WebGL fallbacks for low-power mobile devices",
      ],
      tags: ["React", "Three.js", "WebGL", "Next.js"],
      img: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&q=80&w=800",
      metrics: "Increased user engagement by 150%",
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: 2,
      title: "Algorithmic Botanica",
      desc: "An interactive generative art installation that grows unique digital flora based on real-time weather data inputs.",
      details:
        "Placeholder case study overview. Replace with how external APIs or data streams drive the application.",
      highlights: [
        "Custom GLSL shaders reacting to live meteorological telemetry",
        "Deterministic seed sharing so visitors can bookmark snapshots",
      ],
      tags: ["GLSL", "Canvas API", "Math", "Data Viz"],
      img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800",
      metrics: "Featured on Awwwards Site of the Day",
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: 3,
      title: "Quantum Ledger",
      desc: "A high-performance dashboard for a fintech startup, rendering complex real-time datasets with zero layout shifts.",
      details:
        "Placeholder case study overview. Replace with backend/database design, state management, and performance tuning.",
      highlights: [
        "Virtualized tables and memoized charts for 100k+ records",
        "Strict TypeScript contracts across API and UI layers",
      ],
      tags: ["TypeScript", "React", "D3.js", "Tailwind"],
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      metrics: "Handles 100k+ data points at 60fps",
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
  ] as ProjectItem[],

  // TODO: Update with the exact frameworks/languages you use across Nova, Anaget & personal work
  skills: [
    {
      category: "Frontend",
      icon: "code",
      items: [
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
      ],
    },
    {
      category: "Backend & Databases",
      icon: "database",
      items: ["Node.js", "MongoDB", "PostgreSQL", "REST APIs", "Data Modeling"],
    },
    {
      category: "Tools & Workflow",
      icon: "tools",
      items: ["Git", "Docker", "Figma", "CI/CD"],
    },
  ] as SkillGroup[],

  // TODO: Add your real email, social profiles, and Formspree/Web3Forms endpoint
  contact: {
    blurb:
      "Currently open for new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll get back to you as soon as I can!",
    email: "hello@example.com",
    linkedinUrl: "https://linkedin.com",
    githubUrl: "https://github.com",
    formEndpoint: "",
  },
};
