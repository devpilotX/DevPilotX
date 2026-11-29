import { renderOgCard } from "@/lib/og";
import { newsletterDescription, newsletterTitle } from "@/lib/newsletter";

export const dynamic = "force-static";

export function GET() {
  return renderOgCard({ title: newsletterTitle, description: newsletterDescription });
}
