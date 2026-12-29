import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, MapPin, Star } from "lucide-react";
import { Favorite } from "@/components/favorite";
import { profiles } from "@/demo/profiles";
import { mxn } from "@/domain/booking";
import { categories, cityName } from "@/domain/config";
import { BookingPanel } from "@/features/booking-panel";
import { ProfileContact } from "@/features/conversation";
import { Gallery } from "@/features/gallery";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";
export const dynamicParams = false;

export function generateStaticParams() {
  return profiles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const person = profiles.find((item) => item.slug === slug);
  return { title: person ? person.name + " · Perfil de demostración" : "Perfil no encontrado" };
}

export default async function ProfilePage({ params }: Props) {
  const { slug } = await params;
  const person = profiles.find((item) => item.slug === slug);
  if (!person) notFound();

  const modes = new Set(person.services.map((service) => service.mode));
  const modeLabel = modes.size > 1 ? "Presencial y virtual" : modes.has("virtual") ? "Virtual" : "Presencial";

  return (
    <div className="wrap inner-page profile-page">
      <Link href="/explorar" className="line-link back-link"><ArrowLeft size={17} aria-hidden="true" /> Volver a explorar</Link>
      <header className="profile-masthead">
        <div>
          <p className="demo-label">Perfil de demostración</p>
          <h1>{person.name}, {person.age}</h1>
          <p className="location"><MapPin size={17} aria-hidden="true" /> {cityName(person.city)} <span aria-hidden="true">·</span> {modeLabel}</p>
        </div>
        <Favorite slug={slug} name={person.name} />
      </header>
      <div className="profile-layout">
        <div className="profile-intro">
          <Gallery person={person} />
          <div className="profile-bio">
            <h2>Sobre {person.name}</h2>
            <p>{person.intro}</p>
            <ul className="tags" aria-label="Intereses">{person.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
            <p><strong>Idiomas</strong> · {person.languages.join(", ")}</p>
            <ProfileContact slug={slug} name={person.name} isPrivate={person.privacy === "privada"} />
          </div>
        </div>
        <aside className="profile-booking" aria-label="Reservaciones">
          <BookingPanel person={person} referenceTime={new Date().toISOString()} />
        </aside>
        <div className="profile-more">
          <section className="profile-section">
            <h2>Planes con {person.name}</h2>
            <ul className="service-list">
              {person.services.map((service) => {
                const category = categories.find((item) => item.id === service.category);
                const Icon = category?.icon ?? Clock3;
                return <li key={service.id}>
                  <Icon size={20} aria-hidden="true" />
                  <div><h3>{service.name}</h3><p>{category?.label} · {service.mode === "virtual" ? "Virtual" : "Presencial"}</p></div>
                  <ul>{service.options.map((option) => <li key={option.minutes}>{option.minutes} min · <strong>{mxn(option.price)} MXN</strong></li>)}</ul>
                </li>;
              })}
            </ul>
          </section>

          <section className="profile-section">
            <h2>Límites y privacidad</h2>
            <ul>{person.boundaries.map((item) => <li key={item}>{item}</li>)}</ul>
            <p>{person.privacy === "publica" ? "La galería contiene imágenes sintéticas de acceso público." :
              person.privacy === "protegida" ? "Las fotos protegidas estarán reservadas para cuentas verificadas en una próxima fase." :
              "Puedes simular la solicitud de acceso desde la conversación. Las fotos privadas requerirán autorización expresa."}</p>
          </section>

          <section className="profile-section">
            <h2>Valoraciones de ejemplo</h2>
            {person.review ? <><p className="rating"><Star size={17} fill="currentColor" aria-hidden="true" /> {person.rating?.toFixed(1)} de 5</p><blockquote>{person.review}</blockquote></> :
              <p>Este perfil aún no muestra valoraciones de ejemplo.</p>}
          </section>
        </div>
      </div>
    </div>
  );
}
