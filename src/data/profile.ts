import type { Education, SocialLink, Stat, Strength } from "@/types";

export const profile = {
  name: "Aryan",
  title: "Software Engineer — Full Stack · Backend-focused",
  shortTitle: "Software Engineer",
  location: "Mohali, Punjab",
  availability: "Open to opportunities",
  heroHeadline: "I BUILD WHAT'S NEXT.",
  contactHeadline: "LET'S BUILD SOMETHING EXTRAORDINARY.",
  statusLine:
    "Currently at PSQUARE — open to full-time roles where clean systems and shipping speed both matter.",
  contactIntro:
    "Open to full-time roles and interesting backend or full-stack opportunities. Prefer email for first contact.",
  summary:
    "Software Engineer with 1.5+ years of experience building scalable backend systems and modern web apps using Node.js, TypeScript, NestJS, React, and Next.js. Experienced in microservices, WebSockets, Redis, Docker, PostgreSQL, and MongoDB — focused on backend architecture, performance, and shipping real products.",
  metaDescription:
    "Aryan is a Software Engineer focused on scalable backends with Node.js, TypeScript, NestJS, Redis, Docker, and AWS.",
  email: "aryan11jr@gmail.com",
  phone: "+91 78763 89507",
  phoneHref: "tel:+917876389507",
  resume: "/resume.pdf",
  portfolioOs: "https://aryan-portfolio-os.vercel.app/",
  focusStack: [
    "Node.js",
    "TypeScript",
    "NestJS",
    "React",
    "Next.js",
    "Electron",
    "MongoDB",
    "PostgreSQL",
    "Prisma",
    "Redis",
    "Docker",
    "WebSockets",
    "Three.js",
    "Neon",
    "AWS",
    "Microservices",
  ],
} as const;

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Arya7n" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aryan-46191b265",
  },
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "Resume", href: profile.resume },
];

export const stats: Stat[] = [
  { value: 1.5, suffix: "+", label: "Years of experience", decimals: 1 },
  { value: 15, suffix: "+", label: "Personal projects shipped" },
  { value: 4, suffix: "+", label: "Live production apps" },
];

export const strengths: Strength[] = [
  {
    id: "backend",
    title: "Backend systems",
    description:
      "Node.js, TypeScript, and NestJS services with clean architecture, REST APIs, WebSockets, and microservices that hold up in production.",
  },
  {
    id: "performance",
    title: "Performance",
    description:
      "MongoDB tuning, Redis caching, and BullMQ jobs — measurable gains on query speed and API response time.",
  },
  {
    id: "shipping",
    title: "Product shipping",
    description:
      "From document-processing pipelines and developer CLIs to DevTools extensions and Three.js experiences — building end-to-end and shipping live.",
  },
];

export const education: Education = {
  degree: "B.Tech in Information Technology",
  institution: "CGC Landran",
  location: "Mohali",
  start: "June 2021",
  end: "June 2025",
  gpa: "7.5 / 10",
};
