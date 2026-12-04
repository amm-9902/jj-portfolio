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
      "Full-Stack Developer and Computer Science Student building elegant, scalable, and meaningful solutions.",
    primaryCta: { label: "View My Work", href: "#projects" },
    secondaryCta: { label: "Download Resume", href: "/resume.pdf" },
  },
  about: {
    journeyTitle: "The Journey",
    journeyParagraphs: [
      "Dummy bio paragraph 1 — replace with your academic background and path into software engineering.",
      "Dummy bio paragraph 2 — replace with what motivates you and how you approach building software.",
    ],
    focusTitle: "Focus Areas",
    focusParagraphs: [
      "Dummy focus paragraph 1 — replace with your core engineering strengths (full-stack web, databases, system design, etc.).",
      "Dummy focus paragraph 2 — replace with community work, side interests, or leadership roles.",
    ],
  },
  experiences: [
    {
      id: 1,
      role: "Computer Science Student",
      company: "Rangsit University",
      period: "Present",
      desc: "Pursuing a BSc in Computer Science, focusing on software development, data structures, and algorithms through hands-on engineering projects.",
      type: "Education",
    },
    {
      id: 2,
      role: "Role Placeholder",
      company: "Organization Placeholder",
      period: "2024 – Present",
      desc: "Replace with your real experience, achievements, and measurable impact.",
      type: "Experience",
    },
    {
      id: 3,
      role: "Software Engineer",
      company: "Previous Company (Placeholder)",
      period: "Past",
      desc: "Worked on building scalable web applications and internal tools. Replace with specific highlights.",
      type: "Experience",
    },
  ] as ExperienceItem[],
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
      items: ["Node.js", "Java", "PostgreSQL", "REST APIs", "Data Modeling"],
    },
    {
      category: "Tools & Workflow",
      icon: "tools",
      items: ["Git", "Docker", "Linux", "Figma", "CI/CD"],
    },
  ] as SkillGroup[],
  contact: {
    blurb:
      "Currently open for new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll get back to you as soon as I can!",
    email: "hello@example.com",
    linkedinUrl: "https://linkedin.com",
    githubUrl: "https://github.com",
    // Paste a Formspree or Web3Forms endpoint here when ready to receive real emails
    formEndpoint: "",
  },
};
