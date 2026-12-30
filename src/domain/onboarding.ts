import { categories } from "./config";
import type { Mode, Privacy, Role } from "./types";

export type Journey = Extract<Role, "cliente" | "acompanante">;
export const journeys = {
  cliente: [["Cuenta"], ["Bienvenida"]],
  acompanante: [
    ["Cuenta"], ["Identidad", "Perfil público"], ["Experiencias", "Tarifas"],
    ["Disponibilidad", "Fotografías"], ["Revisión"],
  ],
} as const;
export type Stage = (typeof journeys)[Journey][number][number] | "Perfil básico";

export function blockIssue(stages: readonly Stage[], data: Draft) {
  for (const stage of stages) {
    const issue = stageIssue(stage, data);
    if (issue) return issue;
  }
  return "";
}

export const weekdays = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
export const modalities: Record<Mode, string> = { presencial: "Presencial", virtual: "Virtual" };
export const privacyOptions: Record<Privacy, [string, string]> = {
  publica: ["Público", "Quien visite tu perfil podrá ver tus fotos."],
  protegida: ["Protegido", "Solo las cuentas con identidad y edad verificadas podrán verlas."],
  privada: ["Privado", "Cada persona deberá solicitar acceso. Tú podrás autorizarlo o revocarlo."],
};

export type Offer = { name: string; mode: Mode; price: string; duration: string };
export type Interval = { active: boolean; start: string; end: string };
export type Draft = {
  name: string; email: string; intro: string; city: string; interests: string; languages: string;
  modes: Mode[]; plans: string[]; rates: Record<string, Offer>; weekly: Interval[]; privacy: Privacy;
};

export function newDraft(): Draft {
  return {
    name: "", email: "", intro: "", city: "", interests: "", languages: "", modes: [], plans: [],
    rates: {}, weekly: weekdays.map(() => ({ active: false, start: "10:00", end: "18:00" })), privacy: "privada",
  };
}

export function toggle<T>(items: T[], item: T) {
  return items.includes(item) ? items.filter((other) => other !== item) : [...items, item];
}

export function suggestedOffer(id: string, modes: Mode[]): Offer {
  const category = categories.find((c) => c.id === id);
  return {
    name: category?.label ?? "", duration: "60", price: "",
    mode: id === "videollamadas" && modes.includes("virtual") ? "virtual" : modes[0],
  };
}

export function stageIssue(stage: Stage, data: Draft) {
  if (stage === "Perfil básico" || stage === "Perfil público") {
    if (data.name.trim().length < 2) return "Escribe un nombre público de al menos dos caracteres.";
    if (stage === "Perfil público") {
      if (!data.intro.trim()) return "Escribe una breve presentación.";
      if (!data.city) return "Selecciona tu ciudad.";
      if (!data.interests.trim() || !data.languages.trim()) return "Incluye al menos un interés y un idioma.";
      if (!data.modes.length) return "Elige al menos una modalidad.";
    }
  }
  if (stage === "Experiencias" && !data.plans.length) return "Selecciona al menos una categoría.";
  if (stage === "Tarifas") {
    for (const id of data.plans) {
      const offer = data.rates[id];
      if (!offer?.name.trim()) return "Escribe el nombre de cada servicio.";
      if (!data.modes.includes(offer.mode)) return "Elige una modalidad disponible para cada servicio.";
      if (!Number.isInteger(+offer.duration) || +offer.duration <= 0) return "Indica una duración en minutos enteros mayor que cero.";
      if (!/^\d+(\.\d{1,2})?$/.test(offer.price) || +offer.price <= 0 || !Number.isSafeInteger(Math.round(+offer.price * 100)))
        return "Usa un precio mayor que cero con hasta dos decimales en cada servicio.";
    }
  }
  if (stage === "Disponibilidad") {
    const active = data.weekly.filter((day) => day.active);
    if (!active.length) return "Selecciona al menos un día disponible.";
    if (active.some(({ start, end }) => !start || !end || start >= end)) return "La hora de fin debe ser posterior a la de inicio en cada día.";
    const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
    const longest = Math.max(...active.map(({ start, end }) => minutes(end) - minutes(start)));
    if (data.plans.some((id) => +data.rates[id].duration > longest))
      return "Amplía un horario para que quepa el servicio más largo o ajusta su duración en Tarifas.";
  }
  return "";
}
