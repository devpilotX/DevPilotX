export const plannerPath = "/tools/meeting-window/";
export const stepMinutes = 15;
export const stepMs = stepMinutes * 60_000;
export const durations = [15, 30, 45, 60, 90, 120] as const;

export const cities = {
  london: ["London", "Europe/London"],
  dubai: ["Dubai", "Asia/Dubai"],
  bengaluru: ["Bengaluru", "Asia/Kolkata"],
  delhi: ["New Delhi", "Asia/Kolkata"],
  kathmandu: ["Kathmandu", "Asia/Kathmandu"],
  singapore: ["Singapore", "Asia/Singapore"],
  tokyo: ["Tokyo", "Asia/Tokyo"],
  shanghai: ["Shanghai", "Asia/Shanghai"],
  seoul: ["Seoul", "Asia/Seoul"],
  bangkok: ["Bangkok", "Asia/Bangkok"],
  karachi: ["Karachi", "Asia/Karachi"],
  sydney: ["Sydney", "Australia/Sydney"],
  adelaide: ["Adelaide", "Australia/Adelaide"],
  auckland: ["Auckland", "Pacific/Auckland"],
  newyork: ["New York", "America/New_York"],
  toronto: ["Toronto", "America/Toronto"],
  chicago: ["Chicago", "America/Chicago"],
  denver: ["Denver", "America/Denver"],
  losangeles: ["Los Angeles", "America/Los_Angeles"],
  mexico: ["Mexico City", "America/Mexico_City"],
  saopaulo: ["São Paulo", "America/Sao_Paulo"],
  paris: ["Paris", "Europe/Paris"],
  berlin: ["Berlin", "Europe/Berlin"],
  lagos: ["Lagos", "Africa/Lagos"],
  nairobi: ["Nairobi", "Africa/Nairobi"],
  johannesburg: ["Johannesburg", "Africa/Johannesburg"],
  utc: ["UTC", "UTC"],
} as const;

export type City = keyof typeof cities;
export type Schedule = { city: City; start: number; end: number };
export type Plan = { day: string; duration: number; team: Schedule[]; slot: number };

export const teams = [
  { name: "Europe & Asia", members: ["london", "dubai", "bengaluru"] },
  { name: "Across the Atlantic", members: ["newyork", "london", "paris"] },
  { name: "Asia Pacific", members: ["singapore", "tokyo", "sydney"] },
] as const;

const formats = new Map<string, Intl.DateTimeFormat>();
function formatter(city: City, type: "clock" | "stamp") {
  const zone = cities[city][1];
  const key = zone + type;
  let format = formats.get(key);
  if (!format) {
    const extra: Intl.DateTimeFormatOptions = type === "stamp"
      ? { month: "short", day: "numeric", timeZoneName: "shortOffset" } : {};
    format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: zone, ...extra,
    });
    formats.set(key, format);
  }
  return format;
}

export function cityClock(city: City, instant: number) {
  return formatter(city, "clock").format(instant);
}

export function cityStamp(city: City, instant: number) {
  return formatter(city, "stamp").format(instant);
}

export function utcClock(minute: number) {
  const hour = Math.floor(minute / 60);
  return String(hour).padStart(2, "0") + ":" + String(minute % 60).padStart(2, "0");
}

export function span(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (!hours) return remainder + "m";
  return hours + "h" + (remainder ? " " + remainder + "m" : "");
}

export function validDay(day: string) {
  if (!/^20\d\d-\d\d-\d\d$/.test(day)) return false;
  const time = Date.parse(day + "T00:00:00Z");
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === day;
}

export function presetTeam(index: number): Schedule[] {
  return (teams[index] ?? teams[0]).members.map(city => ({ city, start: 540, end: 1020 }));
}

function boundary(value: string) {
  const [hour, minute = "00"] = value.split(":");
  return Number(hour) * 60 + Number(minute);
}

export function readPlan(hash: string, today: string): Plan {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const day = params.get("day") ?? "";
  const duration = durations.find(value => String(value) === params.get("duration")) ?? 30;
  const team: Schedule[] = [];
  for (const entry of (params.get("team") ?? "").split(",").slice(0, 4)) {
    const match = /^([a-z]+)\.(\d{1,2}(?::(?:00|15|30|45))?)\.(\d{1,2}(?::(?:00|15|30|45))?)$/.exec(entry);
    if (!match || !Object.hasOwn(cities, match[1])) continue;
    const city = match[1] as City;
    const start = boundary(match[2]);
    const end = boundary(match[3]) || 1440;
    if (start >= 1440 || end > 1440 || start === end || team.some(member => member.city === city)) continue;
    team.push({ city, start, end });
  }
  const slot = params.has("slot") ? Number(params.get("slot")) : -1;
  return {
    day: validDay(day) ? day : today,
    duration,
    team: team.length >= 2 ? team : presetTeam(Number(params.get("preset"))),
    slot: Number.isInteger(slot) && slot >= 0 && slot < 96 ? slot : -1,
  };
}

export function planFragment(plan: Plan) {
  const params = new URLSearchParams({
    day: plan.day, duration: String(plan.duration), slot: String(plan.slot),
    team: plan.team.map(({ city, start, end }) => [city, utcClock(start), utcClock(end)].join(".")).join(","),
  });
  return "#" + params.toString();
}

// Walk real instants so a repeated or skipped local hour is counted correctly.
export function availability(plan: Pick<Plan, "day" | "team" | "duration">) {
  const midnight = Date.parse(plan.day + "T00:00:00Z");
  const rows = plan.team.map(({ city, start, end }) => Array.from({ length: 96 }, (_, i) => {
    const minute = boundary(cityClock(city, midnight + i * stepMs));
    return start < end ? minute >= start && minute < end : minute >= start || minute < end;
  }));
  const counts = Array.from({ length: 96 }, (_, i) => rows.filter(row => row[i]).length);
  const shared = counts.filter(count => count === plan.team.length).length;
  const partial = counts.filter(count => count > 0 && count < plan.team.length).length;
  const slots: number[] = [];
  let run = 0;
  let longest = 0;
  const required = plan.duration / stepMinutes;
  for (let i = 0; i < counts.length; i++) {
    run = counts[i] === plan.team.length ? run + 1 : 0;
    longest = Math.max(longest, run);
    if (run >= required) slots.push(i - required + 1);
  }
  return { midnight, rows, counts, shared, partial, longest, slots };
}

export function calendarFile(start: number, duration: number, uid: string, now: number) {
  const stamp = (time: number) => new Date(time).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//DevPilotX//Meeting Window//EN", "BEGIN:VEVENT",
    "UID:" + uid + "@devpilotx.me", "DTSTAMP:" + stamp(now), "DTSTART:" + stamp(start),
    "DTEND:" + stamp(start + duration * 60_000), "SUMMARY:Team meeting", "END:VEVENT", "END:VCALENDAR", "",
  ].join("\r\n");
}
