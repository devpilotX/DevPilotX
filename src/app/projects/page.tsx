import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ProjectCard } from "@/components/project-card";
import MoreProjects from "@/components/section/more-projects";
import { DATA } from "@/data/resume";
import { featuredProjects, otherProjects } from "@/data/projects";
import { absoluteUrl, authorRef, breadcrumbNode, graph, pageMetadata } from "@/lib/seo";

const TITLE = "Software Projects and Case Studies";
const DESCRIPTION =
  "Explore Dipanshu’s software case studies, including Snugbox for Linux memory, Arbor for web accessibility, business sites, CRM tools and dashboards.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/projects/",
  image: "/projects/og.png",
  imageAlt: `Projects by ${DATA.name}`,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects/" },
];

const jsonLd = graph(
  {
    "@type": "CollectionPage",
    "@id": absoluteUrl("/projects/#collection"),
    url: absoluteUrl("/projects/"),
    name: `${TITLE} by ${DATA.name}`,
    description: DESCRIPTION,
    inLanguage: "en",
    author: authorRef(),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: featuredProjects.length,
      itemListElement: featuredProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/projects/${project.slug}/`),
        name: project.title,
      })),
    },
  },
  breadcrumbNode(crumbs)
);

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-10 sm:gap-12">
      <JsonLd data={jsonLd} />
      <section aria-labelledby="projects-heading">
        <Breadcrumbs items={crumbs} />
        <h1 id="projects-heading" className="text-3xl font-semibold tracking-tighter sm:text-4xl">
          Projects
        </h1>
        <p className="mt-3 text-pretty text-muted-foreground md:text-lg">
          Case studies, tools and experiments I’ve built. Open a project to see how it works.
        </p>
      </section>

      <section aria-labelledby="featured-heading" className="flex flex-col gap-3">
        <h2 id="featured-heading" className="text-xl font-bold">
          Featured projects
        </h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <li key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-heading" className="flex flex-col gap-4">
        <div>
          <h2 id="more-heading" className="text-xl font-bold">
            More projects
          </h2>
          <p className="mt-2 text-muted-foreground">
            {otherProjects.length} smaller builds. Expand any entry for details and its tech stack.
          </p>
        </div>
        <MoreProjects />
      </section>
    </div>
  );
}
