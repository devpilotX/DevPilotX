/* eslint-disable @next/next/no-img-element */
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Profile } from "@/components/profile";
import { PaisaRealityFeature } from "@/components/paisareality-feature";
import BlurFade from "@/components/magicui/blur-fade";
import { JsonLd } from "@/components/json-ld";
import { AutomationEstimator } from "@/components/section/automation-estimator";
import CoffeeSection from "@/components/section/coffee-section";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import WritingSection from "@/components/section/writing-section";
import { DATA } from "@/data/resume";
import { absoluteUrl, graph, pageMetadata, personNode, PERSON_ID, websiteNode, WEBSITE_ID } from "@/lib/seo";

const BLUR_FADE_DELAY = 0.04;
const TITLE = `${DATA.fullName} (${DATA.brand}) | Web Development & Automation`;

export const metadata = pageMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: DATA.description,
  path: "/",
  imageAlt: `${DATA.name}, ${DATA.brand}`,
});

const jsonLd = graph(
  websiteNode(),
  {
    "@type": "ProfilePage",
    "@id": absoluteUrl("/#profilepage"),
    url: absoluteUrl("/"),
    name: TITLE,
    description: DATA.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
    dateModified: DATA.updatedAt,
  },
  personNode()
);

export default function Page() {
  return (
    <div className="home-layout">
      <JsonLd data={jsonLd} />
      <Profile />
      <div className="home-content flex min-w-0 flex-col gap-8 sm:gap-10">
        <PaisaRealityFeature />
        <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-8">
          <ProjectsSection />
        </section>

        <section id="about" aria-labelledby="about-heading" className="flex flex-col gap-3">
          <h2 id="about-heading" className="text-xl font-bold">About</h2>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            I’ve been building products and business websites under the {DATA.brand} name since early 2025.
            I finished my BCA at Maharishi Markandeshwar (Deemed to be University) in Mullana, Ambala, in 2024.
          </p>
          <details className="group/background rounded-xl border bg-card">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-2 text-sm font-medium hover:bg-muted/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
              Work experience, education and skills
              <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open/background:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
            </summary>
            <div className="flex flex-col gap-6 border-t p-4">
              <section id="work" aria-labelledby="work-heading">
                <div className="flex min-h-0 flex-col gap-y-4">
                  <BlurFade delay={BLUR_FADE_DELAY * 6}>
                    <h3 id="work-heading" className="text-base font-semibold">
                      Work experience
                    </h3>
                  </BlurFade>
                  <BlurFade delay={BLUR_FADE_DELAY * 7}>
                    <WorkSection />
                  </BlurFade>
                </div>
              </section>

              <section id="education" aria-labelledby="education-heading" className="scroll-mt-8">
                <div className="flex min-h-0 flex-col gap-y-4">
                  <BlurFade delay={BLUR_FADE_DELAY * 8}>
                    <h3 id="education-heading" className="text-base font-semibold">
                      Education
                    </h3>
                  </BlurFade>
                  <ul className="flex flex-col gap-5">
                    {DATA.education.map((education, index) => (
                      <BlurFade as="li" key={education.school} delay={BLUR_FADE_DELAY * 9 + index * 0.05}>
                        <a
                          href={education.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-x-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                        >
                          <span className="flex min-w-0 flex-1 items-center gap-x-3">
                            <img
                              src={education.logo.src}
                              alt=""
                              width={40}
                              height={40}
                              loading="lazy"
                              decoding="async"
                              className="size-8 flex-none overflow-hidden rounded-full border bg-white object-contain p-0.5 shadow ring-2 ring-border md:size-10"
                            />
                            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                              <span className="flex items-center gap-2 font-semibold leading-snug">
                                {education.school}
                                <ArrowUpRight
                                  className="size-3.5 -translate-x-2 text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none"
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="font-sans text-sm text-muted-foreground">{education.degree}</span>
                            </span>
                          </span>
                          <span className="flex-none text-right text-xs tabular-nums text-muted-foreground">
                            {education.start}–{education.end}
                          </span>
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </BlurFade>
                    ))}
                  </ul>
                </div>
              </section>

              <section id="skills" aria-labelledby="skills-heading">
                <div className="flex min-h-0 flex-col gap-y-4">
                  <BlurFade delay={BLUR_FADE_DELAY * 10}>
                    <h3 id="skills-heading" className="text-base font-semibold">
                      Skills
                    </h3>
                  </BlurFade>
                  <ul className="flex flex-wrap gap-2">
                    {DATA.skills.map((skill, index) => (
                      <BlurFade as="li" key={skill.name} delay={BLUR_FADE_DELAY * 11 + index * 0.03}>
                        <span className="flex h-8 w-fit items-center gap-2 rounded-xl border border-border bg-background px-4 ring-2 ring-border/20">
                          <skill.icon className="size-4 overflow-hidden rounded object-contain" aria-hidden="true" />
                          <span className="text-sm font-medium text-foreground">{skill.name}</span>
                        </span>
                      </BlurFade>
                    ))}
                  </ul>
                </div>
              </section>
            </div>
          </details>
        </section>

        <section id="writing" aria-labelledby="writing-heading">
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <WritingSection />
          </BlurFade>
        </section>

        <section id="automation-calculator" aria-labelledby="automation-heading" className="scroll-mt-8 rounded-xl border border-border bg-card p-5 sm:p-6">
          <h2 id="automation-heading" className="text-xl font-bold">Is this task worth automating?</h2>
          <p className="mt-2 mb-5 text-sm leading-relaxed text-muted-foreground">
            Estimate how much time you could save on a recurring task like copying leads into a spreadsheet, sending follow-ups or preparing a weekly report.
          </p>
          <AutomationEstimator email={DATA.contact.email} />
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            The estimate assumes 52 working weeks. Setup and maintenance time are separate.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            In a 2024 survey of 630 US small-business owners and executives, 54% cited repetitive manual tasks as a software challenge.{" "}
            <a href="https://erp.intuit.com/blog/research/business-solutions-survey-2024/" className="font-medium text-primary underline underline-offset-2">Intuit QuickBooks survey</a>
          </p>
        </section>

        <section id="contact" aria-labelledby="contact-heading">
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <ContactSection />
          </BlurFade>
        </section>

        <section id="coffee" aria-labelledby="coffee-heading" className="scroll-mt-8">
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <CoffeeSection />
          </BlurFade>
        </section>
      </div>
    </div>
  );
}
