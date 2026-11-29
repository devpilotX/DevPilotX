/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import portrait from "@/assets/portrait-256.webp";
import { EmailOff } from "@/components/email-off";
import { DATA, personalProfiles } from "@/data/resume";
import { hostedSignup } from "@/lib/newsletter";

export function Profile() {
  return (
    <aside id="hero" aria-labelledby="hero-heading" className="profile-panel">
      <div className="flex items-center gap-3 min-[60rem]:flex-col min-[60rem]:items-start min-[60rem]:gap-4">
        <img src={portrait.src} width={96} height={96} alt={DATA.fullName} fetchPriority="high"
          className="size-14 shrink-0 rounded-full border object-cover shadow-sm min-[60rem]:size-24" />
        <div>
          <h1 id="hero-heading" className="text-2xl font-semibold tracking-tight min-[60rem]:text-3xl">{DATA.fullName}</h1>
          <p className="text-sm text-muted-foreground">
            Independent developer · <a href={DATA.contact.social.GitHub.url} rel="me" aria-label={DATA.contact.social.GitHub.label}
              className="inline-flex items-center gap-1 font-medium underline decoration-border underline-offset-4 hover:decoration-current">
              {DATA.brand}<DATA.contact.social.GitHub.icon className="size-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
      <p className="mt-3 max-w-prose text-sm leading-relaxed">{DATA.lead}</p>
      <nav aria-label="Social profiles" className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="text-sm font-semibold tracking-tight">{DATA.handle}</span>
        <div className="flex items-center">
          {personalProfiles.map(link => (
            <a key={link.name} href={link.url} rel="me" aria-label={link.label} title={link.label}
              className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <link.icon className="size-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3 min-[60rem]:flex-col min-[60rem]:items-start">
        <Link href="/newsletter/" className="inline-flex min-h-8 items-center gap-2 text-sm font-semibold hover:underline">
          Build notes newsletter <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
        <p className="hidden text-sm leading-relaxed text-muted-foreground min-[60rem]:block">Short reads on the decisions behind my projects.</p>
        {hostedSignup && <a className="text-sm underline underline-offset-4" href={hostedSignup}>Subscribe by email</a>}
        <EmailOff>
          <a href={`mailto:${DATA.contact.email}?subject=Project%20enquiry`}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 min-[60rem]:mt-2">
            <Mail className="size-4" aria-hidden="true" /> Work with me
          </a>
        </EmailOff>
      </div>
    </aside>
  );
}
