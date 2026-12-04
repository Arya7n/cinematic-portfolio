import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    items: ["JavaScript", "TypeScript"],
  },
  {
    id: "frontend",
    title: "Frontend development",
    items: [
      "React.js",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Three.js",
      "React Three Fiber",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "backend",
    title: "Backend development",
    items: [
      "Node.js",
      "Nest.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "WebSockets",
      "Microservices",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    items: [
      "MongoDB",
      "PostgreSQL",
      "pgvector",
      "SQLite",
      "Prisma",
      "Drizzle",
      "Mongoose",
    ],
  },
  {
    id: "infra",
    title: "Infrastructure and DevOps",
    items: [
      "Docker",
      "Redis",
      "BullMQ",
      "AWS (S3, SES)",
      "Neon",
      "Vercel",
      "PM2",
    ],
  },
  {
    id: "tools",
    title: "Tools and technologies",
    items: [
      "Git",
      "GitHub",
      "Electron",
      "Postman",
      "Firebase",
      "Linux",
      "Chrome Extensions",
      "Vitest",
    ],
  },
];
