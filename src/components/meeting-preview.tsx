"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { cities, cityClock, plannerPath, teams } from "@/lib/meeting-window";

function Dial({ time }: { time: string | null }) {
  const [hour, minute] = (time ?? "00:00").split(":").map(Number);
  return (
    <span aria-hidden="true" className="mw-dial">
      {time && <>
        <i style={{ transform: "rotate(" + (hour * 30 + minute / 2) + "deg)" }} />
        <i style={{ transform: "rotate(" + (minute * 6) + "deg)" }} />
      </>}
    </span>
  );
}

export function MeetingPreview() {
  const [now, setNow] = useState<number | null>(null);
  const [preset, setPreset] = useState(0);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      clearTimeout(timer);
      const time = Date.now();
      setNow(time);
      timer = setTimeout(tick, 60_000 - time % 60_000);
    }
    timer = setTimeout(tick, 0);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);

  return (
    <section aria-labelledby="meeting-preview" className="overflow-hidden rounded-xl border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-x-2 px-3 pt-2.5 sm:px-4">
        <h2 id="meeting-preview" className="text-lg font-semibold tracking-tight">Meeting window</h2>
        <Link href={preset ? plannerPath + "#preset=" + preset : plannerPath} className="inline-flex min-h-9 items-center gap-1 rounded-sm text-sm font-semibold underline-offset-4 hover:underline">
          Open planner <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid grid-cols-3 divide-x border-y bg-muted/30 py-2.5">
        {teams[preset].members.map(city => {
          const time = now === null ? null : cityClock(city, now);
          return (
            <div key={city} className="flex min-w-0 items-center justify-center gap-2 px-1 sm:gap-3">
              <Dial time={time} />
              <div>
                <div className="text-[11px] leading-tight text-muted-foreground sm:text-xs">{cities[city][0]}</div>
                <div className="font-mono text-base leading-tight font-medium tracking-tight tabular-nums sm:text-xl">{time ?? "––:––"}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-1 px-3 sm:px-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><span aria-hidden="true" className="size-1.5 rounded-full bg-foreground" />Live local time</span>
        <select aria-label="City group" value={preset} onChange={event => setPreset(Number(event.target.value))} className="min-h-9 max-w-[60%] cursor-pointer bg-card text-xs font-medium">
          {teams.map((team, index) => <option key={team.name} value={index}>{team.name}</option>)}
        </select>
      </div>
    </section>
  );
}
