import type { Mode, Privacy, Profile, Service } from "@/domain/types";

function offer(id: string, category: string, name: string, mode: Mode, options: [number, number][]): Service {
  return { id, category, name, mode, options: options.map(([minutes, price]) => ({ minutes, price })) };
}

function profile(base: Omit<Profile, "photos" | "languages" | "boundaries" | "schedule"> & {
  privacy: Privacy;
  photo?: string;
  extraPhoto?: string;
  languages?: string[];
  days: number[];
  times: string[];
}): Profile {
  const { photo, extraPhoto, days, times, languages = ["Español"], ...details } = base;
  return {
    ...details,
    languages,
    boundaries: ["Encuentros en lugares públicos", "Acuerdos y comunicación dentro de ¿Vamos?", "Respeto por los límites de ambas partes"],
    photos: details.privacy === "publica" ? [
      ...(photo ? [{ src: "/media/fase-1-2/" + photo + ".webp", alt: "Retrato sintético de " + details.name }] : []),
      ...(extraPhoto ? [{ src: "/media/" + extraPhoto + ".webp", alt: "Mesa de trabajo del estudio ficticio de " + details.name }] : []),
    ] : [],
    schedule: { days, starts: times, closes: "22:00" },
  };
}

export const profiles = [
  profile({ slug: "valeria", name: "Valeria", age: 28, city: "cdmx", photo: "valeria", privacy: "publica",
    intro: "Soy ilustradora y colecciono cafeterías con buena luz. Me gusta caminar sin prisa y descubrir los rincones que hacen que la ciudad se sienta como un barrio.",
    interests: ["Café", "Arte", "Paseos"], languages: ["Español", "Inglés"], rating: 4.9,
    review: "Acordamos el punto de encuentro con facilidad y la charla fluyó desde el primer café.",
    days: [1, 2, 4, 6], times: ["10:00", "13:00", "17:00"],
    services: [offer("cafe", "citas", "Café y buena charla", "presencial", [[60, 320], [90, 440]]), offer("museo", "experiencias", "Una tarde de museo", "presencial", [[90, 480], [120, 600]])] }),
  profile({ slug: "nina", name: "Nina", age: 29, city: "gdl", photo: "nina", privacy: "publica",
    intro: "Siempre traigo una cámara en la mochila. Me encantan los mercados, las historias detrás de un objeto y las sobremesas que se alargan.",
    interests: ["Fotografía", "Arte", "Café"], rating: 4.8, review: "Tuvo buenas ideas para el recorrido y respetó todos los acuerdos.",
    days: [2, 3, 5, 6], times: ["11:00", "15:00", "18:00"],
    services: [offer("foto", "experiencias", "Paseo fotográfico", "presencial", [[60, 360], [120, 620]]), offer("video", "videollamadas", "Hablemos de fotografía", "virtual", [[30, 150], [60, 250]])] }),
  profile({ slug: "mariana", name: "Mariana", age: 33, city: "mty", privacy: "privada",
    intro: "Me gustan los eventos donde siempre cabe una anécdota más. Sé romper el hielo en una mesa nueva y también disfruto un plan tranquilo de café.",
    interests: ["Cocina", "Música", "Café"], languages: ["Español", "Inglés"], rating: 5, review: "Llegó a tiempo, nos coordinamos bien y me hizo sentir a gusto en la reunión.",
    days: [4, 5, 6, 0], times: ["12:00", "17:00", "19:00"],
    services: [offer("fiesta", "eventos", "Compañía para una celebración", "presencial", [[120, 650], [180, 900]]), offer("cafe", "citas", "Café de fin de semana", "presencial", [[60, 350]])] }),
  profile({ slug: "renata", name: "Renata", age: 30, city: "puebla", photo: "renata", privacy: "publica",
    intro: "Hago listas de libros que casi nunca termino. Si te gustan las librerías de segunda mano o comentar un final de película, tenemos plan.",
    interests: ["Libros", "Cine", "Café"], days: [1, 3, 5], times: ["13:00", "16:00", "19:00"],
    services: [offer("cine", "citas", "Cine y sobremesa", "presencial", [[120, 390]]), offer("lectura", "videollamadas", "Una charla de libros", "virtual", [[15, 80], [30, 150], [60, 250]])] }),
  profile({ slug: "sofia", name: "Sofía", age: 27, city: "cdmx", photo: "sofia", privacy: "publica",
    intro: "Entre semana diseño espacios y el domingo busco algún rincón de la ciudad para dibujar. También juego en línea y me gusta enseñar a quien empieza.",
    interests: ["Arquitectura", "Videojuegos", "Arte"], rating: 4.9, review: "Me explicó el juego con paciencia y estuvo pendiente del horario que acordamos.",
    days: [1, 3, 6, 0], times: ["10:00", "16:00", "20:00"],
    services: [offer("juegos", "videollamadas", "Jugamos en línea", "virtual", [[30, 130], [60, 240], [90, 340]]), offer("dibujo", "experiencias", "Dibujo urbano", "presencial", [[90, 380]])] }),
  profile({ slug: "fer", name: "Fer", age: 31, city: "qro", photo: "fer", privacy: "publica",
    intro: "Tengo debilidad por los parques, las plantas y los panes recién horneados. Conozco rutas tranquilas para explorar Querétaro a pie.",
    interests: ["Paseos", "Naturaleza", "Cocina"], days: [2, 4, 6], times: ["09:00", "12:00", "15:00"],
    services: [offer("paseo", "citas", "Paseo por el centro", "presencial", [[60, 300], [90, 400]]), offer("comida", "experiencias", "Mercado y antojitos", "presencial", [[90, 450]])] }),
  profile({ slug: "lucia", name: "Lucía", age: 34, city: "merida", photo: "lucia", privacy: "publica",
    intro: "Soy de sobremesas largas y me encanta descubrir música en vivo. Siempre propongo un punto de encuentro público y fácil de ubicar.",
    interests: ["Música", "Cocina", "Paseos"], rating: 4.7, review: "Me avisó con tiempo del cambio de sede y eligió un punto de encuentro fácil.",
    days: [3, 4, 5, 6], times: ["15:00", "17:00", "19:00"],
    services: [offer("concierto", "experiencias", "Concierto en la ciudad", "presencial", [[120, 550]]), offer("boda", "eventos", "Compañía para una boda", "presencial", [[120, 720], [180, 980]])] }),
  profile({ slug: "ines", name: "Inés", age: 35, city: "cdmx", privacy: "protegida",
    intro: "Escucho discos completos y hago cerámica los sábados. Una buena conversación para mí mezcla curiosidad, humor y pausas cómodas.",
    interests: ["Música", "Arte", "Libros"], days: [2, 5, 0], times: ["10:00", "14:00", "18:30"],
    services: [offer("ceramica", "experiencias", "Tarde de cerámica", "presencial", [[90, 520], [120, 660]]), offer("charla", "videollamadas", "Charla y recomendaciones", "virtual", [[30, 160], [60, 280]])] }),
  profile({ slug: "camila", name: "Camila", age: 29, city: "gdl", photo: "camila", extraPhoto: "taller", privacy: "publica",
    intro: "Dibujo, trabajo en un taller y me encanta probar técnicas nuevas. Me apunto a un museo o a una charla sobre proyectos creativos.",
    interests: ["Arte", "Diseño", "Fotografía"], languages: ["Español", "Inglés"], rating: 5, review: "Compartió buenas ideas para el taller y cuidó que el plan funcionara para las dos partes.",
    days: [1, 2, 4, 6], times: ["10:00", "14:00", "17:30"],
    services: [offer("taller", "experiencias", "Taller creativo en compañía", "presencial", [[90, 460], [120, 580]]), offer("charla", "videollamadas", "Charla sobre ideas creativas", "virtual", [[30, 150], [60, 270]])] }),
  profile({ slug: "paola", name: "Paola", age: 36, city: "mty", privacy: "protegida",
    intro: "Organizo reuniones pequeñas y tengo alma de anfitriona. Me gusta conversar sobre cine y descubrir buenos lugares para cenar.",
    interests: ["Cine", "Cocina", "Música"], rating: 4.8, review: "Confirmó nuestros acuerdos el día anterior y estuvo en el lugar a la hora acordada.",
    days: [3, 4, 5], times: ["14:00", "17:00", "19:00"],
    services: [offer("cena", "eventos", "Cena o reunión de grupo", "presencial", [[90, 520], [180, 1050]]), offer("cine", "videollamadas", "Club de cine virtual", "virtual", [[30, 150], [60, 260]])] }),
  profile({ slug: "elena", name: "Elena", age: 28, city: "puebla", privacy: "privada",
    intro: "Mi plan ideal incluye arquitectura, historia local y helado. Me gusta enseñar mis rincones favoritos a quienes visitan la ciudad.",
    interests: ["Arquitectura", "Historia", "Paseos"], days: [1, 4, 6, 0], times: ["09:30", "12:00", "15:30"],
    services: [offer("historia", "experiencias", "Ruta de historia local", "presencial", [[60, 330], [120, 560]]), offer("cafe", "citas", "Café en el centro", "presencial", [[60, 300]])] }),
  profile({ slug: "alex", name: "Alex", age: 32, city: "qro", photo: "alex", privacy: "publica",
    intro: "Toco la guitarra, disfruto los juegos de mesa y me puedo pasar horas comentando un álbum. También acompaño a actividades grupales.",
    interests: ["Música", "Juegos de mesa", "Videojuegos"], days: [2, 3, 5, 0], times: ["12:00", "16:00", "19:00"],
    services: [offer("mesa", "experiencias", "Tarde de juegos de mesa", "presencial", [[60, 320], [120, 550]]), offer("en-linea", "videollamadas", "Música o juegos en línea", "virtual", [[15, 90], [30, 160], [60, 280]])] }),
];

export const interests = [...new Set(profiles.flatMap((person) => person.interests))].sort((a, b) => a.localeCompare(b, "es-MX"));
