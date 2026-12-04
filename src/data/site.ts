import { profile } from "./profile";

export const site = {
  name: "Aryan — Cinematic Portfolio",
  url: "https://github.com/Arya7n/cinematic-portfolio",
  locale: "en_US",
  title: `${profile.name} — ${profile.shortTitle}`,
  description: profile.metaDescription,
  keywords: [
    "Aryan",
    "Software Engineer",
    "Full Stack Developer",
    "NestJS",
    "Node.js",
    "TypeScript",
    "Portfolio",
  ],
} as const;
