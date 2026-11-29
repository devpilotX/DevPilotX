import { renderFeed } from "@/lib/feed";
import { getIssues, newsletterDescription, newsletterTitle } from "@/lib/newsletter";

export const dynamic = "force-static";

export function GET() {
  return renderFeed(getIssues(), newsletterTitle, newsletterDescription, "/newsletter/", "/newsletter/feed.xml");
}
