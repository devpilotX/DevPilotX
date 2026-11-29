// Run with Node 22.6+ using node --experimental-strip-types --test scripts/meeting-window.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { availability, calendarFile, cityClock, planFragment, readPlan } from "../src/lib/meeting-window.ts";

const today = "2026-11-29";
function calculate(day, team, duration) {
  return availability(readPlan(new URLSearchParams({ day, team, duration: String(duration) }).toString(), today));
}

test("a repeated hour is a real two-hour meeting, and a skipped hour has no starts", () => {
  assert.deepEqual(calculate("2026-11-01", "newyork.1.2,utc.0.24", 120).slots, [20]);
  assert.deepEqual(calculate("2026-03-08", "newyork.2.3,utc.0.24", 15).slots, []);
});

test("a quarter-hour offset and quarter-hour shift boundaries are both retained", () => {
  const result = calculate(today, "kathmandu.09:15.10:00,utc.0.24", 30);
  assert.deepEqual(result.slots, [14, 15]);
  assert.equal(result.shared, 3);
  assert.equal(result.longest, 3);
  assert.equal(result.partial, 93);
});

test("an overnight shift has two separate spans on the UTC day", () => {
  const result = calculate(today, "london.22.2,utc.0.24", 120);
  assert.deepEqual(result.slots, [0, 88]);
  assert.equal(result.shared, 16);
  assert.equal(result.longest, 8);
});

test("one UTC day across the international date line uses local civil times", () => {
  const time = Date.parse("2026-12-31T12:00:00Z");
  assert.equal(cityClock("auckland", time), "01:00");
  assert.equal(cityClock("losangeles", time), "04:00");
  assert.ok(calculate("2026-12-31", "auckland.1.2,losangeles.4.5", 60).slots.includes(48));
});

test("links round-trip with their selected slot, and malformed dates or cities fall back", () => {
  const plan = readPlan("#day=2028-02-29&team=dubai.08:15.17:30,sydney.9.17&duration=45&slot=32", today);
  assert.deepEqual(readPlan(planFragment(plan), today), plan);
  const invalid = readPlan("#day=2026-02-31&team=unknown.9.17,london.0.24:15&duration=300&slot=999", today);
  assert.deepEqual(invalid, readPlan("", today));
});

test("calendar events retain elapsed duration when crossing a date boundary", () => {
  const start = Date.parse("2026-12-31T23:30:00Z");
  const lines = calendarFile(start, 30, "test", start).split("\r\n");
  assert.ok(lines.includes("DTSTART:20261231T233000Z"));
  assert.ok(lines.includes("DTEND:20270101T000000Z"));
  assert.ok(lines.includes("UID:test@devpilotx.me"));
  assert.equal(lines.at(-1), "");
});
