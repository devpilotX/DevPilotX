import { featuredProjects, otherProjects, type FeaturedProject } from "@/data/projects";

export const buildLogPath = "/build-log/";
export const buildDataPath = "/project-data.json";

// A published snapshot, not an integration with a payment processor.
// Leave a new project out of this record until its revenue has been reported.
const reportedRevenue: Readonly<Partial<Record<string, number>>> = {
  snugbox: 0,
  arbor: 0,
  techcyme: 0,
  paisareality: 0,
  maanak: 0,
  quantsys: 0,
  "Agent Skills": 0,
  Auspice: 0,
  Veydria: 0,
  FerroDB: 0,
  "Notion Agent": 0,
  "Vouch Backend": 0,
  TenderEdge: 0,
  ProofSmith: 0,
  "Bank Legacy": 0,
  "Minecraft Server Panel": 0,
  "value.codes": 0,
};

export function getReportedRevenue(projectKey: string): number | null {
  return reportedRevenue[projectKey] ?? null;
}

export interface BuildRecord {
  name: string;
  dates: string;
  status: FeaturedProject["status"] | "Listed";
  caseStudyPath?: string;
  liveUrl?: string;
  lifetimeRevenueInr: number | null;
}

const projects: BuildRecord[] = [
  ...featuredProjects.map((project) => ({
    name: project.title,
    dates: project.dates,
    status: project.status,
    caseStudyPath: `/projects/${project.slug}/`,
    liveUrl: project.liveUrl,
    lifetimeRevenueInr: getReportedRevenue(project.slug),
  })),
  ...otherProjects.map((project) => ({
    name: project.title,
    dates: project.dates,
    status: "Listed" as const,
    lifetimeRevenueInr: getReportedRevenue(project.title),
  })),
];

export const buildLog = {
  updatedAt: "2026-11-28",
  currency: "INR",
  coverage: "Lifetime project revenue as reported by Dipanshu. Covers the portfolio projects listed here.",
  stats: {
    projects: projects.length,
    caseStudies: featuredProjects.length,
    liveSites: projects.filter(({ status, liveUrl }) => status === "Live" && liveUrl).length,
    reportingProjects: projects.filter(({ lifetimeRevenueInr }) => lifetimeRevenueInr !== null).length,
    lifetimeRevenueInr: projects.reduce((total, project) => total + (project.lifetimeRevenueInr ?? 0), 0),
  },
  projects,
};
