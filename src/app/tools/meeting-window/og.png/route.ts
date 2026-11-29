import { renderOgCard } from "@/lib/og";

export const dynamic = "force-static";

export function GET() {
  return renderOgCard({
    title: "Time zone meeting planner",
    description: "Compare working hours across cities, find a shared time and save the meeting to your calendar.",
  });
}
