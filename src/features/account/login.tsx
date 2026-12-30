"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronDown, MailCheck, LockKeyhole, CircleAlert, CircleCheck, UsersRound } from "lucide-react";
import { useRef, useState } from "react";
import { accounts, exampleText, matchDemo, setJourney } from "@/demo/account";
import type { Journey } from "@/domain/onboarding";
import { accountHref } from "@/domain/access";
import { Email, emailIssue, Password, passwordIssue, Problem, secrets, StageHeading, Submit, useDemoTask, useDestination } from "./fields";

export function Login() {
  const router = useRouter();
  const destination = useDestination();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const examples = useRef<HTMLDetailsElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const { busy, run } = useDemoTask();

  function fill(id: Journey) {
    setEmail(accounts[id].email);
    setError("");
    if (examples.current) examples.current.open = false;
    if (form.current) {
      secrets(form.current)[0].value = exampleText;
      form.current.querySelector<HTMLButtonElement>("button[type=submit]")?.focus();
    }
  }

  return <section className="login-layout">
    <div className="login-copy">
      <Link href={destination} className="account-back"><ArrowLeft size={17} aria-hidden="true" />Volver</Link>
      <h1>¡Hola de nuevo!</h1>
      <p className="account-lead">Tu próximo plan comienza aquí.</p>
      <form className="account-form" ref={form} autoComplete="off" noValidate onInput={() => setError("")} onSubmit={(event) => {
        event.preventDefault();
        if (busy) return;
        const input = secrets(event.currentTarget)[0];
        const issue = emailIssue(email) || (!input.value ? "Escribe la contraseña de prueba." : "");
        if (issue) return setError(issue);
        const selected = matchDemo(email, input.value);
        input.value = "";
        run(() => {
          if (!selected) {
            if (examples.current) examples.current.open = true;
            return setError("Los datos no coinciden. Elige una cuenta de prueba abajo.");
          }
          setJourney(selected);
          router.replace(destination);
        });
      }}>
        <div className="account-stack" inert={busy}>
          <Email value={email} set={setEmail} />
          <Password />
        </div>
        <Link className="account-inline" href={accountHref("recuperar-contrasena", destination)}>¿Olvidaste tu contraseña?</Link>
        <Problem text={error} />
        <Submit busy={busy}>Iniciar sesión <ArrowRight size={18} aria-hidden="true" /></Submit>
      </form>
      <p className="account-switch">¿Es tu primera vez? <Link href={accountHref("registro", destination)}>Crear cuenta</Link></p>
      <details className="trial-accounts" ref={examples}>
        <summary><UsersRound size={17} aria-hidden="true" />Usar cuenta de prueba<ChevronDown size={16} aria-hidden="true" /></summary>
        <div>{(["cliente", "acompanante"] as const).map((id) =>
          <button key={id} type="button" disabled={busy} onClick={() => fill(id)}>
            {accounts[id].name} · {accounts[id].label}<ArrowRight size={16} aria-hidden="true" />
          </button>)}</div>
      </details>
    </div>
    <figure className="login-story">
      <div role="img" aria-label="Dos amigas se ríen mientras buscan discos en un mercado" />
      <figcaption>Los buenos planes <em>se comparten.</em></figcaption>
    </figure>
  </section>;
}

const recoverySteps = {
  request: { title: "Recupera tu contraseña", icon: LockKeyhole },
  sent: { title: "Tu enlace de ejemplo", icon: MailCheck },
  expired: { title: "El enlace expiró", icon: CircleAlert },
  invalid: { title: "Enlace no válido", icon: CircleAlert },
  reset: { title: "Elige otra contraseña", icon: LockKeyhole },
  done: { title: "Fin de la simulación", icon: CircleCheck },
};

export function Recovery() {
  const destination = useDestination();
  const link = useSearchParams().get("enlace");
  const [step, setStep] = useState<keyof typeof recoverySteps>(link === "expirado" ? "expired" : link !== null ? "invalid" : "request");
  const [email, setEmail] = useState(accounts.cliente.email);
  const [error, setError] = useState("");
  const { busy, run } = useDemoTask();
  const { icon: Icon, title } = recoverySteps[step];
  const login = accountHref("iniciar-sesion", destination);

  function restart() {
    setError("");
    window.history.replaceState(null, "", accountHref("recuperar-contrasena", destination));
    setStep("request");
  }

  return <section className="recovery" onInput={() => setError("")}>
    <span className="recovery-icon"><Icon size={28} aria-hidden="true" /></span>
    <StageHeading key={step}>{title}</StageHeading>
    {step === "request" && <>
      <p className="account-lead">Prueba el proceso con este correo de ejemplo. El enlace se mostrará aquí.</p>
      <form className="account-form" noValidate autoComplete="off" onSubmit={(e) => {
        e.preventDefault();
        if (busy) return;
        const issue = emailIssue(email);
        setError(issue);
        if (!issue) run(() => setStep("sent"));
      }}>
        <Email value={email} set={setEmail} />
        <Problem text={error} />
        <Submit busy={busy}>Ver enlace de recuperación</Submit>
      </form>
    </>}
    {step === "sent" && <div className="account-stack">
      <p>Así sería el enlace para <strong>{email}</strong>. No se envió ningún correo.</p>
      <button type="button" className="button" onClick={() => setStep("reset")}>Abrir enlace de ejemplo</button>
      <button type="button" className="text-button" onClick={() => setStep("expired")}>Ver un enlace expirado</button>
      <button type="button" className="text-button" onClick={restart}>Cambiar correo</button>
    </div>}
    {(step === "invalid" || step === "expired") && <div className="account-stack">
      <p>Necesitas otro enlace para continuar.</p>
      <button type="button" className="button" onClick={restart}>Solicitar otro enlace</button>
    </div>}
    {step === "reset" && <>
      <p className="account-lead">Prueba con la clave de ejemplo o inventa una de al menos 8 caracteres.</p>
      <form className="account-form" noValidate autoComplete="off" onSubmit={(e) => {
        e.preventDefault();
        if (busy) return;
        const issue = passwordIssue(e.currentTarget);
        setError(issue);
        if (!issue) run(() => setStep("done"));
      }}>
        <Password fresh example /><Password confirm example />
        <Problem text={error} />
        <Submit busy={busy}>Probar restablecimiento</Submit>
      </form>
    </>}
    {step === "done" && <p className="account-lead">La contraseña de prueba sigue igual. Para entrar, elige una cuenta de prueba.</p>}
    <Link className={step === "done" ? "button" : "account-back"} href={login}><ArrowLeft size={16} aria-hidden="true" />Volver a iniciar sesión</Link>
  </section>;
}
