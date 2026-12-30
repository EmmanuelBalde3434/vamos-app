import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, CircleCheck, Handshake, LockKeyhole, ShieldCheck } from "lucide-react";
import { HostCta } from "@/components/host-cta";
import { ProfileCard } from "@/components/profile-card";
import { SearchBar } from "@/components/search-bar";
import { profiles } from "@/demo/profiles";
import { categories } from "@/domain/config";
import { exploreHref } from "@/domain/explore";

const steps = [
  ["Encuentra compañía", "Elige una actividad y compara perfiles, horarios y tarifas."],
  ["Acuerden el plan", "Platiquen sobre el lugar, los gastos y los límites de cada quien."],
  ["Disfruten la experiencia", "Compartan el plan en línea o en un lugar público."],
];

const protections = [
  { icon: ShieldCheck, title: "Solo mayores de edad", text: "Hoy pedimos declarar la edad. Para hacer reservaciones reales será necesario verificar edad e identidad." },
  { icon: LockKeyhole, title: "Fotos bajo tu control", text: "Tú decidirás qué fotos compartir y a quién darle acceso. Siempre podrás revocarlo." },
  { icon: Handshake, title: "Respeto mutuo", text: "Ambas personas eligen qué aceptan. Cualquiera puede cambiar de opinión y terminar el plan." },
];

const questions = [
  ["¿Ya puedo contratar un plan?", "Estamos en acceso anticipado. Los perfiles, opiniones y horarios son ilustrativos. Puedes guardar una solicitud en tu navegador sin hacer pagos ni confirmar encuentros."],
  ["¿Cómo funcionan las tarifas?", "Cada acompañante elige el precio y la duración de su servicio. Antes de decidir, puedes revisar el total en pesos y la comisión incluida."],
  ["¿Quién puede ver las fotos?", "Las públicas se ven en el perfil. Las protegidas requerirán una cuenta verificada y las privadas, permiso de la persona. Por ahora solo mostramos imágenes sintéticas."],
  ["¿Puedo ofrecer compañía?", "Sí, puedes preparar tu perfil y definir actividades, tarifas y horarios. Para publicarlo se requerirán verificación y revisión."],
  ["¿Cómo cancelo una solicitud?", "En Mis reservaciones, abre tus solicitudes y selecciona Cancelar. También puedes hacerlo desde el perfil donde la guardaste."],
  ["¿Qué tipo de compañía se permite?", "Solo actividades no sexuales entre personas adultas. Los encuentros presenciales deben ser en lugares públicos y de común acuerdo."],
];

export default function Home() {
  return (
    <>
      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="early-label">Acceso anticipado · México</span>
          <h1 id="hero-title">¿Qué plan <span>hacemos hoy?</span></h1>
          <p>Encuentra a alguien para ir a bailar, tomar un café o platicar en línea. Compañía no sexual entre adultos.</p>
        </div>
        <figure className="hero-media">
          <Image src="/media/baile.webp" alt="Dos personas se divierten en una clase de baile al aire libre" fill preload sizes="(max-width: 760px) 95vw, 55vw" />
        </figure>
        <SearchBar />
      </section>

      <section className="wrap section categories-section" aria-labelledby="category-title">
        <div className="section-heading">
          <h2 id="category-title">Elige tu plan</h2>
          <Link className="line-link" href="/explorar">Ver todos <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link key={category.id} href={exploreHref({ categoria: category.id })} className="category-tile">
              <div className="category-image">
                <Image src={"/media/fase-1-2/plan-" + category.id + ".webp"} alt="" fill sizes="(max-width: 760px) 46vw, 24vw" />
              </div>
              <div className="category-info">
                <strong>{category.label}</strong>
                <small>{category.description}</small>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section feature-section" aria-labelledby="featured-title">
        <div className="section-heading">
          <div><h2 id="featured-title">¿Con quién te gustaría ir?</h2>
            <p>Perfiles y valoraciones de ejemplo. Aún no hay contrataciones.</p></div>
          <Link className="line-link" href="/explorar">Explorar perfiles <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="cards-grid featured-grid">
          {profiles.slice(0, 4).map((person) => <ProfileCard key={person.slug} person={person} />)}
        </div>
      </section>

      <section className="wrap section steps-section" id="como-funciona">
        <div className="section-heading"><h2>Cómo funciona</h2><Link href="/explorar" className="line-link">Buscar un plan <ArrowRight size={16} aria-hidden="true" /></Link></div>
        <ol className="steps-list">
          {steps.map(([label, text]) => <li key={label}><h3>{label}</h3><p>{text}</p></li>)}
        </ol>
      </section>

      <section className="safety" id="seguridad">
        <div className="wrap section">
          <div className="section-heading">
            <h2>Seguridad y confianza</h2>
            <Link className="line-link" href="/legal/normas-de-comunidad">Normas de comunidad <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <dl className="safety-list">
            {protections.map(({ icon: Icon, title, text }) => <div key={title}>
              <dt><Icon size={24} aria-hidden="true" />{title}</dt>
              <dd>{text}</dd>
            </div>)}
          </dl>
        </div>
      </section>

      <section className="wrap section host-panel" id="acompanantes">
        <div className="host-photo">
          <Image src="/media/fase-1-2/acompanantes.webp" alt="Una mujer consulta su celular antes de reunirse con sus amigas en el parque" fill sizes="(max-width: 760px) 94vw, 49vw" />
        </div>
        <div className="host-copy">
          <h2>Comparte los planes que disfrutas</h2>
          <p>Prepara tu perfil de acompañante a tu manera.</p>
          <ul>
            {["Tú estableces tus tarifas.", "Tú eliges tus horarios.", "Tú decides qué planes aceptar."].map((text) =>
              <li key={text}><CircleCheck size={18} aria-hidden="true" />{text}</li>)}
          </ul>
          <HostCta />
        </div>
      </section>

      <section className="wrap section faq" id="preguntas">
        <div><h2>Preguntas frecuentes</h2><Link href="/legal/terminos" className="line-link">Consultar términos <ArrowRight size={16} aria-hidden="true" /></Link></div>
        <div>{questions.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
      </section>
    </>
  );
}
