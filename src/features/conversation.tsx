"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, CalendarDays, Flag, LockKeyhole, MessageCircle, Search, Send, ShieldOff } from "lucide-react";
import { AccountLinks } from "@/components/account-links";
import { Avatar } from "@/components/avatar";
import { Dialog } from "@/components/dialog";
import { emptyConversation, getDemoState, updateConversation, useDemoState } from "@/demo/local-state";
import { business, cityName } from "@/domain/config";
import type { PhotoStatus, Profile } from "@/domain/types";

const statusLabels: Record<PhotoStatus, string> = {
  enviada: "Solicitud guardada", pendiente: "Pendiente de revisión", aceptada: "Solicitud aceptada",
  rechazada: "Solicitud rechazada", revocada: "Acceso revocado",
};
const transitions: Record<PhotoStatus, { next: PhotoStatus; label: string }[]> = {
  enviada: [{ next: "pendiente", label: "Marcar pendiente" }],
  pendiente: [{ next: "aceptada", label: "Aceptar acceso" }, { next: "rechazada", label: "Rechazar acceso" }],
  aceptada: [{ next: "revocada", label: "Revocar acceso" }],
  rechazada: [], revocada: [],
};

const stamp = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: business.timeZone });
const dateText = (value: string) => Number.isFinite(Date.parse(value)) ? stamp.format(new Date(value)) : "";
const threadPath = (slug: string) => "/mensajes?perfil=" + slug;

function Thread({ person, modal = false, close }: { person: Profile; modal?: boolean; close?: () => void }) {
  const { slug, name } = person;
  const { photo, reported, blocked, messages } = useDemoState().conversations[slug] ?? emptyConversation;
  const log = useRef<HTMLOListElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  const allowed = !photo || photo === "rechazada" || photo === "revocada";
  useEffect(() => {
    if (!modal) heading.current?.focus({ preventScroll: true });
    if (!getDemoState().conversations[slug]) updateConversation(slug, (current) => current);
  }, [slug, modal]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages.length]);

  function changePhoto(next: PhotoStatus) {
    updateConversation(slug, (current) => current.blocked ? current : { ...current, photo: next });
  }

  return <div className="thread">
    <div className="thread-head" role="group" aria-label={"Conversación con " + name} tabIndex={-1} ref={heading}>
      {!modal && <Link href="/mensajes" className="thread-back icon-button" aria-label="Volver a mensajes"><ArrowLeft size={18} /></Link>}
      <Avatar person={person} />
      <div><strong>{name}, {person.age}</strong><small>{cityName(person.city)} · Perfil ilustrativo</small></div>
      {modal ? <Link className="line-link" href={threadPath(slug)}>Ver en Mensajes</Link> :
        <Link className="line-link" href={"/perfil/" + slug}>Ver perfil</Link>}
    </div>
    <p className="early-copy">Los mensajes se quedan en este navegador y no se envían. Evita compartir datos personales.</p>
    <ol ref={log} className="messages" aria-label={"Mensajes con " + name} aria-live="polite" tabIndex={0}>
      <li><small>Ejemplo · {name}</small><p>¡Hola! ¿Qué plan tienes en mente?</p></li>
      {messages.map((message) => <li key={message.id} className="own-message">
        <p>{message.text}</p><small>Tú · {message.sentAt ? <time dateTime={message.sentAt}>{dateText(message.sentAt)}</time> : "Guardado aquí"}</small>
      </li>)}
    </ol>
    {blocked ? <p className="notice" role="status">Bloqueaste este perfil en tu navegador.</p> :
      <form className="message-form" onSubmit={(event) => {
        event.preventDefault();
        if (!text.trim()) return;
        const message = { id: crypto.randomUUID(), text: text.trim(), sentAt: new Date().toISOString() };
        updateConversation(slug, (current) => current.blocked ? current : { ...current, messages: [...current.messages, message] });
        setText("");
        event.currentTarget.querySelector("textarea")?.focus();
      }}>
        <label className="sr-only" htmlFor="chat-message">Mensaje</label>
        <textarea id="chat-message" rows={1} value={text} onChange={(event) => setText(event.target.value)}
          maxLength={500} placeholder="Escribe un mensaje" required />
        <button className="button compact" type="submit" disabled={!text.trim()} aria-label="Guardar mensaje"><Send size={18} aria-hidden="true" /></button>
      </form>}
    {person.privacy === "privada" && <section className="chat-privacy" aria-label="Fotos privadas">
      <h3><LockKeyhole size={16} aria-hidden="true" /> Fotos privadas</h3>
      <p role="status">{photo ? statusLabels[photo] : "Sin solicitud"}</p>
      <p className="early-copy">Ejemplo de autorización. Ninguna respuesta desbloquea fotos reales.</p>
      {!blocked && allowed && <button className="button compact outline" type="button" onClick={() => changePhoto("enviada")}>Solicitar acceso</button>}
      {!blocked && photo && transitions[photo].length > 0 && <details>
        <summary>Ver respuestas de ejemplo</summary>
        <div className="micro-actions">{transitions[photo].map(({ label, next }) =>
          <button key={next} className="button compact outline" type="button" onClick={() => changePhoto(next)}>{label}</button>)}</div>
      </details>}
    </section>}
    <div className="micro-actions">
      {!blocked && <Link className="text-button" href={"/perfil/" + slug + "#reservar"} onClick={close}>
        <CalendarDays size={16} aria-hidden="true" />Ir a la reservación</Link>}
      <button type="button" className="text-button" onClick={() => updateConversation(slug, (current) => ({ ...current, blocked: !current.blocked }))}>
        <ShieldOff size={16} aria-hidden="true" />{blocked ? "Desbloquear" : "Bloquear"}
      </button>
      <button type="button" className="text-button" disabled={reported} onClick={() => updateConversation(slug, (current) => ({ ...current, reported: true }))}>
        <Flag size={16} aria-hidden="true" />{reported ? "Reporte guardado" : "Reportar"}
      </button>
    </div>
    {reported && <p className="early-copy" role="status">Reporte guardado aquí. Aún no se envía a moderación.</p>}
    {modal && <AccountLinks origin={"/perfil/" + slug + "?panel=conversacion"} />}
  </div>;
}

export function ProfileContact({ person }: { person: Profile }) {
  const { slug, name } = person;
  const params = useSearchParams();
  const [chat, setChat] = useState(params.get("panel") === "conversacion");
  const { photo, blocked } = useDemoState().conversations[slug] ?? emptyConversation;
  function closeChat() {
    setChat(false);
    if (params.get("panel") === "conversacion") {
      const url = new URL(window.location.href);
      url.searchParams.delete("panel");
      window.history.replaceState(null, "", url.pathname + url.search);
    }
  }
  return <>
    <div className="profile-contact">
      <button className="button outline" type="button" onClick={() => setChat(true)}><MessageCircle size={17} aria-hidden="true" />Abrir conversación</button>
      {person.privacy === "privada" && <>
        {(!photo || photo === "rechazada" || photo === "revocada") && <button className="button outline" type="button" disabled={blocked}
          onClick={() => {
            updateConversation(slug, (current) => current.blocked ? current : { ...current, photo: "enviada" });
            setChat(true);
          }}><LockKeyhole size={17} aria-hidden="true" />Solicitar acceso a fotos</button>}
        <p className="muted" role="status">{photo ? statusLabels[photo] : "Solo se guardará un ejemplo de solicitud."}</p>
      </>}
    </div>
    {chat && <Dialog title={"Conversación con " + name} close={closeChat}>
      <Thread person={person} modal close={closeChat} />
    </Dialog>}
  </>;
}

const normalize = (query: string) => query.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function Inbox({ people }: { people: Profile[] }) {
  const slug = useSearchParams().get("perfil");
  const { conversations } = useDemoState();
  const active = people.find((person) => person.slug === slug);
  const [query, setQuery] = useState("");
  const search = normalize(query.trim());
  const results = people.filter((person) => {
    const thread = conversations[person.slug];
    if (!search) return thread || person.slug === slug;
    return normalize(person.name).includes(search) || thread?.messages.some((message) => normalize(message.text).includes(search));
  }).sort((a, b) => (conversations[b.slug]?.updatedAt ?? "").localeCompare(conversations[a.slug]?.updatedAt ?? ""));

  return <div className={"inbox" + (active ? " has-thread" : "")}>
    <nav className="directory" aria-label="Conversaciones">
      <label className="directory-search"><Search size={18} aria-hidden="true" />
        <input type="search" aria-label="Buscar conversación" placeholder="Nombre o mensaje" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      {results.map((person) => {
        const entry = conversations[person.slug];
        const latest = entry?.messages.at(-1);
        return <Link key={person.slug} href={threadPath(person.slug)} aria-current={active === person ? "page" : undefined}>
          <Avatar person={person} />
          <div><strong>{person.name}</strong>
            <small>{entry?.blocked ? "Perfil bloqueado" : latest?.text ?? (entry?.photo ? statusLabels[entry.photo] : "Abrir conversación")}</small>
            {entry?.updatedAt && <time dateTime={entry.updatedAt}>{dateText(entry.updatedAt)}</time>}
          </div>
        </Link>;
      })}
      {!results.length && <p role="status">{search ? "Sin coincidencias. Prueba con otro nombre." : "Aún no hay conversaciones. Busca un perfil por nombre para comenzar."}</p>}
    </nav>
    {active ? <Thread key={active.slug} person={active} /> :
      <div className="empty">
        <MessageCircle size={32} aria-hidden="true" />
        <h2>{slug ? "Este perfil no está disponible" : "¿Con quién quieres platicar?"}</h2>
        <p>Las conversaciones se guardan en este navegador y no se envían a otras personas.</p>
        <Link href="/explorar" className="button outline">Explorar perfiles</Link>
      </div>}
  </div>;
}
