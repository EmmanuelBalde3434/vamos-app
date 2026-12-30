"use client";

import { useSyncExternalStore } from "react";
import type { Booking, PhotoStatus } from "@/domain/types";

export type Conversation = {
  updatedAt?: string;
  messages: { id: string; text: string; sentAt?: string }[];
  photo?: PhotoStatus;
  blocked?: boolean;
  reported?: boolean;
};

type DemoState = {
  favorites: string[];
  bookings: Booking[];
  conversations: Record<string, Conversation>;
};

const key = "vamos:demo:v1";
const event = "vamos:change";
const empty: DemoState = { favorites: [], bookings: [], conversations: {} };
export const emptyConversation: Conversation = { messages: [] };

let previousRaw: string | null = null;
let previousState = empty;
let memoryOnly = false;

export function getDemoState() {
  if (memoryOnly) return previousState;
  try {
    const raw = localStorage.getItem(key);
    if (raw === previousRaw) return previousState;
    previousRaw = raw;
    previousState = empty;
    const parsed = raw ? JSON.parse(raw) as Partial<DemoState> | null : null;
    if (Array.isArray(parsed?.favorites) && Array.isArray(parsed.bookings) && parsed.conversations && typeof parsed.conversations === "object") {
      previousState = { favorites: parsed.favorites, bookings: parsed.bookings, conversations: parsed.conversations };
    }
  } catch {
    // If storage is unavailable, keep the in-memory state for this tab.
  }
  return previousState;
}

export function updateDemo(change: (state: DemoState) => DemoState) {
  const next = change(getDemoState());
  const raw = JSON.stringify(next);
  try {
    localStorage.setItem(key, raw);
    previousRaw = raw;
  } catch {
    memoryOnly = true;
  }
  previousState = next;
  window.dispatchEvent(new Event(event));
}

export function updateConversation(slug: string, change: (conversation: Conversation) => Conversation) {
  updateDemo((state) => ({
    ...state,
    conversations: { ...state.conversations, [slug]: { ...change(state.conversations[slug] ?? emptyConversation), updatedAt: new Date().toISOString() } },
  }));
}

export function cancelBooking(id: string) {
  updateDemo((state) => ({ ...state, bookings: state.bookings.map((item) =>
    item.id === id ? { ...item, status: "cancelada" } : item) }));
}

function subscribe(callback: () => void) {
  function onStorage(change: StorageEvent) {
    if (change.key === key || change.key === null) callback();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(event, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(event, callback);
  };
}

export const useDemoState = () => useSyncExternalStore(subscribe, getDemoState, () => empty);
