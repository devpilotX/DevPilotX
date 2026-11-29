/* eslint-disable @next/next/no-img-element */
import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, ClipboardCheck, HeartPulse, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { PaisaRealityTabs } from "@/components/paisareality-tabs";
import { ScreenshotImage } from "@/components/screenshot";
import { buildLogPath } from "@/data/build-log";
import { paisaToolScreenshots } from "@/data/projects";
import { withBase } from "@/lib/utils";

const domain = "paisareality.com";
const tools = [
  {
    id: "sip",
    label: "SIP planner",
    icon: ChartNoAxesCombined,
    heading: "See how a monthly SIP could grow.",
    description: "Change the monthly contribution, time frame and assumed return.",
    detail: "Compare contributions with projected growth, year by year.",
    action: "Open SIP calculator",
    path: "/calculators/sip",
  },
  {
    id: "schemes",
    label: "Schemes",
    icon: ClipboardCheck,
    heading: "Find schemes you may qualify for.",
    description: "Answer six questions to find matching central and state schemes.",
    detail: "See eligibility, benefits and the official link for each match.",
    action: "Open scheme finder",
    path: "/schemes",
  },
  {
    id: "score",
    label: "Money health",
    icon: HeartPulse,
    heading: "Find your next step for healthier finances.",
    description: "Check eight areas of your finances, from savings to retirement.",
    detail: "The score comes with specific steps you can take.",
    action: "Open Money Health Score",
    path: "/score",
  },
] as const;

const footerLink = "inline-flex min-h-11 items-center gap-1.5 rounded-sm underline underline-offset-4 focus-visible:outline-emerald-200";

export function PaisaRealityFeature() {
  const [firstTool, ...otherTools] = tools;

  function renderTool(tool: (typeof tools)[number]) {
    return {
      id: tool.id,
      label: tool.label,
      icon: <tool.icon aria-hidden="true" className="hidden size-4 shrink-0 min-[26rem]:block" />,
      panel: (
        <div className="grid gap-x-5 gap-y-3 pt-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:grid-rows-2">
          <div className="sm:self-end">
            <h3 className="max-w-[24ch] text-lg leading-tight font-semibold tracking-tight text-white sm:text-xl">{tool.heading}</h3>
            <p className="mt-2 text-sm leading-relaxed text-emerald-50/90">{tool.description}</p>
          </div>
          <figure className="min-w-0 self-center overflow-hidden rounded-xl border border-white/20 bg-[#0c2017] shadow-lg sm:col-start-2 sm:row-span-2 sm:row-start-1">
            <div aria-hidden="true" className="flex min-w-0 items-center gap-1.5 px-2.5 py-2 text-xs text-emerald-50/85">
              <LockKeyhole className="size-3 shrink-0" />
              <span className="truncate">{domain}{tool.path}</span>
            </div>
            <div className="overflow-hidden border-t border-white/15 bg-white">
              <ScreenshotImage
                shot={paisaToolScreenshots[tool.id]}
                sizes="(min-width: 1200px) 420px, (min-width: 640px) 48vw, calc(100vw - 4.5rem)"
                priority={tool.id === firstTool.id}
                className="mt-[-8%]"
              />
            </div>
            <figcaption className="px-2.5 py-1.5 text-xs text-emerald-100/85">Product screenshot</figcaption>
          </figure>
          <div className="sm:col-start-1 sm:row-start-2">
            <p className="border-l-2 border-[#a9d78d] pl-2.5 text-xs leading-relaxed text-emerald-100/90">{tool.detail}</p>
            <a href={`https://${domain}${tool.path}`} className="mt-3 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-[#dcf5bd] px-3 py-2 text-sm font-semibold text-[#10251b] hover:bg-white focus-visible:outline-emerald-200">
              {tool.action} <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </a>
          </div>
        </div>
      ),
    };
  }

  return (
    <section aria-labelledby="paisa-feature" className="min-w-0 rounded-2xl border border-[#335447] bg-[#142c22] bg-[radial-gradient(ellipse_at_top_right,#28543d,transparent_72%)] p-3.5 text-white sm:p-5">
      <header className="mb-4 flex items-start gap-3">
        <img src={withBase("/project-marks/paisareality.svg")} alt="" width={36} height={36} className="mt-0.5 size-9 shrink-0 rounded-lg" />
        <div className="min-w-0">
          <h2 id="paisa-feature" className="text-2xl leading-tight font-semibold tracking-tight sm:text-[1.75rem]">PaisaReality</h2>
          <p className="mt-1 text-sm leading-relaxed text-emerald-50/90">Free tools I built to help people in India make everyday money decisions.</p>
        </div>
      </header>
      <PaisaRealityTabs tools={[renderTool(firstTool), ...otherTools.map(renderTool)]} />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 border-t border-white/15 text-sm text-emerald-50/90">
        <Link href="/projects/paisareality/" className={footerLink}>
          Read the case study <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
        <Link href={buildLogPath} className={footerLink}>View build log</Link>
      </div>
    </section>
  );
}
