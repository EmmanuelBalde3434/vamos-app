import { CalendarDays, Coffee, Compass, Video } from "lucide-react";

export const brand = {
  name: "¿Vamos?",
  slogan: "Tú eliges el plan, nosotros conectamos.",
};

export const business = {
  commissionRate: 0.15,
  currency: "MXN",
  timeZone: "America/Mexico_City",
  bookingWindowDays: 60,
};

export const categories = [
  { id: "citas", label: "Citas", description: "Un café, un helado o una vuelta.", icon: Coffee },
  { id: "videollamadas", label: "Videollamadas", description: "Conversa o juega en línea.", icon: Video },
  { id: "eventos", label: "Eventos", description: "Fiestas, bodas y reuniones.", icon: CalendarDays },
  { id: "experiencias", label: "Experiencias", description: "Caminatas, museos y talleres.", icon: Compass },
];

export const cities = [
  { id: "cdmx", label: "CDMX" },
  { id: "gdl", label: "Guadalajara" },
  { id: "mty", label: "Monterrey" },
  { id: "puebla", label: "Puebla" },
  { id: "qro", label: "Querétaro" },
  { id: "merida", label: "Mérida" },
];

export const cityName = (id: string) => cities.find((city) => city.id === id)?.label ?? id;
