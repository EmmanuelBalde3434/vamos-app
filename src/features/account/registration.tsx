"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Compass, CalendarHeart, Mail, PartyPopper } from "lucide-react";
import { useState, type FormEvent } from "react";
import { accounts, exampleText, isJourney, setJourney } from "@/demo/account";
import { accountHref, TERMS_VERSION } from "@/domain/access";
import { categories, cityName } from "@/domain/config";
import { exploreHref } from "@/domain/explore";
import { journeys, newDraft, stageIssue, type Draft, type Journey, type Stage } from "@/domain/onboarding";
import { Email, emailIssue, Password, passwordIssue, Problem, secrets, StageHeading, Submit, useDemoTask, useDestination } from "./fields";
import { City, Identity, Plans, ProfileFields, PublicName } from "./profile";
import { Photos, Rates, Review, Weekly } from "./hosting";

const titles: Record<Stage, string> = {
  Cuenta: "Crea tu cuenta", Correo: "Confirma tu correo", "Perfil básico": "¿Cómo te presentamos?",
  Preferencias: "Elige tus próximos planes", Identidad: "Tu identidad y tu seguridad",
  Bienvenida: "Ya puedes explorar", "Perfil público": "Cuéntanos sobre ti", Experiencias: "¿Qué planes ofreces?",
  Tarifas: "Establece tus tarifas", Disponibilidad: "Organiza tu semana", Fotografías: "Tus fotos, tus reglas", Revisión: "Revisa tu perfil",
};

function navigate(role: Journey | null, step = 0) {
  const url = new URL(window.location.href);
  if (role) url.searchParams.set("tipo", role);
  else url.searchParams.delete("tipo");
  if (step > 0) url.searchParams.set("paso", String(step + 1));
  else url.searchParams.delete("paso");
  window.history.pushState(null, "", url.pathname + url.search);
}

function Choose({ destination }: { destination: string }) {
  return <section className="account-panel choose-role">
    <Link className="account-back" href={destination}><ArrowLeft size={16} aria-hidden="true" />Volver</Link>
    <StageHeading>¿Qué te gustaría hacer?</StageHeading>
    <p className="account-lead">Elige por dónde empezar. Podrás probar ambas modalidades.</p>
    <div className="journey-options">
      <button type="button" onClick={() => navigate("cliente")}>
        <Compass aria-hidden="true" /><strong>Quiero encontrar compañía</strong>
        <span>Encuentra a alguien para una cita, una videollamada, un evento o una experiencia.</span>
        <b>Buscar planes <ArrowRight size={18} aria-hidden="true" /></b>
      </button>
      <button type="button" onClick={() => navigate("acompanante")}>
        <CalendarHeart aria-hidden="true" /><strong>Quiero ofrecer compañía</strong>
        <span>Comparte las actividades que disfrutas. Tú decides tus tarifas, horarios y planes.</span>
        <b>Preparar mi perfil <ArrowRight size={18} aria-hidden="true" /></b>
      </button>
    </div>
    <p className="account-switch">¿Ya tienes cuenta? <Link href={accountHref("iniciar-sesion", destination)}>Iniciar sesión</Link></p>
  </section>;
}

export function Registration() {
  const destination = useDestination();
  const params = useSearchParams();
  const role = params.get("tipo");
  if (!isJourney(role)) return <Choose destination={destination} />;
  return <Wizard key={role} role={role} destination={destination} requested={Number(params.get("paso")) - 1} />;
}

function Wizard({ role, destination, requested }: { role: Journey; destination: string; requested: number }) {
  const router = useRouter();
  const { busy, run } = useDemoTask();
  const host = role === "acompanante";
  const steps: readonly Stage[] = journeys[role];
  const [data, setData] = useState(newDraft);
  const [firstPlan, setFirstPlan] = useState("");
  const [progress, setProgress] = useState(0);
  const [notice, setNotice] = useState({ index: 0, text: "" });
  const firstIssue = steps.findIndex((item, i) => i < progress && stageIssue(item, data));
  const unlocked = firstIssue === -1 ? progress : firstIssue;
  const index = Number.isInteger(requested) && requested > 0 ? Math.min(requested, unlocked) : 0;
  const step = steps[index];
  const last = steps.length - 1;
  const editing = host && progress === last && index < last;
  const category = data.plans.length === 1 ? data.plans[0] : data.plans.includes(firstPlan) ? firstPlan : "";
  const exit = destination !== "/" ? destination : host ? "/explorar" : exploreHref({ ciudad: data.city, categoria: category });

  function patch(part: Partial<Draft>) {
    setData((current) => ({ ...current, ...part }));
    if (notice.text) setNotice({ index, text: "" });
    if (!host && part.email !== undefined && part.email !== data.email && progress > 1) setProgress(1);
  }

  function go(to: number) {
    setNotice({ index: to, text: "" });
    navigate(to < 0 ? null : role, to);
  }

  function next() {
    if (index === last) {
      setJourney(role);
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
    let issue = stageIssue(step, data);
    if (step === "Cuenta") {
      issue = (data.name.trim().length < 2 ? "Escribe un nombre público de al menos dos caracteres." : "") ||
        emailIssue(data.email) || (progress === 0 ? passwordIssue(event.currentTarget) : "");
    }
    if (issue) return setNotice({ index, text: issue });
    if (step === "Cuenta" || step === "Correo" || index === last) run(next);
    else next();
  }

  const props = { data, patch };
  const button = index === last ? (destination !== "/" ? "Finalizar y volver" : host ? "Finalizar demo" : "Ir al explorador") :
    editing && unlocked === last ? "Volver al resumen" : step === "Cuenta" && !progress ? "Crear cuenta demo" :
    step === "Correo" ? "Simular confirmación" : "Continuar";

  return <div className="account-panel wizard">
    <aside className="journey-progress" aria-label="Progreso del registro">
      <strong>{accounts[role].label}</strong>
      <span>Paso {index + 1} de {steps.length}</span>
      <progress value={index + 1} max={steps.length} aria-label="Avance" />
      <ol>{steps.map((name, i) => <li key={name} aria-current={index === i ? "step" : undefined}>
        <span>{i < unlocked ? <Check size={15} aria-hidden="true" /> : i + 1}</span>{name}
      </li>)}</ol>
    </aside>
    <div className="journey-body" key={step}>
      <StageHeading>{titles[step]}</StageHeading>
      <form className="account-form" onSubmit={submit} autoComplete="off" noValidate>
        <div className="account-stack" inert={busy}>
          {step === "Cuenta" && <>
            <p>Usa datos ficticios. Esta prueba no guarda tu contraseña ni crea una cuenta real.</p>
            <button type="button" className="text-button fill-demo" onClick={(event) => {
              const preset = accounts[role];
              patch({ name: preset.name, email: preset.email });
              for (const input of secrets(event.currentTarget.form!)) input.value = exampleText;
            }}>Usar datos de ejemplo</button>
            <PublicName {...props} />
            <Email value={data.email} set={(email) => patch({ email })} />
            {!progress && <>
              <Password /><Password confirm />
              <small>Usa al menos 8 caracteres de prueba.</small>
            </>}
            <div className="account-note">
              Ya confirmaste que tienes 18 años o más y aceptaste los <a href="/legal/terminos" target="_blank" rel="noopener noreferrer">términos y condiciones</a> ({TERMS_VERSION}) en este navegador.
              {" "}<a href="/legal/privacidad" target="_blank" rel="noopener noreferrer">Consulta el aviso de privacidad</a>.
            </div>
          </>}
          {step === "Correo" && <>
            <Mail size={32} className="account-symbol" aria-hidden="true" />
            <p>Tu dirección de prueba es <strong>{data.email}</strong>. En la versión real recibirás un enlace para confirmar que es tuya.</p>
            <p className="account-note">No enviamos ningún correo. Puedes simular la confirmación o volver para corregir la dirección.</p>
          </>}
          {(step === "Perfil básico" || step === "Perfil público") && <ProfileFields {...props} host={host} />}
          {step === "Preferencias" && <>
            <p>Estas preferencias son opcionales.{destination === "/" && " Te ayudarán a comenzar la búsqueda."}</p>
            <City {...props} /><Plans {...props} host={false} />
          </>}
          {step === "Identidad" && <Identity />}
          {step === "Bienvenida" && <>
            <PartyPopper size={32} className="account-symbol" aria-hidden="true" />
            <p>¡Todo listo, {data.name.trim()}! Explora los planes{data.city && " en " + cityName(data.city)} y guarda los que más te gusten.</p>
            {destination === "/" && data.plans.length > 1 && <label className="account-field">¿Por dónde quieres empezar?
              <select value={category} onChange={(e) => setFirstPlan(e.target.value)}>
                <option value="">Todas las categorías</option>
                {categories.filter(({ id }) => data.plans.includes(id)).map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
              </select>
            </label>}
            <p className="account-note">Tu sesión demo recordará solo la modalidad en esta pestaña. Tus datos de registro se descartarán.</p>
          </>}
          {step === "Experiencias" && <Plans {...props} host />}
          {step === "Tarifas" && <Rates {...props} />}
          {step === "Disponibilidad" && <Weekly {...props} />}
          {step === "Fotografías" && <Photos {...props} />}
          {step === "Revisión" && <Review data={data} edit={(item) => go(steps.indexOf(item))} />}
        </div>
        <Problem text={notice.index === index ? notice.text : ""} />
        <div className="journey-actions">
          <button type="button" className="text-button" disabled={busy} onClick={() => go(index - 1)}>
            <ArrowLeft size={16} aria-hidden="true" />{index === 0 ? "Cambiar modalidad" : "Atrás"}
          </button>
          {step === "Preferencias" && <button type="button" className="text-button" onClick={() => { patch({ city: "", plans: [] }); next(); }}>Omitir</button>}
          <Submit busy={busy}>{button}<ArrowRight size={16} aria-hidden="true" /></Submit>
        </div>
      </form>
      {step === "Cuenta" && <p className="account-switch">¿Ya tienes cuenta? <Link href={accountHref("iniciar-sesion", destination)}>Iniciar sesión</Link></p>}
    </div>
  </div>;
}
