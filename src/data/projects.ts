import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "devtunnel",
    slug: "devtunnel",
    title: "DevTunnel",
    featured: true,
    description:
      "Self-hosted ngrok-style tunneling platform — secure public access to local apps via CLI and web dashboard. Real-time HTTP tunneling over WebSockets, JWT + API key auth, NestJS/PostgreSQL/Redis backend, and live traffic inspection.",
    tech: [
      "TypeScript",
      "NestJS",
      "Next.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Docker",
      "WebSockets",
    ],
    github: "https://github.com/Arya7n/devtunnel",
    overview:
      "A self-hosted tunneling platform that exposes local applications through a CLI and web dashboard with live traffic inspection.",
    contribution: [
      "Built real-time HTTP tunneling over WebSockets with dynamic subdomain registration, request forwarding, and automatic reconnection.",
      "Implemented JWT authentication, API key authorization, and secure CLI–WebSocket communication.",
      "Designed NestJS + PostgreSQL (Prisma) + Redis backend for tunnel management and metadata caching.",
      "Developed a Next.js dashboard for monitoring active tunnels and inspecting live HTTP traffic.",
    ],
    architectureNotes: [
      "CLI registers a tunnel session and maintains a persistent WebSocket channel.",
      "Gateway forwards public HTTP requests into the local process through the open tunnel.",
      "Redis caches tunnel metadata; PostgreSQL stores durable session and auth records.",
    ],
  },
  {
    id: "cursor-tracker",
    slug: "cursor-tracker",
    title: "Cursor Tracker",
    featured: true,
    description:
      "Company hub for Cursor usage — a desktop/CLI agent on each PC reads local Cursor data and reports only aggregates (plan, %, billing cycle) to a Next.js dashboard on Neon Postgres. Cursor login tokens never leave the machine.",
    tech: [
      "TypeScript",
      "Next.js",
      "Electron",
      "Node.js",
      "PostgreSQL",
      "Neon",
      "Vercel",
    ],
    github: "https://github.com/Arya7n/cursor-tracker",
    live: "https://cursor-tracker-nu.vercel.app",
    overview:
      "Privacy-first usage hub that keeps Cursor login tokens on-device while syncing only aggregate plan metrics to a shared dashboard.",
    placeholders: [
      "Detailed architecture diagrams and challenge write-ups are not published on the source portfolio — expand when available.",
    ],
  },
  {
    id: "whoport",
    slug: "whoport",
    title: "whoport",
    featured: true,
    description:
      "CLI and local dashboard that shows what holds a TCP port — process, project, uptime, and Docker container — and stops it safely. Protects system processes, re-checks before stopping, and uses docker stop for containers. Zero runtime dependencies.",
    tech: ["TypeScript", "Node.js", "CLI", "React", "Tailwind", "Docker"],
    github: "https://github.com/Arya7n/Who-Port",
    overview:
      "Local developer utility that identifies and safely stops whatever is holding a TCP port, including Docker containers.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "request-replay",
    slug: "request-replay",
    title: "RequestReplay",
    featured: true,
    description:
      "Chrome DevTools extension that captures network requests, redacts tokens and cookies, copies a safe cURL command, and diffs two responses by status, headers, and JSON. Optional Express compare API restricted to the extension's origin.",
    tech: [
      "TypeScript",
      "React",
      "WXT",
      "Chrome DevTools",
      "Express",
      "Zod",
      "Vitest",
    ],
    github: "https://github.com/Arya7n/Request-replay",
    overview:
      "DevTools extension for safe request capture, redaction, cURL export, and response diffing.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "orbital-07",
    slug: "orbital-07",
    title: "ORBITAL-07",
    featured: true,
    description:
      "Interactive deep-space research station where the 3D environment is the interface — explore the station in real time with post-processing and cinematic motion.",
    tech: [
      "TypeScript",
      "Next.js",
      "React Three Fiber",
      "Three.js",
      "GSAP",
      "Zustand",
    ],
    github: "https://github.com/Arya7n/space-station",
    live: "https://orbital07.vercel.app/",
    overview:
      "Cinematic WebGL research-station experience where navigation and UI live inside the 3D environment.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "apex",
    slug: "apex",
    title: "APEX",
    featured: true,
    description:
      "Premium motorcycle intelligence platform — browse machines, compare specs, and explore a modern product experience built for riders and enthusiasts.",
    tech: ["TypeScript", "React", "Next.js", "Tailwind"],
    github: "https://github.com/Arya7n/APEX",
    live: "https://apex-bikes.vercel.app/",
    overview:
      "Product experience for browsing and comparing motorcycles with a premium interface.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "portfolio-os",
    slug: "portfolio-os",
    title: "Portfolio OS",
    featured: true,
    description:
      "Interactive portfolio that boots as a desktop OS — windowed apps for experience, projects, and skills, a working terminal, recruiter mode, and Three.js wallpaper scenes.",
    tech: ["TypeScript", "React", "Three.js", "Zustand", "Vite"],
    github: "https://github.com/Arya7n/portfolio-Os",
    live: "https://aryan-portfolio-os.vercel.app/",
    overview:
      "Desktop-OS style portfolio with windowed apps, terminal, recruiter mode, and Three.js wallpapers.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "jobmate",
    slug: "jobmate",
    title: "JobMate",
    description:
      "Local-first Chrome extension that stores your profile and resumes on-device, autofills job applications with confidence-based field detection, and tracks submissions — no backend or analytics.",
    tech: ["TypeScript", "React", "WXT", "Chrome Extension", "IndexedDB"],
    github: "https://github.com/Arya7n/JobMate",
    overview:
      "Local-first job application assistant that keeps profile and resume data on-device.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "time-machine",
    slug: "time-machine",
    title: "Time Machine",
    description:
      "Immersive interactive site that travels through time — drag the timeline, scroll, or use the keys and the entire interface morphs with the year.",
    tech: ["TypeScript", "React", "Three.js", "GSAP", "Framer Motion"],
    github: "https://github.com/Arya7n/time-travel",
    live: "https://time-travel-sage.vercel.app",
    overview:
      "Timeline-driven immersive site where the interface transforms with the selected year.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "cmiygl",
    slug: "cmiygl",
    title: "CMIYGL",
    description:
      "Make your own Call Me If You Get Lost passport ID — upload a photo, add your name, and download a high-res card.",
    tech: ["TypeScript", "React", "Vite", "Tailwind"],
    github: "https://github.com/Arya7n/CMIYGL",
    live: "https://cmiygl-arya7n.vercel.app",
    overview:
      "Creative passport-card generator inspired by Call Me If You Get Lost.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "cartify",
    slug: "cartify",
    title: "Cartify",
    description:
      "Full-stack e-commerce platform with JWT auth, Razorpay payments, admin dashboard, invoice generation, and role-based access.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT", "Razorpay"],
    github: "https://github.com/Arya7n/cartify",
    live: "https://cartifymern.vercel.app/",
    overview:
      "MERN e-commerce platform with payments, admin tools, invoices, and RBAC.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "one-piece",
    slug: "one-piece",
    title: "One Piece",
    description:
      "Three.js One Piece–inspired open world — play as Luffy and Zoro, explore islands, swim, smash barrels, and sail the Going Merry.",
    tech: ["Three.js", "JavaScript", "Vite"],
    github: "https://github.com/Arya7n/one-piece",
    live: "https://onepiece3js.vercel.app/",
    overview:
      "Browser-based open-world experience inspired by One Piece, built with Three.js.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "veloce",
    slug: "veloce",
    title: "Veloce",
    description:
      "Interactive showcase for super and hyper cars — explore vehicles, listen to their engines, and learn what makes each machine special.",
    tech: ["JavaScript", "React"],
    github: "https://github.com/Arya7n/veloce",
    live: "https://veloce-beta-cyan.vercel.app/",
    overview:
      "Interactive automotive showcase with vehicle exploration and engine sound design.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "hrms",
    slug: "hrms",
    title: "HRMS",
    description:
      "Human resource management dashboard for day-to-day HR workflows — built for clarity and operational speed.",
    tech: ["React", "Node.js", "JavaScript"],
    github: "https://github.com/Arya7n/HRMS",
    live: "https://hrms-three-black.vercel.app",
    overview:
      "HR dashboard focused on clear day-to-day operational workflows.",
    placeholders: [
      "Detailed case-study sections are not available from the source portfolio.",
    ],
  },
  {
    id: "patent-research-workspace",
    slug: "patent-research-workspace",
    title: "Patent Research Workspace",
    status: "in-progress",
    description:
      "Analyst workspace for patent claim charts — upload a patent and prior-art PDFs, split claims into clauses, run vector search over extracted passages, and export a two-column chart to Word or PDF. NestJS API, BullMQ worker pipeline, and a Next.js frontend in a pnpm monorepo.",
    tech: [
      "TypeScript",
      "NestJS",
      "Next.js",
      "BullMQ",
      "Redis",
      "PostgreSQL",
      "pgvector",
      "Drizzle",
      "Python",
      "Docker",
    ],
    github: "https://github.com/Arya7n/patent-dev",
    overview:
      "In-progress patent claim-chart workspace with PDF ingestion, vector search, and export pipelines.",
    placeholders: [
      "Project is marked in progress on the source portfolio; deeper case-study details are not published yet.",
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const moreProjects = projects.filter((project) => !project.featured);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs() {
  return projects.map((project) => project.slug);
}
