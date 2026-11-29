import { DATA } from "@/data/resume";
import { buildLogPath } from "@/data/build-log";
import { featuredProjects, otherProjects } from "@/data/projects";
import { getSlug, getSortedPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";

// A plain text summary of the site for AI assistants, following the
// llms.txt proposal (https://llmstxt.org). Written to out/llms.txt.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${DATA.fullName} (${DATA.handle} · ${DATA.brand})`,
    "",
    `> ${DATA.description}`,
    "",
    DATA.lead,
    "",
    `Contact: ${DATA.contact.email}`,
    "",
    "## Projects",
    "",
    `- [Build log](${absoluteUrl(buildLogPath)}): Project statuses and reported lifetime revenue in INR.`,
    ...featuredProjects.map(
      (project) => `- [${project.title}](${absoluteUrl(`/projects/${project.slug}/`)}): ${project.summary}`
    ),
    "",
    "## Smaller projects",
    "",
    ...otherProjects.map((project) => `- ${project.title} (${project.dates}): ${project.description}`),
    "",
    "## Writing",
    `- [Build notes newsletter](${absoluteUrl("/newsletter/")}): Project decisions and a feed of web editions.`,
    "",
    ...getSortedPosts().map((post) => `- [${post.title}](${absoluteUrl(`/blog/${getSlug(post)}/`)}): ${post.summary}`),
    "",
    "## Profiles",
    "",
    ...Object.values(DATA.contact.social)
      .filter((social) => social.url.startsWith("https://"))
      .map((social) => `- [${social.label}](${social.url})`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
