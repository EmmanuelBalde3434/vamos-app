"use client";

import { useSyncExternalStore } from "react";
import { newDraft, type Draft, type Journey } from "@/domain/onboarding";
export const accounts = {
  cliente: { label: "Cliente", name: "Dani", email: "cliente@vamos.test" },
  acompanante: { label: "Acompañante", name: "Sol", email: "acompanante@vamos.test" },
};

// Texto de ejemplo público. La modalidad solo modifica la presentación.
export const exampleText = "VamosJuntos";
const key = "vamos:recorrido";
const eventName = "vamos:recorrido-cambio";
let fallback: Journey | null = null;
let useMemory = false;

export function isJourney(value: unknown): value is Journey {
  return value === "cliente" || value === "acompanante";
}

function current() {
  if (!useMemory) {
    try {
      const value = sessionStorage.getItem(key);
      return isJourney(value) ? value : null;
    } catch {
      useMemory = true;
    }
  }
  return fallback;
}

// Only keep the editable example in memory. The sign-in email stays out of it.
let profile: Draft | undefined;

export function exampleProfile(role: Journey): Draft {
  const data = newDraft();
  data.name = accounts[role].name;
  data.city = "cdmx";
  data.intro = "Me gusta descubrir música y caminar por la ciudad.";
  data.interests = "Música, paseos";
  data.languages = "Español";
  data.modes = ["presencial", "virtual"];
  data.plans = ["citas"];
  data.rates.citas = { name: "Café y paseo", mode: "presencial", duration: "60", price: "320" };
  data.weekly[5].active = true;
  return data;
}

export function saveProfile(data: Draft) {
  profile = { ...data, email: "" };
  window.dispatchEvent(new Event(eventName));
}

export function useProfile() {
  return useSyncExternalStore(subscribe, () => profile, () => undefined);
}

export function setJourney(value: Journey | null, draft?: Draft) {
  profile = draft && value ? { ...draft, email: "" } : undefined;
  fallback = value;
  try {
    if (value) sessionStorage.setItem(key, value);
    else sessionStorage.removeItem(key);
  } catch {
    useMemory = true;
  }
  window.dispatchEvent(new Event(eventName));
}

function subscribe(listener: () => void) {
  window.addEventListener(eventName, listener);
  return () => window.removeEventListener(eventName, listener);
}

export function useJourney() {
  return useSyncExternalStore(subscribe, current, () => null);
}

export function matchDemo(email: string, input: string) {
  if (input !== exampleText) return null;
  const address = email.trim().toLowerCase();
  return (["cliente", "acompanante"] as const).find((id) => accounts[id].email === address) ?? null;
}
