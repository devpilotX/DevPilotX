import { Download } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BuildSnapshot } from "@/components/build-snapshot";
import { BuildTable } from "@/components/build-table";
import { JsonLd } from "@/components/json-ld";
import { buildDataPath, buildLog, buildLogPath, type BuildRecord } from "@/data/build-log";
import { absoluteUrl, authorRef, breadcrumbNode, graph, pageMetadata } from "@/lib/seo";
import { withBase } from "@/lib/utils";

const title = "Build Log, Project Status and Revenue";
const description =
  "See what Dipanshu Kumar is building at DevPilotX, which projects have live sites, and the self-reported lifetime revenue for each listed project.";
const crumbs = [{ name: "Home", path: "/" }, { name: "Build log", path: buildLogPath }];

export const metadata = pageMetadata({
  title,
  description,
  path: buildLogPath,
});

const jsonLd = graph(
  {
    "@type": "Dataset",
    "@id": absoluteUrl(`${buildLogPath}#dataset`),
    name: "DevPilotX project status and lifetime revenue",
    description,
    url: absoluteUrl(buildLogPath),
    creator: authorRef(),
    dateModified: buildLog.updatedAt,
    inLanguage: "en",
    variableMeasured: ["Project status", "Public website", "Lifetime revenue (INR)"],
    distribution: {
      "@type": "DataDownload",
      encodingFormat: "application/json",
      contentUrl: absoluteUrl(buildDataPath),
    },
  },
  breadcrumbNode(crumbs),
);

const projectStages: { label: string; status: BuildRecord["status"]; color: string }[] = [
  { label: "Live", status: "Live", color: "bg-emerald-600 dark:bg-emerald-400" },
  { label: "Pre-release", status: "Pre-release", color: "bg-violet-600 dark:bg-violet-400" },
  { label: "Prototype", status: "Prototype", color: "bg-amber-600 dark:bg-amber-400" },
  { label: "Paper trading", status: "Paper trading", color: "bg-sky-600 dark:bg-sky-400" },
  { label: "Listed", status: "Listed", color: "bg-neutral-500 dark:bg-neutral-400" },
];

export default function BuildLogPage() {
  const stages = projectStages.map((stage) => ({
    ...stage,
    count: buildLog.projects.filter(({ status }) => status === stage.status).length,
  }));

  return (
    <article className="flex flex-col gap-9">
      <JsonLd data={jsonLd} />
      <header>
        <Breadcrumbs items={crumbs} />
        <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl">Build log</h1>
        <p className="mt-4 max-w-2xl text-pretty text-muted-foreground sm:text-lg">
          What I’ve built, what you can open today, and how much each project has earned so far.
        </p>
      </header>

      <BuildSnapshot inBuildLog />

      <figure className="rounded-xl border bg-card p-5 sm:p-6">
        <figcaption className="mb-3 font-semibold">Project stages</figcaption>
        <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
          {stages.filter(({ count }) => count > 0).map(({ label, color, count }) => (
            <span key={label} className={color} style={{ flex: count }} />
          ))}
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {stages.map(({ label, color, count }) => (
            <li key={label} className="flex items-center gap-2">
              <span className={`size-2 rounded-full ${color}`} aria-hidden="true" />
              {label} <strong className="font-semibold tabular-nums text-foreground">{count}</strong>
            </li>
          ))}
        </ul>
      </figure>

      <section aria-labelledby="ledger-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="ledger-heading" className="text-xl font-bold">Revenue by project</h2>
          <a href={withBase(buildDataPath)} download className="inline-flex min-h-9 items-center gap-2 rounded-sm text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <Download className="size-4" aria-hidden="true" />
            Download JSON
          </a>
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Figures are self-reported lifetime project revenue in INR. “Listed” means the project is in the portfolio without a published release status here.
        </p>
        <BuildTable projects={buildLog.projects} />
      </section>
    </article>
  );
}
