import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import MoreProjects from "@/components/section/more-projects";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects, otherProjects } from "@/data/projects";

export default function ProjectsSection() {
  const total = featuredProjects.length + otherProjects.length;

  return (
    <div className="flex flex-col gap-4">
      <header>
        <h2 id="projects-heading" className="text-3xl font-semibold tracking-tighter sm:text-4xl">What I’m building</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">Projects I designed and built. Arbor, Techcyme and PaisaReality are live, so you can try them yourself.</p>
      </header>
      <ul className="grid gap-2 sm:grid-cols-2">
        {featuredProjects.map(project => (
          <li key={project.slug}><ProjectCard project={project} /></li>
        ))}
      </ul>
      <details className="group/directory rounded-xl border">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-xl px-4 text-sm font-medium hover:bg-muted/65 [&::-webkit-details-marker]:hidden">
          Browse {otherProjects.length} more projects
          <ChevronDown className="size-4 group-open/directory:rotate-180" aria-hidden="true" />
        </summary>
        <div className="border-t p-2"><MoreProjects /></div>
      </details>
      <div className="flex justify-center">
        <Link
          href="/projects/"
          className="inline-flex min-h-9 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          See all {total} projects
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
