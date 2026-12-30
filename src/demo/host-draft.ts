"use client";

import { useMemo, useSyncExternalStore } from "react";
import { categories, cities } from "@/domain/config";
import { journeys, newDraft, type Draft } from "@/domain/onboarding";
import { accounts } from "./account";

const key = "vamos:borrador-acompanante:1";
const change = "vamos:borrador-cambio";

function subscribe(listener: () => void) {
  window.addEventListener(change, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(change, listener);
    window.removeEventListener("storage", listener);
  };
}

function read() {
  try { return localStorage.getItem(key); } catch { return null; }
}

// Only the editable example and step are saved. Credentials never belong to the draft.
function profileFields(data: Draft) {
  const { name, intro, city, interests, languages, modes, plans, weekly, privacy } = data;
  const rates = Object.fromEntries(plans.map((id) => [id, data.rates[id]]));
  return { name, intro, city, interests, languages, modes, plans, rates, weekly, privacy };
}

export function saveDraft(index: number, data: Draft) {
  try {
    localStorage.setItem(key, JSON.stringify({ index, profile: profileFields(data) }));
    window.dispatchEvent(new Event(change));
    return true;
  } catch { return false; }
}

export function discardDraft() {
  try {
    localStorage.removeItem(key);
    window.dispatchEvent(new Event(change));
    return true;
  } catch { return false; }
}

function restore(raw: string | null) {
  if (!raw) return null;
  try {
    const { index, profile } = JSON.parse(raw) as { index: number; profile: Draft };
    if (!Number.isInteger(index) || index < 1 || index >= journeys.acompanante.length) return null;
    const data = newDraft();
    data.email = accounts.acompanante.email;
    const field = (value: unknown, max: number) => typeof value === "string" ? value.slice(0, max) : "";
    data.name = field(profile.name, 42);
    data.intro = field(profile.intro, 300);
    data.interests = field(profile.interests, 100);
    data.languages = field(profile.languages, 100);
    data.city = cities.find(({ id }) => id === profile.city)?.id ?? "";
    if (profile.privacy === "publica" || profile.privacy === "protegida") data.privacy = profile.privacy;
    for (const mode of ["presencial", "virtual"] as const) {
      if (profile.modes.includes(mode)) data.modes.push(mode);
    }
    for (const { id } of categories) {
      if (!profile.plans.includes(id)) continue;
      const offer = profile.rates[id];
      data.plans.push(id);
      data.rates[id] = {
        name: field(offer.name, 70), duration: field(offer.duration, 16), price: field(offer.price, 20),
        mode: offer.mode === "virtual" ? "virtual" : "presencial",
      };
    }
    const time = (value: string) => typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : "";
    data.weekly = data.weekly.map((_, i) => {
      const { active, start, end } = profile.weekly[i];
      return { active: active === true, start: time(start), end: time(end) };
    });
    return { index, data };
  } catch { return null; }
}

export function useHostDraft() {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  return useMemo(() => restore(raw), [raw]);
}
