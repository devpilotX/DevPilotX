import Link from "next/link";
import { EmailOff } from "@/components/email-off";
import { DATA, socialLinks } from "@/data/resume";
import { plannerPath } from "@/lib/meeting-window";

const linkClass =
  "inline-flex min-h-7 items-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const siteLinks = [
  { href: "/", label: "Home" },
  { href: plannerPath, label: "Meeting planner" },
  { href: "/projects/", label: "Projects" },
  { href: "/build-log/", label: "Build log" },
  { href: "/blog/", label: "Blog" },
  { href: "/#automation-calculator", label: "Automation calculator" },
  { href: "/newsletter/", label: "Newsletter" },
  { href: "/rss.xml", label: "RSS feed" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-12 border-t border-border text-sm">
      <div className="mx-auto max-w-6xl px-5 pt-6 pb-28 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:justify-between">
          <div className="flex flex-col gap-2">
            <p className="font-semibold">{DATA.fullName} · {DATA.brand}</p>
            <p className="max-w-xs text-muted-foreground">
              I build and run software products under the name {DATA.brand}, from India.
            </p>
            <EmailOff>
              <a href={`mailto:${DATA.contact.email}`} className={`${linkClass} w-fit`}>
                {DATA.contact.email}
              </a>
            </EmailOff>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <nav aria-label="Site">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                {siteLinks.map((link) => (
                  <li key={link.href}>
                    {link.href.endsWith(".xml") ? (
                      <a href={link.href} className={linkClass}>
                        {link.label}
                      </a>
                    ) : (
                      <Link prefetch={false} href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Profiles">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                {socialLinks
                  .filter((link) => link.url.startsWith("https://"))
                  .map((link) => (
                    <li key={link.name}>
                      <a href={link.url} target="_blank" rel="me noopener noreferrer" className={linkClass}>
                        {link.kind === "code" ? link.label : link.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
              </ul>
            </nav>
          </div>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          © {year} {DATA.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
