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
  ["Encuentra compañía", "Explora perfiles por actividad, ciudad o intereses compartidos."],
  ["Acuerden el plan", "Platiquen sobre el lugar, el horario y los límites. Revisa la tarifa antes de reservar."],
  ["Disfruten la experiencia", "Compartan el plan en línea o en un lugar público. Después podrán valorar cómo les fue."],
];

const protections = [
  { icon: ShieldCheck, title: "Solo para adultos", text: "Hoy pedimos declarar la mayoría de edad. La verificación de identidad llegará en una fase posterior." },
  { icon: LockKeyhole, title: "Tú controlas tus fotos", text: "Podrás decidir quién ve tus fotos. En la demo puedes simular solicitudes de acceso, bloqueos y reportes." },
  { icon: Handshake, title: "Acuerdos claros", text: "Las dos personas deciden qué aceptan. Cualquiera puede cambiar de opinión y poner fin al plan." },
];

const questions = [
  ["¿Qué puedo hacer en ¿Vamos?", "Puedes explorar perfiles, encontrar compañía para un plan y simular una conversación o una reservación. Hay opciones en lugares públicos y modalidades en línea."],
  ["¿Cómo funcionan las tarifas?", "Cada acompañante elige el precio y la duración. En el panel de reservación puedes ver el servicio, los gastos acordados y la comisión ilustrativa."],
  ["¿Quién puede ver las fotos?", "Las fotos públicas aparecen en el perfil. Las protegidas están previstas para cuentas verificadas y las privadas requerirán autorización expresa. La demo usa sustitutos para las imágenes restringidas."],
  ["¿Cómo puedo ser acompañante?", "Prueba el registro para ofrecer compañía. Puedes definir tus actividades, tarifas y horarios. La publicación real requerirá verificación y revisión."],
  ["¿Puedo cancelar una solicitud?", "Puedes cancelar una solicitud de demostración en el panel de reservación. Las políticas comerciales de plazos y reembolsos se definirán antes de habilitar reservaciones reales."],
  ["¿Qué tipo de compañía se permite?", "La compañía es exclusivamente no sexual. Todos los participantes deben tener 18 años o más. Consulta las normas de comunidad para conocer los acuerdos y las conductas prohibidas."],
];

export default function Home() {
  return (
    <>
      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">¿Qué plan <span>hacemos hoy?</span></h1>
          <p>Encuentra a alguien con quien salir, conversar o compartir una experiencia. En persona o desde donde estés.</p>
        </div>
        <figure className="hero-media">
          <Image src="/media/fase-1-2/portada.webp" alt="Un grupo de amigos comparte una caminata por la ciudad" fill preload sizes="(max-width: 760px) 95vw, 55vw" />
        </figure>
        <SearchBar />
      </section>

      <section className="wrap section categories-section" aria-labelledby="category-title">
        <div className="section-heading">
          <h2 id="category-title">Explora por tipo de plan</h2>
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
          <h2 id="featured-title">Encuentra a alguien para tu próximo plan</h2>
          <Link className="line-link" href="/explorar">Explorar perfiles <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="cards-grid featured-grid">
          {profiles.slice(0, 4).map((person) => <ProfileCard key={person.slug} person={person} />)}
        </div>
      </section>

      <section className="wrap section steps-section" id="como-funciona">
        <h2>Cómo funciona</h2>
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
          <p>Como acompañante, tú organizas tu tiempo.</p>
          <ul>
            {["Tú estableces tus tarifas.", "Tú eliges tus horarios.", "Tú decides qué planes aceptar."].map((text) =>
              <li key={text}><CircleCheck size={18} aria-hidden="true" />{text}</li>)}
          </ul>
          <HostCta />
        </div>
      </section>

      <section className="wrap section faq" id="preguntas">
        <h2>Preguntas frecuentes</h2>
        <div>{questions.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
      </section>
    </>
  );
}
