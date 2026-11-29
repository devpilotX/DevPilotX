import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { MeetingPlanner } from "@/components/meeting-planner";
import { plannerPath } from "@/lib/meeting-window";
import { absoluteUrl, authorRef, breadcrumbNode, graph, pageMetadata } from "@/lib/seo";

const title = "Time Zone Meeting Planner";
const description = "Find shared working hours across cities. Compare local times with daylight-saving adjustments, choose a meeting length, and export a calendar event.";
const crumbs = [{ name: "Home", path: "/" }, { name: "Meeting window", path: plannerPath }];

export const metadata = pageMetadata({
  title, description, path: plannerPath, image: plannerPath + "og.png", imageAlt: "Meeting window time zone planner",
});

export default function MeetingWindowPage() {
  return (
    <article className="mw-page">
      <JsonLd data={graph({
        "@type": "WebApplication", name: title, url: absoluteUrl(plannerPath), description,
        applicationCategory: "BusinessApplication", operatingSystem: "Any", inLanguage: "en",
        browserRequirements: "Requires JavaScript", isAccessibleForFree: true, author: authorRef(),
      }, breadcrumbNode(crumbs))} />
      <header className="mb-6">
        <Breadcrumbs items={crumbs} />
        <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl">Time zone meeting planner</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Compare local working hours in two to four cities, find a shared window, and send the same meeting time to everyone.
        </p>
      </header>
      <MeetingPlanner />
      <details className="mt-5 rounded-xl border bg-card px-4 text-sm">
        <summary className="cursor-pointer py-3 font-semibold">How the planner calculates overlap</summary>
        <div className="space-y-2 pb-4 leading-relaxed text-muted-foreground">
          <p>The timeline covers midnight to midnight UTC on the selected date. Each step is 15 minutes. A start qualifies when the entire meeting fits every city’s entered hours and ends within that UTC day.</p>
          <p>For example, on 29 November 2026, a 09:00–17:00 workday in London, Dubai and Bengaluru overlaps from 09:00 to 11:30 UTC. A meeting starting at 09:00 in London begins at 13:00 in Dubai and 14:30 in Bengaluru.</p>
          <p>Working hours repeat daily, including weekends. An end earlier than the start represents an overnight shift. The planner uses the hours you enter and has no access to anyone’s calendar.</p>
          <p>Your device supplies the current time and time zone rules. Each instant is converted separately so a daylight-saving change within a shift is included. <a className="underline underline-offset-4" href="https://www.iana.org/time-zones">IANA time zone data</a></p>
          <p>A shared link stores the date, cities, working hours, meeting length and selected time. Calendar files use UTC so recipients can open the event in their own time zone.</p>
        </div>
      </details>
    </article>
  );
}
