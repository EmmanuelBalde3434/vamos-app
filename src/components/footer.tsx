import Link from "next/link";
import { brand, categories } from "@/domain/config";
import { exploreHref } from "@/domain/explore";
import { legalDocuments, legalSlugs } from "@/domain/legal";
import { Wordmark } from "./wordmark";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand"><Wordmark /><p>{brand.slogan}</p><Link href="/mi-cuenta">Mi cuenta</Link></div>
          <nav aria-label="Categorías en el pie de página">
            <h2>Explorar</h2>
            {categories.map((category) => <Link key={category.id} href={exploreHref({ categoria: category.id })}>{category.label}</Link>)}
          </nav>
          <nav aria-label="Información en el pie de página">
            <h2>Conoce ¿Vamos?</h2>
            <Link href="/#como-funciona">Cómo funciona</Link>
            <Link href="/#seguridad">Seguridad y privacidad</Link>
            <Link href="/#acompanantes">Ser acompañante</Link>
            <Link href="/#preguntas">Preguntas frecuentes</Link>
          </nav>
          <nav aria-label="Documentos legales">
            <h2>Uso y privacidad</h2>
            {legalSlugs.map((slug) => <Link key={slug} href={"/legal/" + slug}>{legalDocuments[slug].shortTitle}</Link>)}
          </nav>
        </div>
        <div className="footer-bottom"><p>¿Vamos? · México</p><p>Acceso anticipado · Solo mayores de 18 años</p></div>
      </div>
    </footer>
  );
}
