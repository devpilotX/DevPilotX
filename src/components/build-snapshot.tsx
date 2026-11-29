import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { buildLog, buildLogPath } from "@/data/build-log";
import { formatInr } from "@/lib/format-inr";

const { stats, updatedAt } = buildLog;
const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" });

export function BuildSnapshot({ inBuildLog = false }: { inBuildLog?: boolean }) {
  const metrics = [
    { label: "Projects listed", value: stats.projects },
    { label: "Live sites", value: stats.liveSites },
    { label: "Case studies", value: stats.caseStudies },
    { label: "Lifetime revenue", value: formatInr(stats.lifetimeRevenueInr) },
  ];

  return (
    <section aria-labelledby="snapshot-heading" className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-x-4 px-4 py-2 sm:px-5">
        <h2 id="snapshot-heading" className="text-sm font-semibold">Portfolio snapshot</h2>
        {!inBuildLog && (
          <Link href={buildLogPath} className="inline-flex min-h-8 items-center gap-1 rounded-sm text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            View build log
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
      <dl className="grid grid-cols-2 min-[22rem]:grid-cols-4 gap-px border-y border-border bg-border sm:grid-cols-4">
        {metrics.map(({ label, value }) => (
          <div key={label} className="flex min-w-0 flex-col-reverse justify-end gap-1 bg-background px-2.5 py-2.5 sm:p-4">
            <dt className="text-xs leading-snug text-muted-foreground">{label}</dt>
            <dd className="text-2xl font-semibold tracking-tight tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="px-4 py-2 text-xs leading-relaxed text-muted-foreground sm:px-5">
        Self-reported revenue for {stats.reportingProjects} of {stats.projects} projects · Updated{" "}
        <time dateTime={updatedAt}>{date.format(new Date(updatedAt))}</time>
      </p>
    </section>
  );
}
