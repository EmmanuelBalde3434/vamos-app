"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, MailCheck, LockKeyhole, CircleAlert, CircleCheck } from "lucide-react";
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
  const form = useRef<HTMLFormElement>(null);
  const { busy, run } = useDemoTask();

  function fill(id: Journey) {
    setEmail(accounts[id].email);
    setError("");
    if (form.current) secrets(form.current)[0].value = exampleText;
  }

  return <section className="account-panel account-small">
    <Link href={destination} className="account-back"><ArrowLeft size={16} aria-hidden="true" />Volver</Link>
    <h1>Qué gusto verte de nuevo</h1>
    <p className="account-lead">Elige una cuenta ficticia para completar los campos. Evita usar datos reales.</p>
    <div className="example-accounts">
      {(["cliente", "acompanante"] as const).map((id) => <button type="button" key={id} className="button outline compact"
        disabled={busy} onClick={() => fill(id)}>{accounts[id].label} demo</button>)}
    </div>
    <form className="account-form" ref={form} autoComplete="off" noValidate onSubmit={(event) => {
      event.preventDefault();
      const input = secrets(event.currentTarget)[0];
      const issue = emailIssue(email) || (!input.value ? "Escribe la contraseña de prueba." : "");
      if (issue) return setError(issue);
      const selected = matchDemo(email, input.value);
      input.value = "";
      setError("");
      run(() => {
        if (!selected) return setError("Los datos no coinciden. Elige una cuenta demo para probar el acceso.");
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
      <Submit busy={busy}>Iniciar sesión</Submit>
    </form>
    <div className="future-provider">Continuar con Google <span>Próximamente</span></div>
    <p className="account-switch">¿Es tu primera vez? <Link href={accountHref("registro", destination)}>Crear cuenta</Link></p>
  </section>;
}

const recoverySteps = {
  request: { title: "Recupera tu contraseña", icon: LockKeyhole },
  sent: { title: "Revisa tu correo de prueba", icon: MailCheck },
  expired: { title: "El enlace expiró", icon: CircleAlert },
  invalid: { title: "Enlace no válido", icon: CircleAlert },
  reset: { title: "Elige otra contraseña", icon: LockKeyhole },
  done: { title: "Simulación completada", icon: CircleCheck },
};

export function Recovery() {
  const destination = useDestination();
  const link = useSearchParams().get("enlace");
  const [step, setStep] = useState<keyof typeof recoverySteps>(link === "expirado" ? "expired" : link !== null ? "invalid" : "request");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const { busy, run } = useDemoTask();
  const { icon: Icon, title } = recoverySteps[step];
  const login = accountHref("iniciar-sesion", destination);

  function restart() {
    setError("");
    window.history.replaceState(null, "", accountHref("recuperar-contrasena", destination));
    setStep("request");
  }

  return <section className="account-panel account-small">
    <Icon size={32} className="account-symbol" aria-hidden="true" />
    <StageHeading key={step}>{title}</StageHeading>
    {step === "request" && <>
      <p className="account-lead">Usa un correo ficticio como {accounts.cliente.email}. La demo no enviará mensajes.</p>
      <form className="account-form" noValidate autoComplete="off" onSubmit={(e) => {
        e.preventDefault();
        const issue = emailIssue(email);
        setError(issue);
        if (!issue) run(() => setStep("sent"));
      }}>
        <Email value={email} set={setEmail} />
        <Problem text={error} />
        <Submit busy={busy}>Solicitar recuperación</Submit>
      </form>
    </>}
    {step === "sent" && <div className="account-stack">
      <p>Solicitud simulada para <strong>{email}</strong>. Abre aquí el enlace de ejemplo.</p>
      <button type="button" className="button" onClick={() => setStep("reset")}>Abrir enlace de prueba</button>
      <button type="button" className="text-button" onClick={() => setStep("expired")}>Simular enlace expirado</button>
      <button type="button" className="text-button" onClick={restart}>Cambiar correo</button>
    </div>}
    {(step === "invalid" || step === "expired") && <div className="account-stack">
      <p>Necesitas otro enlace para continuar con la demostración.</p>
      <button type="button" className="button" onClick={restart}>Solicitar otro enlace</button>
    </div>}
    {step === "reset" && <>
      <p className="account-lead">Usa al menos 8 caracteres ficticios. Esta prueba no guarda contraseñas.</p>
      <form className="account-form" noValidate autoComplete="off" onSubmit={(e) => {
        e.preventDefault();
        const issue = passwordIssue(e.currentTarget);
        setError(issue);
        if (!issue) run(() => setStep("done"));
      }}>
        <Password fresh /><Password confirm />
        <Problem text={error} />
        <Submit busy={busy}>Restablecer contraseña</Submit>
      </form>
    </>}
    {step === "done" && <p className="account-lead">Terminaste el restablecimiento de prueba. Las cuentas demo siguen usando los mismos datos de ejemplo.</p>}
    <Link className={step === "done" ? "button" : "line-link"} href={login}>Volver a iniciar sesión</Link>
  </section>;
}
