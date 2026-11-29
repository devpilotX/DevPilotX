/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FeaturedProject } from "@/data/projects";
import { ProjectStatus } from "@/components/project-status";
import { withBase } from "@/lib/utils";

// Links to project pages do not prefetch: each project page preloads its
// large first screenshot, and a prefetch would download it on this page.
export function ProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <article className="h-full">
      <Link
        href={`/projects/${project.slug}/`}
        prefetch={false}
        className="group flex h-full items-start gap-3 rounded-xl border bg-card px-3.5 py-3 transition-colors hover:bg-muted/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <img src={withBase(project.mark)} width={32} height={32} alt="" className="size-8 shrink-0 rounded-lg" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div>
            <h3 className="font-semibold leading-snug tracking-tight">{project.title}</h3>
            <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{project.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <ProjectStatus status={project.status} className="h-5 px-2" />
            <span className="text-xs text-muted-foreground">{project.outcome}</span>
          </div>
        </div>
        <ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none" aria-hidden="true" />
      </Link>
    </article>
  );
}
