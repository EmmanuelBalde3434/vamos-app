"use client";

import { useState } from "react";
import { Flag, LockKeyhole, MessageCircle, Send, ShieldOff } from "lucide-react";
import { AccountLinks } from "@/components/account-links";
import { useSearchParams } from "next/navigation";
import { Dialog } from "@/components/dialog";
import { emptyConversation, updateConversation, useDemoState } from "@/demo/local-state";
import type { PhotoStatus } from "@/domain/types";

const statusLabels: Record<PhotoStatus, string> = {
  enviada: "Solicitud enviada",
  pendiente: "Pendiente de revisión",
  aceptada: "Solicitud aceptada",
  rechazada: "Solicitud rechazada",
  revocada: "Acceso revocado",
};

const transitions: Record<PhotoStatus, { next: PhotoStatus; label: string }[]> = {
  enviada: [{ next: "pendiente", label: "Marcar pendiente" }],
  pendiente: [{ next: "aceptada", label: "Simular aceptación" }, { next: "rechazada", label: "Simular rechazo" }],
  aceptada: [{ next: "revocada", label: "Simular revocación" }],
  rechazada: [],
  revocada: [],
};

export function ProfileContact({ slug, name, isPrivate }: { slug: string; name: string; isPrivate: boolean }) {
  const params = useSearchParams();
  const [chat, setChat] = useState(params.get("panel") === "conversacion");
  function closeChat() {
    setChat(false);
    if (params.get("panel") === "conversacion") {
      const url = new URL(window.location.href);
      url.searchParams.delete("panel");
      window.history.replaceState(null, "", url.pathname + url.search);
    }
  }
  const conversation = useDemoState().conversations[slug] ?? emptyConversation;
  const { photo, blocked, reported } = conversation;
  const changePhoto = (next: PhotoStatus) => updateConversation(slug, (current) => ({ ...current, photo: next }));
  const canRequest = !photo || photo === "rechazada" || photo === "revocada";

  function requestPhotos() {
    updateConversation(slug, (current) => current.blocked ? current : { ...current, photo: "enviada" });
    setChat(true);
  }

  return (
    <>
      <div className="profile-contact">
        <button className="button outline" type="button" onClick={() => setChat(true)}><MessageCircle size={17} /> Conversación demo</button>
        {isPrivate && canRequest && <button className="button outline" type="button" onClick={requestPhotos} disabled={blocked}><LockKeyhole size={17} /> Solicitar acceso a fotos</button>}
        {isPrivate && <p className="muted" role="status">{photo ? statusLabels[photo] : "Sin solicitud de acceso"}</p>}
      </div>
      {chat && <Dialog title={"Conversación con " + name} close={closeChat}>
        <p className="muted">Demostración local. Usa mensajes ficticios y evita escribir datos personales.</p>
        <AccountLinks origin={"/perfil/" + slug + "?panel=conversacion"} />
        <ol className="messages" aria-label="Mensajes de demostración" aria-live="polite">
          <li><strong>{name} · mensaje ilustrativo</strong><p>¡Hola! Cuéntame qué plan tienes en mente y podemos revisar los detalles.</p></li>
          {conversation.messages.map((message) => <li key={message.id} className="own-message"><strong>Tú · borrador local</strong><p>{message.text}</p></li>)}
        </ol>
        {blocked ? <p className="notice" role="status">Perfil bloqueado en esta demostración.</p> : <form className="message-form" onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const message = String(new FormData(form).get("mensaje") ?? "").trim();
          if (!message) return;
          updateConversation(slug, (current) => current.blocked ? current : ({
            ...current, messages: [...current.messages, { id: crypto.randomUUID(), text: message }],
          }));
          form.reset();
        }}>
          <label className="sr-only" htmlFor="chat-message">Mensaje de prueba</label>
          <textarea name="mensaje" id="chat-message" required maxLength={500} rows={2} placeholder="Escribe un mensaje de prueba" />
          <button type="submit" className="button compact"><Send size={16} /> Guardar mensaje</button>
        </form>}
        {isPrivate && <section className="chat-privacy" aria-labelledby="chat-privacy-title">
          <h3 id="chat-privacy-title">Acceso a fotos privadas</h3>
          <p role="status">{photo ? statusLabels[photo] : "Sin solicitud"}</p>
          {photo === "aceptada" && <p className="muted">La aceptación se simuló. Este perfil usa una imagen de sustitución.</p>}
          {!blocked && canRequest && <button type="button" className="button outline compact" onClick={requestPhotos}>Solicitar acceso</button>}
          {photo && !blocked && transitions[photo].length > 0 && <details>
            <summary>Simular respuesta del perfil</summary>
            <div className="micro-actions">{transitions[photo].map(({ label, next }) => <button key={next} type="button" className="button outline compact" onClick={() => changePhoto(next)}>{label}</button>)}</div>
          </details>}
        </section>}
        <div className="micro-actions">
          {!blocked && <button type="button" className="text-button" onClick={() => {
            closeChat();
            requestAnimationFrame(() => document.getElementById("reservar")?.focus());
          }}>Ir a la reservación</button>}
          <button type="button" className="text-button" onClick={() => updateConversation(slug, (current) => ({ ...current, blocked: !current.blocked }))}>
            <ShieldOff size={16} />{blocked ? "Desbloquear" : "Bloquear"}
          </button>
          <button type="button" className="text-button" disabled={reported} onClick={() => updateConversation(slug, (current) => ({ ...current, reported: true }))}>
            <Flag size={16} />{reported ? "Reporte guardado" : "Reportar"}
          </button>
        </div>
        {reported && <p className="muted" role="status">Reporte de demostración guardado en este navegador.</p>}
      </Dialog>}
    </>
  );
}
