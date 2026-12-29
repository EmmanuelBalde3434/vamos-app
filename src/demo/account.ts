"use client";

import { useSyncExternalStore } from "react";
import type { Journey } from "@/domain/onboarding";
export const accounts = {
  cliente: { label: "Cliente", name: "Dani", email: "cliente@vamos.test" },
  acompanante: { label: "Acompañante", name: "Sol", email: "acompanante@vamos.test" },
};

// Texto de ejemplo público. La modalidad solo modifica la presentación.
export const exampleText = "VamosDemo";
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

export function setJourney(value: Journey | null) {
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
