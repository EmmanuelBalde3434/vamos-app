import { notFound } from "next/navigation";
import { Search } from "lucide-react";
import { ProfileCard } from "@/components/profile-card";
import { SearchBar } from "@/components/search-bar";
import { profiles } from "@/demo/profiles";

export const dynamic = "force-dynamic";

export default function DesignSystem() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <div className="wrap inner-page">
      <header className="page-intro"><h1>Sistema de diseño</h1><p>Referencia interna de ¿Vamos?</p></header>
      <section className="section">
        <h2>Paleta</h2>
        <ul className="flex flex-wrap gap-3 mt-5">
          {["white", "ink", "coral", "action", "warm", "neutral", "muted"].map((token) => <li key={token} className="border rounded-lg p-3">
            <span className="block w-20 h-10 mb-2 rounded" style={{ backgroundColor: "var(--" + token + ")" }} />{token}
          </li>)}
        </ul>
      </section>
      <section className="section">
        <div className="section-heading"><h2>Tipografía y controles</h2></div>
        <div className="flex flex-wrap gap-2 mb-12">
          <a className="button" href="/explorar"><Search size={17} /> Explorar</a>
          <a className="button outline" href="/explorar?favoritos=1">Favoritos</a>
          <button className="button" disabled>Sin horario</button>
        </div>
        <SearchBar />
      </section>
      <section className="section"><div className="section-heading"><h2>Estados de perfil</h2></div>
        <div className="cards-grid">{[profiles[0], profiles[2], profiles[7]].map((person) => <ProfileCard key={person.slug} person={person} />)}</div>
      </section>
    </div>
  );
}
