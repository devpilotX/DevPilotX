import { ChevronDown } from "lucide-react";
import { otherProjects } from "@/data/projects";

export default function MoreProjects() {
  return (
    <ul className="grid items-start gap-2 sm:grid-cols-2">
      {otherProjects.map((project) => (
        <li key={project.title}>
          <details className="group rounded-xl border bg-card">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-muted/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
              <project.icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{project.title}</span>
                <span className="block text-xs text-muted-foreground">{project.shortDescription}</span>
              </span>
              <span className="shrink-0 text-xs text-muted-foreground">{project.repository ? "Open source" : project.dates}</span>
              <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
            </summary>
            <div className="space-y-1.5 border-t px-3 py-3 text-sm text-muted-foreground">
              <p>{project.description}</p>
              {project.repository && <a href={project.repository} className="inline-flex min-h-7 items-center font-medium text-foreground underline underline-offset-4">View {project.title} on GitHub</a>}
              <p className="text-xs"><span className="font-medium text-foreground">Tech stack</span> · {project.stack}</p>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
