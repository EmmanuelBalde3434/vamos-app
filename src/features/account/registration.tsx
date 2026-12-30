"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Bookmark, ChevronDown, Compass, RotateCcw } from "lucide-react";
import { useState, type FormEvent } from "react";
import { accounts, exampleText, isJourney, setJourney } from "@/demo/account";
import { discardDraft, saveDraft, useHostDraft } from "@/demo/host-draft";
import { accountHref, TERMS_VERSION } from "@/domain/access";
import { categories } from "@/domain/config";
import { exploreHref } from "@/domain/explore";
import { blockIssue, journeys, newDraft, type Draft, type Journey, type Stage } from "@/domain/onboarding";
import { Email, emailIssue, Password, passwordIssue, Problem, secrets, StageHeading, Submit, useDemoTask, useDestination } from "./fields";
import { City, Identity, Plans, ProfileFields } from "./profile";
import { Photos, Rates, Review, Weekly } from "./hosting";

const options = [
  { role: "cliente", photo: "portada", title: "Encontrar compañía",
    copy: "Elige con quién ir por un café, descubrir la ciudad o compartir un evento.", action: "Buscar compañía" },
  { role: "acompanante", photo: "acompanantes", title: "Ofrecer compañía",
    copy: "Propón actividades que disfrutas y decide cuánto cobrar y cuándo estar disponible.", action: "Preparar mi perfil" },
] as const;

const titles = {
  Cuenta: "Crea tu cuenta", Bienvenida: "¡Te damos la bienvenida!",
  Identidad: "Identidad y perfil público", Experiencias: "Servicios y tarifas",
  Disponibilidad: "Disponibilidad, fotos y privacidad", Revisión: "Revisión y publicación",
};

function navigate(role: Journey | null, step = 0) {
  const url = new URL(window.location.href);
  if (role) url.searchParams.set("tipo", role);
  else url.searchParams.delete("tipo");
  if (step > 0) url.searchParams.set("paso", String(step + 1));
  else url.searchParams.delete("paso");
  window.history.pushState(null, "", url.pathname + url.search);
}

type Saved = ReturnType<typeof useHostDraft>;

function Resume({ saved, resume }: { saved: NonNullable<Saved>; resume: () => void }) {
  const [failed, setFailed] = useState(false);
  return <div className="resume-draft">
    <button type="button" className="text-button" onClick={resume}>
      <RotateCcw size={16} aria-hidden="true" />Retomar perfil de acompañante · Paso {saved.index + 1} de {journeys.acompanante.length}
    </button>
    <button type="button" className="text-button" onClick={() => {
      if (window.confirm("¿Descartar el borrador de acompañante guardado en este navegador?")) setFailed(!discardDraft());
    }}>Descartar</button>
    {failed && <Problem text="No pudimos borrar el borrador en este navegador." />}
  </div>;
}

function LoginLink({ destination }: { destination: string }) {
  return <p className="account-switch">¿Ya tienes cuenta? <Link href={accountHref("iniciar-sesion", destination)}>Iniciar sesión</Link></p>;
}

export function Registration() {
  const destination = useDestination();
  const params = useSearchParams();
  const role = params.get("tipo");
  const saved = useHostDraft();
  if (isJourney(role)) return <Wizard key={role} role={role} destination={destination}
    saved={role === "acompanante" ? saved : null} requested={Number(params.get("paso")) - 1} />;

  return <section className="choose-role">
    <Link className="account-back" href={destination}><ArrowLeft size={16} aria-hidden="true" />Volver</Link>
    <StageHeading>¿Qué te gustaría hacer?</StageHeading>
    <p className="account-lead">Elige cómo empezar. Podrás probar ambas modalidades.</p>
    {saved && <Resume saved={saved} resume={() => navigate("acompanante", saved.index)} />}
    <div className="journey-options">
      {options.map(({ role, photo, title, copy, action }) => <button type="button" key={role} onClick={() => navigate(role)}>
        <span className="role-photo">
          <Image src={`/media/fase-1-2/${photo}.webp`} fill sizes="(max-width: 640px) 32vw, (max-width: 940px) 45vw, 420px" alt="" />
        </span>
        <span className="role-copy">
          <strong>{title}</strong><span>{copy}</span>
          <b>{action}<ArrowRight size={17} aria-hidden="true" /></b>
        </span>
      </button>)}
    </div>
    <LoginLink destination={destination} />
  </section>;
}

function start(role: Journey) {
  const { email, name } = accounts[role];
  return { ...newDraft(), email, name };
}

function Wizard({ role, destination, requested, saved }: {
  role: Journey; destination: string; requested: number; saved: Saved;
}) {
  const router = useRouter();
  const { busy, run } = useDemoTask();
  const host = role === "acompanante";
  const steps = journeys[role];
  const initial = saved && requested === saved.index ? saved : null;
  const [data, setData] = useState(() => initial?.data ?? start(role));
  const [progress, setProgress] = useState(initial?.index ?? 0);
  const [resumed, setResumed] = useState(initial);
  const [firstPlan, setFirstPlan] = useState("");
  const [notice, setNotice] = useState({ index: 0, text: "" });
  const firstIssue = steps.findIndex((group, i) => i < progress &&
    (i === 0 ? emailIssue(data.email) : blockIssue(group, data)));
  const unlocked = firstIssue === -1 ? progress : firstIssue;
  const index = Number.isInteger(requested) && requested > 0 ? Math.min(requested, unlocked) : 0;
  const step = steps[index][0];
  const last = steps.length - 1;
  const editing = host && progress === last && index < last;
  const category = data.plans.length === 1 ? data.plans[0] : data.plans.includes(firstPlan) ? firstPlan : "";
  const exit = destination !== "/" ? destination : host ? "/explorar" : exploreHref({ ciudad: data.city, categoria: category });

  function patch(part: Partial<Draft>) {
    setData((current) => ({ ...current, ...part }));
    if (notice.text) setNotice({ index, text: "" });
  }

  function go(to: number) {
    setNotice({ index: to, text: "" });
    navigate(to < 0 ? null : role, to);
  }

  function save() {
    if (saved && saved !== resumed && !window.confirm("¿Reemplazar el borrador de acompañante guardado en este navegador?")) return;
    if (!saveDraft(index, data)) {
      setNotice({ index, text: "Tu navegador no permitió guardar el avance. Puedes continuar sin salir." });
      return;
    }
    go(-1);
  }

  function next() {
    if (index === last) {
      if (resumed && saved === resumed && !discardDraft()) {
        setNotice({ index, text: "No pudimos borrar el borrador. Revisa los permisos de almacenamiento del navegador." });
        return;
      }
      setJourney(role, data);
      router.replace(exit);
      return;
    }
    const to = editing && unlocked === last ? last : index + 1;
    setProgress(Math.max(progress, to));
    go(to);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const issue = step === "Cuenta"
      ? emailIssue(data.email) || (!progress ? passwordIssue(event.currentTarget) : "")
      : blockIssue(steps[index], data);
    if (issue) return setNotice({ index, text: issue });
    if (step === "Cuenta" || index === last) run(next);
    else next();
  }

  function edit(item: Stage) {
    go(steps.findIndex((group: readonly Stage[]) => group.includes(item)));
  }

  const props = { data, patch };
  const button = index === last ? (destination !== "/" ? "Finalizar y volver" : host ? "Terminar y explorar" : "Ir al explorador") :
    editing && unlocked === last ? "Volver al resumen" : step === "Cuenta" && !progress ? "Crear cuenta de prueba" : "Continuar";

  return <section className="wizard" data-stage={step}>
    <div className="journey-toolbar">
      <button type="button" className="account-back" disabled={busy} onClick={() => go(index - 1)}>
        <ArrowLeft size={16} aria-hidden="true" />{index === 0 ? "Cambiar modalidad" : "Atrás"}
      </button>
      {host && index > 0 && <button type="button" className="text-button" disabled={busy} onClick={save}>
        <Bookmark size={16} aria-hidden="true" />Guardar y salir
      </button>}
    </div>
    <div className="journey-progress">
      <span>{host ? "Ofrecer compañía" : "Encontrar compañía"}</span>
      <span>Paso {index + 1} de {steps.length}</span>
      <div aria-hidden="true">{steps.map(([id], i) => <span key={id} data-active={i <= index} />)}</div>
    </div>
    <div className="journey-body" key={step}>
      <StageHeading>{titles[step]}</StageHeading>
      {step === "Cuenta" && <p className="account-lead">{host
        ? "Primero tu cuenta. Después prepararás tu perfil para solicitar su publicación."
        : "Empieza a explorar hoy. Completa tu perfil cuando quieras."}</p>}
      {step === "Cuenta" && saved && !progress && <Resume saved={saved} resume={() => {
        setData(saved.data);
        setProgress(saved.index);
        setResumed(saved);
        go(saved.index);
      }} />}
      <form className="account-form" onSubmit={submit} onInput={() => {
        if (notice.text) setNotice({ index, text: "" });
      }} autoComplete="off" noValidate>
        <div className="account-stack" inert={busy}>
          {step === "Cuenta" && <>
            <Email value={data.email} set={(email) => patch({ email })} />
            {!progress && <div className="account-pair">
              <Password example /><Password example confirm />
            </div>}
            <div className="demo-helper">
              <span>{!progress ? "Clave de ejemplo · Mínimo 8 caracteres." : "La confirmación por correo aún no está disponible."}</span>
              <button type="button" className="text-button" onClick={(event) => {
                patch({ email: accounts[role].email });
                for (const input of secrets(event.currentTarget.form!)) input.value = exampleText;
              }}>Usar datos de ejemplo</button>
            </div>
            <p className="account-legal">
              Ya declaraste ser mayor de edad y aceptaste los <a href="/legal/terminos" target="_blank" rel="noopener noreferrer">términos ({TERMS_VERSION})</a>.
              {" "}<a href="/legal/privacidad" target="_blank" rel="noopener noreferrer">Aviso de privacidad</a>
            </p>
          </>}
          {step === "Bienvenida" && <>
            <p>Explora los planes y guarda tus favoritos. Puedes completar tu perfil y ajustar tus intereses después en <Link className="profile-shortcut" href="/mi-cuenta" onClick={() => setJourney(role, data)}>Mi cuenta</Link>.</p>
            <Identity />
            <details className="optional-plans">
              <summary><Compass size={18} aria-hidden="true" />Personalizar mis planes (opcional)<ChevronDown size={17} aria-hidden="true" /></summary>
              <div className="account-stack">
                <City {...props} /><Plans {...props} host={false} />
                {destination === "/" && data.plans.length > 1 && <label className="account-field">¿Por dónde quieres empezar?
                  <select value={category} onChange={(e) => setFirstPlan(e.target.value)}>
                    <option value="">Todas las categorías</option>
                    {categories.filter(({ id }) => data.plans.includes(id)).map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                  </select>
                </label>}
              </div>
            </details>
          </>}
          {step === "Identidad" && <>
            <Identity />
            <ProfileFields {...props} host onboarding />
          </>}
          {step === "Experiencias" && <>
            <Plans {...props} host />
            {data.plans.length > 0 && <Rates {...props} />}
          </>}
          {step === "Disponibilidad" && <div className="availability">
            <section className="account-stack"><h2>Tu semana</h2><Weekly {...props} /></section>
            <section className="account-stack"><h2>Fotos y privacidad</h2><Photos {...props} /></section>
          </div>}
          {step === "Revisión" && <Review data={data} edit={edit} />}
        </div>
        <Problem text={notice.index === index ? notice.text : ""} />
        <div className="journey-actions">
          {host && index > 0 && <small>{resumed && resumed === saved && step === "Revisión"
            ? "Al finalizar se elimina el borrador guardado. Podrás editar tu perfil durante esta visita."
            : "Guardar y salir conserva el perfil de ejemplo en este navegador, sin correo ni contraseña."}</small>}
          <Submit busy={busy}>{button}<ArrowRight size={17} aria-hidden="true" /></Submit>
        </div>
      </form>
      {step === "Cuenta" && <LoginLink destination={destination} />}
    </div>
  </section>;
}
