"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CalendarDays, Clock, Compass, Heart, LockKeyhole, LogOut, MessagesSquare, Settings2, ShieldCheck, UserRound } from "lucide-react";
import { AccountLinks } from "@/components/account-links";
import { accounts, exampleProfile, saveProfile, setJourney, useJourney, useProfile } from "@/demo/account";
import { useDemoState } from "@/demo/local-state";
import { profiles } from "@/demo/profiles";
import { cityName } from "@/domain/config";
import { stageIssue, type Draft, type Journey, type Stage } from "@/domain/onboarding";
import { Photos, Rates, Weekly } from "./account/hosting";
import { Problem } from "./account/fields";
import { City, Plans, ProfileFields } from "./account/profile";

const links = [
  { id: "perfil", title: "Mi perfil", icon: UserRound },
  { id: "planes", title: "Experiencias y tarifas", icon: Compass },
  { id: "horarios", title: "Disponibilidad", icon: Clock, host: true },
  { id: "configuracion", title: "Configuración", icon: Settings2 },
  { id: "privacidad", title: "Privacidad", icon: LockKeyhole },
  { id: "seguridad", title: "Seguridad", icon: ShieldCheck },
];

function Editor({ section, initial, role }: { section: string; initial: Draft; role: Journey }) {
  const [data, setData] = useState(initial);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const host = role === "acompanante";
  const props = { data, patch: (change: Partial<Draft>) => {
    setData((prev) => ({ ...prev, ...change }));
    setSaved(false);
    setError("");
  } };

  function save() {
    const stages: Stage[] = host ? ["Perfil público", "Experiencias", "Tarifas", "Disponibilidad"] : ["Perfil básico"];
    for (const stage of stages) {
      const issue = stageIssue(stage, data);
      if (issue) return setError(issue);
    }
    saveProfile(data);
    setSaved(true);
  }

  return <form className="account-form" autoComplete="off" noValidate onSubmit={(event) => { event.preventDefault(); save(); }}>
    {section === "perfil" && <>
      <ProfileFields host={host} {...props} />
      {!host && <City {...props} />}
    </>}
    {section === "planes" && <>
      <Plans host={host} {...props} />
      {host && data.plans.length > 0 && <Rates {...props} />}
    </>}
    {section === "horarios" && <Weekly {...props} />}
    {section === "privacidad" && <Photos {...props} />}
    <p className="early-copy">Los cambios se conservan hasta recargar o cerrar sesión. Este perfil no se publica.</p>
    <Problem text={error} />
    {saved && <p className="notice" role="status">Cambios guardados para esta visita.</p>}
    <button type="submit" className="button">Guardar cambios</button>
  </form>;
}

function Activity() {
  const { favorites, conversations, bookings } = useDemoState();
  return <nav className="activity-links" aria-label="Mi actividad">
    <Link href="/explorar?favoritos=1"><Heart size={18} />Favoritos <strong>{favorites.length}</strong></Link>
    <Link href="/mensajes"><MessagesSquare size={18} />Mensajes <strong>{Object.keys(conversations).length}</strong></Link>
    <Link href="/reservaciones"><CalendarDays size={18} />Mis reservaciones <strong>{bookings.filter((item) => item.status === "solicitada").length}</strong></Link>
  </nav>;
}

export function PersonalArea() {
  const role = useJourney();
  const draft = useProfile();
  const selected = useSearchParams().get("seccion");
  const { conversations } = useDemoState();
  const blocked = profiles.filter(({ slug }) => conversations[slug]?.blocked);
  const host = role === "acompanante";
  const menu = links.filter((item) => !item.host || host).map((item) =>
    item.id === "planes" && !host ? { ...item, title: "Mis intereses" } : item);
  const section = menu.find((item) => item.id === selected) ?? menu[0];

  const navigation = useRef<HTMLElement>(null);
  useEffect(() => {
    const bar = navigation.current;
    const link = bar?.querySelector<HTMLElement>("[aria-current]");
    if (bar && link && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = link.offsetLeft - bar.offsetLeft;
  }, [role, section.id]);

  if (!role) return <section className="wrap inner-page account-guest">
    <h1>Mi cuenta</h1>
    <p>Inicia sesión con un perfil de ejemplo para conocer las opciones de tu cuenta.</p>
    <AccountLinks />
    <h2>En este navegador</h2>
    <Activity />
  </section>;

  const data = draft ?? exampleProfile(role);
  return <div className="wrap inner-page personal-area">
    <h1>Mi cuenta</h1>
    <div className="account-columns">
      <aside>
        <div className="account-person">
          <span aria-hidden="true">{data.name.charAt(0).toUpperCase()}</span>
          <div><strong>{data.name}</strong><small>{accounts[role].label} · {data.city ? cityName(data.city) : "Sin ciudad"}</small></div>
        </div>
        <nav ref={navigation} className="account-sections" aria-label="Ajustes personales">
          {menu.map(({ id, title, icon: Icon }) => <Link key={id} href={"/mi-cuenta?seccion=" + id}
            aria-current={id === section.id ? "page" : undefined}><Icon size={18} />{title}</Link>)}
        </nav>
        <button type="button" className="text-button account-logout" onClick={() => setJourney(null)}><LogOut size={17} />Cerrar sesión</button>
      </aside>
      <section className="account-panel personal-content">
        <h2>{section.title}</h2>
        {section.id === "configuracion" ? <div className="account-stack">
          <p>Estás usando una cuenta de ejemplo de {accounts[role].label.toLowerCase()}. Cambiar de modalidad reinicia el perfil de esta visita.</p>
          <button type="button" className="button outline" onClick={() => setJourney(host ? "cliente" : "acompanante")}>
            {host ? "Quiero encontrar compañía" : "Quiero ofrecer compañía"}</button>
          <Link className="line-link" href="/recuperar-contrasena?continuar=/mi-cuenta">Recuperar contraseña</Link>
          <p>Al cerrar sesión, los favoritos, mensajes y solicitudes se quedan en este navegador.</p>
        </div> : section.id === "seguridad" ? <div className="account-stack">
          <p>Declaraste ser mayor de edad. Tu identidad aún no está verificada. No necesitamos documentos ni acceso a tu cámara.</p>
          <Link className="line-link" href="/legal/normas-de-comunidad">Normas de comunidad</Link>
          <h3>Perfiles bloqueados</h3>
          {!blocked.length && <p>No has bloqueado a nadie.</p>}
          {blocked.map((person) => <Link key={person.slug} href={"/mensajes?perfil=" + person.slug} className="line-link">Revisar bloqueo de {person.name}</Link>)}
        </div> : <Editor key={role + section.id} section={section.id} initial={data} role={role} />}
        {section.id === "privacidad" && <Link className="line-link" href="/legal/privacidad">Aviso de privacidad</Link>}
      </section>
      <div className="account-activity">
        <h2>Mi actividad</h2>
        <Activity />
        {host && <Link href="/reservaciones?vista=recibidas" className="line-link">Solicitudes recibidas</Link>}
      </div>
    </div>
  </div>;
}
