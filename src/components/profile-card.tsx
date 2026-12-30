import Image from "next/image";
import Link from "next/link";
import { CameraOff, LockKeyhole, Star } from "lucide-react";
import { mxn } from "@/domain/booking";
import { cityName } from "@/domain/config";
import { startingRate, type Rate } from "@/domain/explore";
import type { Profile } from "@/domain/types";
import { Favorite } from "./favorite";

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

export function ProfileCard({ person, rate, origin, eager = false }: { person: Profile; rate?: Rate; origin?: string; eager?: boolean }) {
  const portrait = person.photos[0];
  const { price, minutes, service } = rate ?? startingRate(person.services.flatMap((item) =>
    item.options.map((option) => ({ ...option, service: item }))));
  const params = new URLSearchParams({ servicio: service.id, duracion: String(minutes) });
  if (origin) params.set("desde", origin);
  const href = "/perfil/" + person.slug + "?" + params;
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
      <p className="card-location">{cityName(person.city)} · {service.mode === "virtual" ? "En línea" : "Presencial"}</p>
      <p className="card-plan">{service.name}</p>
      <p className="card-rate">Desde <strong>{mxn(price)} MXN · {minutes} min</strong></p>
      <span className="illustrative">Perfil ilustrativo</span>
    </article>
  );
}
