import { ArrowUpRight, Coffee } from "lucide-react";
import { EmailOff } from "@/components/email-off";
import { DATA } from "@/data/resume";

export default function CoffeeSection() {
  const [primary, ...others] = DATA.support;

  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Coffee className="mt-0.5 size-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
          <div>
            <h2 id="coffee-heading" className="font-semibold tracking-tight">Support my work</h2>
            <p className="text-sm text-muted-foreground">If something I built or wrote helped you, you can buy me a coffee.</p>
          </div>
        </div>
        <a
          href={primary.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Buy me a coffee
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">on {primary.name} (opens in a new tab)</span>
        </a>
      </div>
      <div className="mt-2 space-y-1 text-xs text-muted-foreground">
        {others.length > 0 && (
          <ul className="flex flex-wrap gap-3">
            {others.map((option) => (
              <li key={option.url}>
                <a
                  href={option.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  {option.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <p>
          {primary.note} For other payment options,{" "}
          <EmailOff>
            <a
              href={`mailto:${DATA.contact.email}?subject=Buy%20you%20a%20coffee`}
              className="font-medium text-foreground underline underline-offset-4"
            >
              email me
            </a>
          </EmailOff>
          .
        </p>
      </div>
    </div>
  );
}
