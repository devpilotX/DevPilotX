"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { EmailOff } from "@/components/email-off";

const example = { runs: 20, before: 15, after: 5 };
const display = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });

const fields = [
  { name: "runs", label: "Runs per week", min: 1, max: 10000, step: 1 },
  { name: "before", label: "Minutes per run now", min: 0.1, max: 1440, step: 0.1 },
  { name: "after", label: "Minutes per run after", min: 0, max: 1440, step: 0.1 },
] as const;

export function AutomationEstimator({ email }: { email: string }) {
  const [estimate, setEstimate] = useState(example);
  const [isExample, setIsExample] = useState(true);
  const [hasEdits, setHasEdits] = useState(false);
  const [error, setError] = useState("");
  const annual = ((estimate.before - estimate.after) * estimate.runs * 52) / 60;
  const monthly = annual / 12;

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const runs = Number(data.get("runs"));
    const before = Number(data.get("before"));
    const after = Number(data.get("after"));

    if (after > before) {
      setError("Enter a time after automation that is no greater than the current time.");
      return;
    }

    setError("");
    setEstimate({ runs, before, after });
    setIsExample(false);
    setHasEdits(false);
  }

  const brief = [
    "Hi Dipanshu, I’d like to discuss automating a recurring task.",
    "",
    "Task and tools I use:",
    "",
    `I run it ${estimate.runs} times a week. Each run takes ${estimate.before} minutes today. I estimate ${estimate.after} minutes per run after automation.`,
    `Estimated time saved: ${display.format(monthly)} hours per month.`,
  ].join("\n");

  return (
    <div className="grid items-start gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,13rem)]">
      <form onSubmit={calculate} className="flex flex-col items-start gap-4">
        <div className="grid w-full gap-3 sm:grid-cols-3">
          {fields.map(({ name, label, min, max, step }) => (
            <label key={name} className="flex min-w-0 flex-col justify-between gap-2 text-sm font-medium">
              {label}
              <input
                type="number"
                name={name}
                min={min}
                max={max}
                step={step}
                required
                defaultValue={example[name]}
                aria-invalid={name === "after" && error ? true : undefined}
                aria-describedby={name === "after" ? "automation-review" : undefined}
                onChange={() => {
                  setError("");
                  setHasEdits(true);
                }}
                className="min-h-12 min-w-0 rounded-lg border border-input bg-background px-3 text-lg tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
            </label>
          ))}
        </div>
        <p id="automation-review" className="text-sm text-muted-foreground">
          Include any review or manual steps you’ll still do after automating.
        </p>
        {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
        <button type="submit" className="inline-flex min-h-10 cursor-pointer items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          Estimate time saved
        </button>
      </form>
      <div className="rounded-lg border border-border bg-muted/40 p-4 sm:p-5">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm font-semibold">
            {isExample ? "Example estimate" : hasEdits ? "Last estimate" : "Your estimated savings"}
          </p>
          <p className="mt-1 break-words text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
            {display.format(monthly)} <span className="text-base font-medium tracking-normal whitespace-nowrap">hours / month</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {display.format(annual)} hours / year at 52 working weeks
          </p>
        </div>
        {!isExample && !hasEdits && !error && annual > 0 && (
          <EmailOff>
            <a
              href={`mailto:${email}?subject=Workflow%20automation%20enquiry&body=${encodeURIComponent(brief)}`}
              className="mt-3 inline-flex min-h-9 items-center gap-1 rounded-sm text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Discuss this workflow by email
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </EmailOff>
        )}
      </div>
    </div>
  );
}
