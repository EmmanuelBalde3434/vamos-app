export type Mode = "presencial" | "virtual";
export type Role = "cliente" | "acompanante" | "administrador";
export type Privacy = "publica" | "protegida" | "privada";
export type PhotoStatus = "enviada" | "pendiente" | "aceptada" | "rechazada" | "revocada";

export interface Service {
  id: string;
  category: string;
  name: string;
  mode: Mode;
  options: { minutes: number; price: number }[];
}

export interface Profile {
  slug: string;
  name: string;
  age: number;
  city: string;
  intro: string;
  interests: string[];
  languages: string[];
  boundaries: string[];
  privacy: Privacy;
  photos: { src: string; alt: string }[];
  services: Service[];
  schedule: { days: number[]; starts: string[]; closes: string };
  rating?: number;
  review?: string;
}

export interface Booking {
  id: string;
  slug: string;
  service: string;
  date: string;
  time: string;
  minutes: number;
  status: "solicitada" | "cancelada" | "completada";
  amounts: {
    service: number;
    extras: number;
    total: number;
    commission: number;
    hostIncome: number;
  };
}

export type Review = {
  bookingId: string;
  reviewerId: string;
  recipientId: string;
  verifiedAt: string;
} & (
  | { recipientRole: "acompanante"; criteria: Record<"puntualidad" | "comunicacion" | "amabilidad" | "profesionalismo" | "acuerdos", number> }
  | { recipientRole: "cliente"; criteria: Record<"puntualidad" | "respeto" | "comunicacion" | "comportamiento" | "acuerdos", number> }
);
