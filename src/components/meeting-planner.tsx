"use client";

import { CalendarPlus, Link2, Plus, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  availability, calendarFile, cities, cityStamp, durations, planFragment, readPlan, span,
  stepMinutes, stepMs, utcClock, validDay, type City, type Plan, type Schedule,
} from "@/lib/meeting-window";

const cityList = (Object.keys(cities) as City[]).sort((a, b) => cities[a][0].localeCompare(cities[b][0], "en"));
const boundaries = Array.from({ length: 97 }, (_, index) => index * stepMinutes);
const field = "min-h-10 min-w-0 rounded-md border bg-background px-2 text-sm";
const action = "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium hover:bg-muted disabled:opacity-45";
const ink = "var(--foreground)";
const mid = "var(--mw-mid)";
const paper = "var(--mw-track)";

function band(colors: string[]) {
  const stops: string[] = [];
  let start = 0;
  for (let i = 1; i <= colors.length; i++) {
    if (colors[i] === colors[start]) continue;
    stops.push(colors[start] + " " + (100 * start / colors.length) + "% " + (100 * i / colors.length) + "%");
    start = i;
  }
  return "linear-gradient(to right," + stops.join(",") + ")";
}

function TimelineRow({ name, colors, slot, duration }: { name: string; colors: string[]; slot: number; duration: number }) {
  return (
    <div className="mw-track-row">
      <span className="truncate text-xs font-medium">{name}</span>
      <div className="mw-track" style={{ backgroundImage: band(colors) }} aria-hidden="true">
        <i style={{ left: (slot / 96 * 100) + "%", width: (duration / 1440 * 100) + "%" }} />
      </div>
    </div>
  );
}

function PlannerEditor({ plan, setPlan }: { plan: Plan; setPlan: (plan: Plan) => void }) {
  const { team, day, duration } = plan;
  const data = useMemo(() => availability({ day, team, duration }), [day, team, duration]);
  const [message, setMessage] = useState("");
  const [manualLink, setManualLink] = useState("");
  const maxSlot = 96 - duration / stepMinutes;
  const slot = plan.slot < 0 ? data.slots[0] ?? 0 : Math.min(plan.slot, maxSlot);
  const start = data.midnight + slot * stepMs;
  const end = start + duration * 60_000;
  const fits = data.slots.includes(slot);
  const nextCity = cityList.find(city => !team.some(member => member.city === city));
  const portions = [
    { label: "All cities", count: data.shared, color: ink },
    { label: "Some cities", count: data.partial, color: mid },
    { label: "None", count: 96 - data.shared - data.partial, color: paper },
  ];
  const sharedEnd = data.shared / 96 * 100;
  const partialEnd = (data.shared + data.partial) / 96 * 100;

  function change(update: Partial<Plan>) {
    setPlan({ ...plan, slot: -1, ...update });
    setMessage("");
    setManualLink("");
  }
  function editMember(index: number, patch: Partial<Schedule>) {
    change({ team: team.map((member, i) => i === index ? { ...member, ...patch } : member) });
  }
  async function share() {
    const url = new URL(window.location.href);
    url.hash = planFragment({ ...plan, slot });
    try {
      await navigator.clipboard.writeText(url.href);
      setMessage("Plan link copied.");
      setManualLink("");
    } catch {
      setManualLink(url.href);
      setMessage("Select and copy the plan link below.");
    }
  }
  function download() {
    if (!fits) return;
    const contents = calendarFile(start, duration, crypto.randomUUID(), Date.now());
    const url = URL.createObjectURL(new Blob([contents], { type: "text/calendar;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "meeting-window-" + day + ".ics";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setMessage("Calendar file prepared.");
  }
  return (
    <div className="mw-planner grid gap-5">
      <section className="mw-panel" aria-labelledby="team-heading">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="team-heading" className="text-lg font-semibold tracking-tight">Cities &amp; working hours</h2>
          <button type="button" disabled={team.length >= 4} className={action} onClick={() => nextCity && change({ team: [...team, { city: nextCity, start: 540, end: 1020 }] })}>
            <Plus size={14} aria-hidden="true" /> Add city
          </button>
        </div>
        <div className="mt-3 grid gap-2">
          {team.map((member, index) => (
            <div key={index} className="mw-member">
              <select aria-label={"City " + (index + 1)} className={field} value={member.city} onChange={event => editMember(index, { city: event.target.value as City })}>
                {cityList.map(city => <option key={city} value={city} disabled={team.some((m, i) => i !== index && m.city === city)}>{cities[city][0]}</option>)}
              </select>
              <select aria-label={"Start hour in " + cities[member.city][0]} className={field} value={member.start} onChange={event => editMember(index, { start: Number(event.target.value) })}>
                {boundaries.slice(0, -1).map(minute => <option key={minute} value={minute} disabled={minute === member.end}>{utcClock(minute)}</option>)}
              </select>
              <span aria-hidden="true" className="text-center text-xs text-muted-foreground">to</span>
              <select aria-label={"End hour in " + cities[member.city][0]} className={field} value={member.end} onChange={event => editMember(index, { end: Number(event.target.value) })}>
                {boundaries.slice(1).map(minute => <option key={minute} value={minute} disabled={minute === member.start}>{utcClock(minute)}</option>)}
              </select>
              <button type="button" aria-label={"Remove " + cities[member.city][0]} disabled={team.length <= 2} className="grid min-h-10 place-items-center rounded-md text-muted-foreground hover:bg-muted disabled:opacity-30" onClick={() => change({ team: team.filter((_, i) => i !== index) })}><X size={15} /></button>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3 border-t pt-3">
          <label className="grid gap-1 text-xs font-medium">Date (UTC)
            <input type="date" className={field} value={day} min="2000-01-01" max="2099-12-31" onChange={event => { if (validDay(event.target.value)) change({ day: event.target.value }); }} />
          </label>
          <label className="grid gap-1 text-xs font-medium">Meeting length
            <select className={field} value={duration} onChange={event => change({ duration: Number(event.target.value) })}>{durations.map(d => <option key={d} value={d}>{d} minutes</option>)}</select>
          </label>
        </div>
      </section>

      <section className="mw-panel" aria-labelledby="overlap-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2">
          <h2 id="overlap-heading" className="text-lg font-semibold tracking-tight">Working-hour overlap</h2>
          <span className="font-mono text-xs text-muted-foreground">{day} · UTC</span>
        </div>
        <div className="my-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-y py-4">
          <div className="mw-ring" aria-hidden="true" style={{ backgroundImage: "conic-gradient(" + ink + " 0 " + sharedEnd + "%," + mid + " " + sharedEnd + "% " + partialEnd + "%," + paper + " " + partialEnd + "% 100%)" }} />
          <dl className="flex flex-wrap gap-x-5 gap-y-2">
            {portions.map(part => <div key={part.label}><dt className="flex items-center gap-1.5 text-xs text-muted-foreground"><i aria-hidden="true" className="size-2 rounded-sm border border-foreground/15" style={{ backgroundColor: part.color }} />{part.label}</dt><dd className="mt-0.5 font-mono text-lg font-medium tabular-nums">{span(part.count * stepMinutes)}</dd></div>)}
          </dl>
        </div>
        <figure aria-label="Working hours across the UTC day" className="grid gap-2">
          <div className="mw-track-row"><span className="text-xs text-muted-foreground">UTC</span><div className="flex justify-between font-mono text-[10px] text-muted-foreground">{["00","06","12","18","24"].map(h => <span key={h}>{h}</span>)}</div></div>
          {team.map((member, i) => <TimelineRow key={member.city} name={cities[member.city][0]} colors={data.rows[i].map(on => on ? mid : paper)} slot={slot} duration={duration} />)}
          <TimelineRow name="All cities" colors={data.counts.map(count => count === team.length ? ink : paper)} slot={slot} duration={duration} />
          <figcaption className="mt-1 text-xs text-muted-foreground">Longest shared block <strong className="font-medium text-foreground">{span(data.longest * stepMinutes)}</strong> · {data.slots.length} matching start times</figcaption>
        </figure>
        <label className="mt-4 block border-t pt-3 text-sm">Explore start time <strong className="float-right font-mono">{utcClock(slot * stepMinutes)} UTC</strong>
          <input className="mt-1 block h-8 w-full cursor-pointer accent-foreground" type="range" min="0" max={maxSlot} value={slot} aria-label="Explore start time" aria-valuetext={utcClock(slot * stepMinutes) + " UTC"} onChange={event => change({ slot: Number(event.target.value) })} />
        </label>
      </section>

      <section className="mw-panel" aria-labelledby="slot-heading">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="slot-heading" className="text-lg font-semibold tracking-tight">Choose a meeting time</h2>
          {data.slots.length > 0 && <select aria-label="Matching start times" className={field} value={fits ? slot : ""} onChange={event => change({ slot: Number(event.target.value) })}>
            <option disabled value="">Matching starts</option>
            {data.slots.map(i => <option key={i} value={i}>{utcClock(i * stepMinutes)} UTC</option>)}
          </select>}
        </div>
        <p className="my-3 text-sm text-muted-foreground" role="status">{fits ? "The full meeting fits every city’s hours." : data.slots.length ? "This start falls outside working hours. Choose a matching start above." : "No shared start fits. Try a shorter meeting or adjust a city’s hours."}</p>
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <caption className="sr-only">Local start and end of the selected meeting</caption>
          <thead className="text-muted-foreground"><tr>{["City", "Local start", "Local end"].map(h => <th key={h} scope="col" className="pb-2 pr-2 font-medium">{h}</th>)}</tr></thead>
          <tbody>{team.map(({city}) => <tr key={city} className="border-t"><th scope="row" className="py-2 pr-2 font-semibold">{cities[city][0]}</th><td className="py-2 pr-2 tabular-nums">{cityStamp(city, start)}</td><td className="py-2 tabular-nums">{cityStamp(city, end)}</td></tr>)}</tbody>
        </table>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" disabled={!fits} className={action + " bg-primary text-primary-foreground hover:bg-primary/90"} onClick={download}><CalendarPlus size={16} /> Save calendar event</button>
          <button type="button" className={action} onClick={share}><Link2 size={16} /> Copy plan link</button>
        </div>
        <p aria-live="polite" className="mt-2 empty:mt-0 text-xs text-muted-foreground">{message}</p>
        {manualLink && <input aria-label="Shareable plan link" className={field + " mt-2 w-full"} value={manualLink} readOnly onFocus={event => event.target.select()} />}
      </section>
    </div>
  );
}

export function MeetingPlanner() {
  const [plan, setPlan] = useState<Plan | null>(null);
  useEffect(() => {
    const read = () => setPlan(readPlan(window.location.hash, new Date().toISOString().slice(0, 10)));
    const frame = requestAnimationFrame(read);
    window.addEventListener("hashchange", read);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", read);
    };
  }, []);
  if (!plan) return <div className="rounded-xl border p-4 text-sm text-muted-foreground">Loading local time zones…<noscript> Enable JavaScript to compare schedules on your device.</noscript></div>;
  return <PlannerEditor plan={plan} setPlan={setPlan} />;
}
