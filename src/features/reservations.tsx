"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/avatar";
import { useJourney } from "@/demo/account";
import { cancelBooking, useDemoState } from "@/demo/local-state";
import { profiles } from "@/demo/profiles";
import { dateLabel, mxn } from "@/domain/booking";

export function Reservations() {
  const { bookings } = useDemoState();
  const host = useJourney() === "acompanante";
  const tab = useSearchParams().get("vista");
  const incoming = host && tab === "recibidas";
  const archived = tab === "canceladas";
  const visible = incoming ? [] : bookings.filter((entry) => entry.status === (archived ? "cancelada" : "solicitada"));
  const [notice, setNotice] = useState("");

  return <section className="wrap inner-page reservations">
    <h1>Mis reservaciones</h1>
    <p className="muted">Solo se guardan solicitudes de ejemplo en este navegador. No hay pagos ni encuentros confirmados.</p>
    <nav className="category-tabs" aria-label="Ver solicitudes" onClick={() => setNotice("")}>
      <Link href="/reservaciones" aria-current={!archived && !incoming ? "page" : undefined}>Guardadas</Link>
      <Link href="/reservaciones?vista=canceladas" aria-current={archived ? "page" : undefined}>Canceladas</Link>
      {host && <Link href="/reservaciones?vista=recibidas" aria-current={incoming ? "page" : undefined}>Recibidas</Link>}
    </nav>
    {notice && <p className="notice" role="status">{notice}</p>}
    {!visible.length && <div className="empty">
      <CalendarDays size={32} aria-hidden="true" />
      <h2>{incoming ? "Aún no recibes solicitudes" : archived ? "No hay cancelaciones" : "Todavía no has guardado un plan"}</h2>
      {incoming && <p>Para recibir solicitudes reales, primero tendrás que verificar tu identidad y publicar tu perfil.</p>}
      <Link className="button outline" href={incoming ? "/mi-cuenta?seccion=horarios" : "/explorar"}>{incoming ? "Revisar disponibilidad" : "Explorar planes"}</Link>
    </div>}
    {visible.map((entry) => {
      const person = profiles.find(({ slug }) => slug === entry.slug);
      if (!person) return null;
      return <article key={entry.id}>
        <Avatar person={person} />
        <div>
          <h2>{entry.service}</h2>
          <Link className="line-link" href={"/perfil/" + person.slug}>{person.name} · Perfil ilustrativo</Link>
          <p>{dateLabel(entry.date)} · {entry.time} h (Centro de México)</p>
          <p>{entry.minutes} min · <strong>{mxn(entry.amounts.total)} MXN</strong></p>
        </div>
        <div className="booking-actions">
          <Link className="button outline compact" href={"/mensajes?perfil=" + entry.slug}>Abrir conversación</Link>
          {!archived && <button className="text-button" type="button" onClick={() => {
            cancelBooking(entry.id);
            setNotice("Solicitud cancelada. Puedes consultarla en Canceladas.");
          }}>Cancelar solicitud</button>}
        </div>
      </article>;
    })}
  </section>;
}
