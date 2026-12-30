"use client";

import { Eye, EyeOff, LoaderCircle, LockKeyhole, Mail } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { exampleText } from "@/demo/account";
import { marketDestination } from "@/domain/access";

export function useDestination() {
  return marketDestination(useSearchParams().get("continuar"));
}

export function useDemoTask() {
  const [busy, setBusy] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  function run(action: () => void) {
    if (busy) return;
    setBusy(true);
    timer.current = window.setTimeout(() => {
      setBusy(false);
      action();
    }, 380);
  }
  return { busy, run };
}

export function Submit({ busy, children }: { busy: boolean; children: ReactNode }) {
  return <button className="button" type="submit" disabled={busy} aria-busy={busy}>
    {busy ? <><LoaderCircle className="demo-loader" size={18} aria-hidden="true" />Un momento…</> : children}
  </button>;
}

export function Email({ value, set }: { value: string; set: (value: string) => void }) {
  return <label className="account-field">Correo electrónico
    <span className="credential">
      <Mail size={18} aria-hidden="true" />
      <input autoComplete="off" type="email" value={value} onChange={(e) => set(e.target.value)}
        required maxLength={160} placeholder="cliente@vamos.test" spellCheck={false} />
    </span>
  </label>;
}

export function emailIssue(value: string) {
  return /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value.trim()) ? "" : "Escribe un correo electrónico válido.";
}

export function Password({ confirm = false, fresh = false, example = false }: { confirm?: boolean; fresh?: boolean; example?: boolean }) {
  const [show, setShow] = useState(false);
  const id = useId();
  const title = confirm ? "Confirmar contraseña" : fresh ? "Nueva contraseña" : "Contraseña";
  return <div className="account-field">
    <label htmlFor={id}>{title}</label>
    <div className="credential demo-password">
      <LockKeyhole size={18} aria-hidden="true" />
      <input required id={id} autoComplete="off" type={show ? "text" : "password"} data-demo-secret
        defaultValue={example ? exampleText : ""} placeholder={confirm ? "Repite la clave" : "Clave de ejemplo"} maxLength={128} />
      <button type="button" className="icon-button" aria-label={(show ? "Ocultar " : "Mostrar ") + title.toLowerCase()}
        aria-controls={id} onClick={() => setShow(!show)}>
        {show ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}
      </button>
    </div>
  </div>;
}

// Uncontrolled fields have no name. Never include their contents in a draft or URL.
export function secrets(form: HTMLFormElement) {
  return Array.from(form.querySelectorAll<HTMLInputElement>("input[data-demo-secret]"));
}

export function passwordIssue(form: HTMLFormElement) {
  const [first, second] = secrets(form);
  if (first.value.trim().length < 8) return "Usa al menos 8 caracteres para la contraseña.";
  if (first.value !== second.value) return "Las contraseñas no coinciden. Revisa la confirmación.";
  first.value = second.value = "";
  return "";
}

export function Problem({ text }: { text: string }) {
  const error = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (text) error.current?.focus(); }, [text]);
  return text ? <p className="error" tabIndex={-1} ref={error} role="alert">{text}</p> : null;
}

export function StageHeading({ children }: { children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
  return <h1 ref={heading} tabIndex={-1}>{children}</h1>;
}
