import Image from "next/image";
import Link from "next/link";
import { CalendarDays, CameraOff, LockKeyhole, Star } from "lucide-react";
import { mxn } from "@/domain/booking";
import { cityName } from "@/domain/config";
import { startingRate, type Rate } from "@/domain/explore";
import type { Profile } from "@/domain/types";
import { Favorite } from "./favorite";

const weekdays = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];

export function PrivacyVisual({ privacy }: { privacy: Profile["privacy"] }) {
  const Icon = privacy === "publica" ? CameraOff : LockKeyhole;
  return (
    <div className={"privacy-visual " + privacy}>
      <Icon size={25} aria-hidden="true" />
      <strong>{privacy === "publica" ? "Sin fotografía" : privacy === "privada" ? "Fotos privadas" : "Fotos protegidas"}</strong>
      {privacy === "privada" && <span>La persona decide quién puede verlas.</span>}
      {privacy === "protegida" && <span>Acceso previsto para cuentas verificadas.</span>}
    </div>
  );
}

export function ProfileCard({ person, rate, eager = false }: { person: Profile; rate?: Rate; eager?: boolean }) {
  const portrait = person.photos[0];
  const modes = new Set(person.services.map((service) => service.mode));
  const modeLabel = modes.size > 1 ? "Presencial y virtual" : modes.has("virtual") ? "Virtual" : "Presencial";
  const { price, minutes } = rate ?? startingRate(person.services.flatMap((service) => service.options));
  const href = "/perfil/" + person.slug;
  return (
    <article className="profile-card">
      <div className="profile-card-image">
        {portrait ? <Image src={portrait.src} alt="" fill loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 530px) 93vw, (max-width: 1050px) 46vw, 300px" /> : <PrivacyVisual privacy={person.privacy} />}
        <Favorite slug={person.slug} name={person.name} />
      </div>
      <div className="card-heading">
        <h3><Link href={href}>{person.name}, {person.age}</Link></h3>
        {person.rating ? <span className="rating"><Star size={14} fill="currentColor" aria-hidden="true" />
          <span className="sr-only">Valoración ilustrativa</span>{person.rating.toFixed(1)}</span> : <span className="new-profile">Sin reseñas</span>}
      </div>
      <p className="card-location">{cityName(person.city)} · {modeLabel}</p>
      <p className="card-interests">{person.interests.join(" · ")}</p>
      <p className="card-availability"><CalendarDays size={15} aria-hidden="true" /><span className="sr-only">Días disponibles </span>{person.schedule.days.map((day) => weekdays[day]).join(", ")}</p>
      <p className="card-rate">Desde <strong>{mxn(price)} MXN · {minutes} min</strong></p>
      <div className="card-bottom">
        <span className="demo-label">Perfil demo</span>
        <Link className="line-link" href={href} aria-label={"Ver perfil de " + person.name}>Ver perfil</Link>
      </div>
    </article>
  );
}
