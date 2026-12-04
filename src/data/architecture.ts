import type { ArchitectureNode } from "@/types";

/** Flow grounded in Aryan's real stack from experience + projects. */
export const architectureNodes: ArchitectureNode[] = [
  {
    id: "client",
    label: "Client",
    detail: "Next.js / React interfaces, CLIs, and Chrome extensions.",
  },
  {
    id: "gateway",
    label: "API Gateway",
    detail: "REST endpoints and WebSocket channels via NestJS / Express.",
  },
  {
    id: "services",
    label: "Backend Services",
    detail: "Node.js + TypeScript microservices with clean architecture.",
  },
  {
    id: "queue",
    label: "Redis / Queue",
    detail: "Caching, session metadata, and BullMQ background jobs.",
  },
  {
    id: "data",
    label: "Database",
    detail: "PostgreSQL / MongoDB with Prisma, Drizzle, or Mongoose.",
  },
  {
    id: "workers",
    label: "Workers",
    detail: "Async pipelines for email, document processing, and exports.",
  },
];

export const architectureEdges = [
  ["client", "gateway"],
  ["gateway", "services"],
  ["services", "queue"],
  ["services", "data"],
  ["queue", "workers"],
  ["workers", "data"],
] as const;
