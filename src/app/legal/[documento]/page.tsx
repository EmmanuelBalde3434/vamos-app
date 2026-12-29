import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Wordmark } from "@/components/wordmark";
import { accessHref, legalHref, accessDestination } from "@/domain/access";
import { isLegalSlug, legalDocuments, legalSlugs } from "@/domain/legal";

type Props = {
  params: Promise<{ documento: string }>;
  searchParams: Promise<{ continuar?: string | string[] }>;
};

export function generateStaticParams() {
  return legalSlugs.map((documento) => ({ documento }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { documento } = await params;
  return { title: isLegalSlug(documento) ? legalDocuments[documento].title : "Documento no encontrado" };
}

export default async function LegalPage({ params, searchParams }: Props) {
  const { documento } = await params;
  if (!isLegalSlug(documento)) notFound();
  const destination = accessDestination((await searchParams).continuar);
  const doc = legalDocuments[documento];

  return (
    <>
      <header className="public-header">
        <div className="wrap public-header-inner"><Wordmark href={accessHref(destination)} label="¿Vamos?, acceso" /></div>
      </header>
      <main id="contenido" tabIndex={-1} className="wrap legal-page">
        <Link href={accessHref(destination)} className="line-link legal-back"><ArrowLeft size={16} aria-hidden="true" /> Volver al acceso</Link>
        <header className="legal-intro">
          <h1>{doc.title}</h1>
          <p>{doc.summary}</p>
          <p className="legal-status">Borrador de demostración · Versión {doc.version} · Pendiente de revisión jurídica</p>
        </header>
        <div className="legal-layout">
          <nav className="legal-index" aria-label="En este documento">
            <p>En este documento</p>
            <ul>{doc.sections.map((section) => <li key={section.id}><a href={"#" + section.id}>{section.title}</a></li>)}</ul>
          </nav>
          <article>
            {doc.sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
          </article>
        </div>
      </main>
      <footer className="public-footer">
        <div className="wrap">
          <p>¿Vamos? · Demostración local</p>
          <nav aria-label="Otros documentos">
            {legalSlugs.filter((slug) => slug !== documento).map((slug) => <Link key={slug} href={legalHref(slug, destination)}>{legalDocuments[slug].shortTitle}</Link>)}
          </nav>
        </div>
      </footer>
    </>
  );
}
