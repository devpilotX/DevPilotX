import Link from "next/link";
import { ArrowRight, Rss } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { getSlug } from "@/lib/blog";
import { getIssues, hostedSignup, newsletterTitle, newsletterDescription } from "@/lib/newsletter";
import { absoluteUrl, authorRef, breadcrumbNode, graph, pageMetadata } from "@/lib/seo";
import { formatDate, withBase } from "@/lib/utils";

const path = "/newsletter/";
const crumbs = [{ name: "Home", path: "/" }, { name: "Newsletter", path }];
export const metadata = pageMetadata({
  title: "Build Notes Newsletter", description: newsletterDescription, path,
  image: "/newsletter/og.png", imageAlt: newsletterTitle,
});

export default function NewsletterPage() {
  const issues = getIssues();
  const [featured, ...earlier] = issues;
  const structured = graph({
    "@type": "CollectionPage", url: absoluteUrl(path), name: newsletterTitle, description: newsletterDescription,
    author: authorRef(), hasPart: issues.map(issue => ({
      "@type": "BlogPosting", headline: issue.title, url: absoluteUrl(`/blog/${getSlug(issue)}/`), datePublished: issue.publishedAt,
    })),
  }, breadcrumbNode(crumbs));

  return (
    <article className="mx-auto max-w-2xl">
      <JsonLd data={structured} />
      <Breadcrumbs items={crumbs} />
      <header className="border-b pb-6">
        <h1 className="text-4xl font-semibold tracking-tighter">{newsletterTitle}</h1>
        <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">I write about decisions I make while building software. Each issue follows one example, from how a studio handles a new enquiry to how I size a Linux server.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {hostedSignup && <a href={hostedSignup} className="inline-flex min-h-10 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground">Subscribe by email</a>}
          <a href={withBase("/newsletter/feed.xml")} className="inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold hover:bg-muted"><Rss className="size-4" aria-hidden="true" />Subscribe via RSS</a>
        </div>
        {!hostedSignup && <p className="mt-2 text-sm text-muted-foreground">Add the feed to your reader to get new issues. Email signup is currently unavailable.</p>}
      </header>
      {featured && <section aria-labelledby="featured-issue" className="mt-7">
        <h2 id="featured-issue" className="text-lg font-semibold">Featured issue</h2>
        <Link href={`/blog/${getSlug(featured)}/`} className="group mt-3 block rounded-xl border bg-card p-5 hover:bg-muted/50">
          <time dateTime={featured.publishedAt} className="text-xs text-muted-foreground">{formatDate(featured.publishedAt)}</time>
          <h3 className="mt-1 text-xl font-semibold tracking-tight">{featured.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{featured.summary}</p>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium">Read issue <ArrowRight className="size-4" aria-hidden="true" /></span>
        </Link>
      </section>}
      {earlier.length > 0 && <section aria-labelledby="archive-heading" className="mt-7">
        <h2 id="archive-heading" className="text-lg font-semibold">Issue archive</h2>
        <ul className="mt-2 divide-y">{earlier.map(issue => (
          <li key={getSlug(issue)}><Link href={`/blog/${getSlug(issue)}/`} className="block rounded-sm py-3 hover:underline">
            <time dateTime={issue.publishedAt} className="text-xs text-muted-foreground">{formatDate(issue.publishedAt)}</time>
            <h3 className="font-semibold">{issue.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{issue.summary}</p>
          </Link></li>
        ))}</ul>
      </section>}
    </article>
  );
}
