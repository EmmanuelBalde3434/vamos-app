"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { accessDestination, accessHref, legalHref, TERMS_VERSION } from "@/domain/access";

export function AccessForm({ destination, error }: { destination: string; error?: string }) {
  const [adult, setAdult] = useState(false);
  const [accepted, setAccepted] = useState(false);

  return (
    <form className="access-form" action="/acceso/confirmar" method="post"
      onSubmit={(event) => {
        if (window.location.hash && !destination.includes("#")) {
          const returnField = event.currentTarget.elements.namedItem("continuar");
          if (returnField instanceof HTMLInputElement) returnField.value = accessDestination(destination + window.location.hash);
        }
      }}>
      <input type="hidden" name="continuar" defaultValue={destination} />
      <input type="hidden" name="version" value={TERMS_VERSION} />
      {error && <p className="error access-error" role="alert">{error}</p>}
      <div className="access-choices">
        <label><input type="checkbox" name="adulto" value="si" required checked={adult} onChange={(event) => setAdult(event.target.checked)} /> Confirmo que tengo 18 años o más.</label>
        <label><input type="checkbox" name="terminos" value="si" required checked={accepted} onChange={(event) => setAccepted(event.target.checked)} /> He leído y acepto los términos y condiciones de uso.</label>
      </div>
      <nav className="access-docs" aria-label="Documentos de acceso">
        <Link href={legalHref("terminos", destination)}>Términos y condiciones</Link>
        <Link href={legalHref("privacidad", destination)}>Aviso de privacidad</Link>
      </nav>
      <button className="button access-submit" type="submit" disabled={!adult || !accepted}>
        Continuar a ¿Vamos? <ArrowRight size={17} aria-hidden="true" />
      </button>
      <Link href={accessHref(destination, "salir")} className="access-exit">Salir</Link>
    </form>
  );
}
