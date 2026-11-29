"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BuildRecord } from "@/data/build-log";
import { ProjectStatus } from "@/components/project-status";
import { formatInr } from "@/lib/format-inr";

const filters = [
  { label: "All projects", match: () => true },
  { label: "Live sites", match: (row: BuildRecord) => row.status === "Live" && Boolean(row.liveUrl) },
  { label: "Zero revenue", match: (row: BuildRecord) => row.lifetimeRevenueInr === 0 },
];

const link = "rounded-sm font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function BuildTable({ projects }: { projects: BuildRecord[] }) {
  const [filter, setFilter] = useState(0);
  const rows = projects.filter(filters[filter].match);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={filter === index}
              onClick={() => setFilter(index)}
              className="min-h-10 cursor-pointer rounded-full border bg-card px-3 text-sm font-medium text-muted-foreground hover:text-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-4"
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground" role="status">
          {rows.length} of {projects.length} projects
        </p>
      </div>
      <div className="overflow-hidden rounded-xl border bg-card">
        <table className="w-full table-fixed text-left text-sm">
          <caption className="sr-only">Project statuses and reported lifetime revenue in Indian rupees</caption>
          <thead className="border-b bg-muted/40 text-muted-foreground">
            <tr>
              <th scope="col" className="w-[46%] px-3 py-3 font-medium sm:w-[54%] sm:px-5">Project</th>
              <th scope="col" className="w-[30%] px-1 py-3 font-medium sm:w-[26%]">Stage</th>
              <th scope="col" className="px-2 py-3 text-right text-xs font-medium sm:px-5 sm:text-sm">Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((project) => (
              <tr key={project.name}>
                <th scope="row" className="px-3 py-3 font-medium sm:px-5">
                  {project.caseStudyPath ? (
                    <Link href={project.caseStudyPath} prefetch={false} className={link}>{project.name}</Link>
                  ) : (
                    project.name
                  )}
                  <span className="mt-0.5 block text-xs font-normal text-muted-foreground">{project.dates}</span>
                  {project.liveUrl && (
                    <a href={project.liveUrl} className="mt-1 inline-flex max-w-full items-start gap-1 break-all text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                      {new URL(project.liveUrl).hostname}
                      <ArrowUpRight className="size-3 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </th>
                <td className="px-1 py-3">
                  {project.status === "Listed" ? (
                    <span className="text-xs text-muted-foreground">Listed</span>
                  ) : (
                    <ProjectStatus status={project.status} className="h-auto min-h-6 px-1.5 py-0.5 sm:px-2.5" />
                  )}
                </td>
                <td className="break-words px-3 py-3 text-right font-medium tabular-nums sm:px-5">
                  {project.lifetimeRevenueInr === null ? "Unreported" : formatInr(project.lifetimeRevenueInr)}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={3} className="p-5 text-center text-muted-foreground">No projects match this filter.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
