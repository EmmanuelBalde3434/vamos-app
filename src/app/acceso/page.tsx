import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Wordmark } from "@/components/wordmark";
import { ACCESS_COOKIE, accessHref, hasCurrentAcceptance, legalHref, accessDestination } from "@/domain/access";
import { AccessForm } from "@/features/access-form";

export const metadata: Metadata = { title: "Antes de comenzar" };

export default async function AccessPage({ searchParams }: { searchParams: Promise<{ continuar?: string | string[]; estado?: string }> }) {
  const { continuar, estado } = await searchParams;
  const destination = accessDestination(continuar);
  const accepted = hasCurrentAcceptance((await cookies()).get(ACCESS_COOKIE)?.value);
  if (accepted && estado !== "salir") redirect(destination);
  const exit = estado === "salir";
  const error = estado === "incompleto" ? "Confirma tu edad y acepta los términos para continuar." :
    estado === "version" ? "Los términos se actualizaron. Revisa la versión disponible y vuelve a confirmar." : undefined;

  return (
    <main id="contenido" tabIndex={-1} className="access-page">
      <section className="access-content" aria-labelledby="access-title">
        <header className="access-brand">
          <Wordmark href={accessHref(destination)} label="¿Vamos?, acceso" />
          <span className="access-age">18+</span>
        </header>
        {exit ? (
          <>
            <h1 id="access-title">Has salido de ¿Vamos?</h1>
            <p>Para explorar los planes necesitas tener 18 años o más y aceptar los términos de uso.</p>
            <Link href={accessHref(destination)} className="button">Volver al acceso</Link>
          </>
        ) : (
          <>
            <h1 id="access-title">Antes de comenzar</h1>
            <p>Bienvenido a ¿Vamos? Aquí puedes explorar planes no sexuales entre adultos. Todos los perfiles son ilustrativos.</p>
            <AccessForm destination={destination} error={error} />
          </>
        )}
        <footer className="access-foot">
          <span>Acceso anticipado</span>
          <Link href={legalHref("normas-de-comunidad", destination)}>Normas de comunidad</Link>
        </footer>
      </section>
    </main>
  );
}
