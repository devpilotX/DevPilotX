import { DATA } from "@/data/resume";
import { BLOG_DESCRIPTION, getSortedPosts } from "@/lib/blog";
import { renderFeed } from "@/lib/feed";

export const dynamic = "force-static";

export function GET() {
  return renderFeed(getSortedPosts(), `${DATA.name}'s blog`, BLOG_DESCRIPTION, "/blog/", "/rss.xml");
}
