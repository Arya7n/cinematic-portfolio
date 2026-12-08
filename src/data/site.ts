import { profile } from "./profile";

export const site = {
  name: "Aryan — Cinematic Portfolio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-arya7n.vercel.app",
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
