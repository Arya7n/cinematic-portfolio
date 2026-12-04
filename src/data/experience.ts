import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "psquare",
    company: "PSQUARE COMPANY",
    role: "Full Stack Developer",
    start: "Dec 2025",
    end: "Present",
    current: true,
    responsibilities: [
      "Designed and developed scalable backend services using Node.js, TypeScript, and microservices architecture.",
      "Implemented Docker, Redis, and BullMQ for containerization, caching, and background processing.",
      "Integrated AWS (S3, SES) for storage and email workflows.",
      "Optimized MongoDB aggregation pipelines, improving query performance by 40%.",
      "Developed key features including notification and real-time chat services.",
      "Built and optimized REST APIs with efficient architecture, reducing response time and improving performance by 30–40%.",
    ],
  },
  {
    id: "netscape",
    company: "NetscapeLabs Infotech Pvt. Ltd.",
    role: "Full Stack Developer (Trainee)",
    start: "Jun 2025",
    end: "Nov 2025",
    responsibilities: [
      "Built and deployed 2 live production applications using Next.js, React.js, and Node.js.",
      "Developed reusable UI components using Tailwind CSS and Shadcn, improving code reusability and maintainability.",
      "Implemented real-time features like live notifications and updates using Socket.io.",
      "Integrated REST APIs and Firebase for authentication, data storage, and analytics.",
      "Collaborated with backend and UI teams to optimize page load performance by 30% and enhance SEO.",
    ],
  },
];
