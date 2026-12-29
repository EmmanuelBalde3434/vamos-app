import { business } from "./config";
import type { Booking, Profile } from "./types";

const dateFormat = new Intl.DateTimeFormat("en-CA", { timeZone: business.timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
const displayDate = new Intl.DateTimeFormat("es-MX", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" });
const money = new Intl.NumberFormat("es-MX", { style: "currency", currency: business.currency, minimumFractionDigits: 0 });

export const mxn = (amount: number) => money.format(amount);
export const today = (now = new Date()) => dateFormat.format(now);
export const dateLabel = (date: string) => displayDate.format(new Date(date + "T12:00:00Z"));

export function addDays(date: string, days: number) {
  const next = new Date(date + "T12:00:00Z");
  next.setUTCDate(next.getUTCDate() + days);
  return next.toISOString().slice(0, 10);
}

const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

export function timesFor(profile: Profile, date: string, minutes: number, now = new Date()) {
  const start = today(now);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < start || date > addDays(start, business.bookingWindowDays)) return [];
  const parsed = new Date(date + "T12:00:00Z");
  if (!Number.isFinite(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== date || !profile.schedule.days.includes(parsed.getUTCDay())) return [];
  const localTime = new Intl.DateTimeFormat("en-GB", { timeZone: business.timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(now);
  return profile.schedule.starts.filter((time) =>
    (date > start || time > localTime) && toMinutes(time) + minutes <= toMinutes(profile.schedule.closes),
  );
}

export function upcomingDates(profile: Profile, minutes: number, now = new Date()) {
  const start = today(now);
  return Array.from({ length: 14 }, (_, index) => addDays(start, index))
    .filter((date) => timesFor(profile, date, minutes, now).length > 0).slice(0, 5);
}

export function quote(service: number, extras = 0): Booking["amounts"] {
  const cents = Math.round(service * 100);
  const additionalCents = Math.round(extras * 100);
  const commission = Math.round(cents * business.commissionRate);
  return {
    service: cents / 100,
    extras: additionalCents / 100,
    total: (cents + additionalCents) / 100,
    commission: commission / 100,
    hostIncome: (cents - commission) / 100,
  };
}

export function overlaps(firstStart: string, firstDuration: number, secondStart: string, secondDuration: number) {
  const first = toMinutes(firstStart);
  const second = toMinutes(secondStart);
  return first < second + secondDuration && second < first + firstDuration;
}
