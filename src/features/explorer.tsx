"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Heart, LayoutGrid, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { type FormEvent, useState } from "react";
import { AccountLinks } from "@/components/account-links";
import { Dialog } from "@/components/dialog";
import { ProfileCard } from "@/components/profile-card";
import { useDemoState } from "@/demo/local-state";
import { addDays, today } from "@/domain/booking";
import { business, categories, cities, cityName } from "@/domain/config";
import { explore, exploreHref, type Filters, type FilterKey, readFilters } from "@/domain/explore";
import type { Profile } from "@/domain/types";

const facets = ["ciudad", "modalidad", "fecha", "min", "max", "interes"] as const;

function FilterFields({ filters, interests, onApply }: {
  filters: Filters; interests: string[]; onApply: (next: Filters) => void;
}) {
  const start = today();
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const min = data.get("min");
    const max = data.get("max");
    if (min && max && Number(min) > Number(max)) {
      setError("El precio máximo debe ser igual o mayor que el mínimo.");
      return;
    }
    setError("");
    onApply(Object.fromEntries(facets.map((key) => [key, String(data.get(key) ?? "")])));
  }

  return (
    <form className="filter-fields" onSubmit={submit}>
      <label>Ciudad<select name="ciudad" defaultValue={filters.ciudad ?? ""}>
        <option value="">Todas las ciudades</option>
        {cities.map((city) => <option key={city.id} value={city.id}>{city.label}</option>)}
      </select></label>
      <label>Modalidad<select name="modalidad" defaultValue={filters.modalidad ?? ""}>
        <option value="">Todas las modalidades</option>
        <option value="presencial">Presencial</option><option value="virtual">Virtual</option>
      </select></label>
      <label>Disponibilidad<input type="date" name="fecha" min={start} max={addDays(start, business.bookingWindowDays)} defaultValue={filters.fecha ?? ""} /></label>
      <label>Interés<select name="interes" defaultValue={filters.interes ?? ""}>
        <option value="">Todos los intereses</option>
        {interests.map((interest) => <option key={interest}>{interest}</option>)}
      </select></label>
      <fieldset><legend className="sr-only">Precio en MXN</legend>
        <div className="price-fields">
          <label>Mínimo<input name="min" type="number" inputMode="numeric" min="0" max="9999999" defaultValue={filters.min ?? ""} placeholder="$0" /></label>
          <label>Máximo<input name="max" type="number" inputMode="numeric" min="0" max="9999999" defaultValue={filters.max ?? ""} placeholder="MXN" /></label>
        </div>
      </fieldset>
      {error && <p role="alert" className="error">{error}</p>}
      <button className="button" type="submit">Aplicar filtros</button>
    </form>
  );
}

export function Explorer({ people, interests, referenceTime }: { people: Profile[]; interests: string[]; referenceTime: string }) {
  const search = useSearchParams();
  const [open, setOpen] = useState(false);
  const [resetCount, setResetCount] = useState(0);
  const { favorites } = useDemoState();
  const filters = readFilters((key) => search.get(key));
  const results = explore(people, filters, favorites, new Date(referenceTime));
  const activeFacets = facets.filter((key) => filters[key]).length;
  const fieldsKey = JSON.stringify([resetCount, ...facets.map((key) => filters[key] ?? "")]);
  function apply(next: Filters, reset = false) {
    const current = new URLSearchParams(window.location.search);
    const href = exploreHref(reset ? {} : { ...readFilters((key) => current.get(key)), ...next });
    if (href !== window.location.pathname + window.location.search) window.history.pushState(null, "", href);
    if (reset) setResetCount((count) => count + 1);
    setOpen(false);
  }

  function filterLink(key: FilterKey, value: string) {
    return {
      href: exploreHref({ ...filters, [key]: value }),
      onNavigate: (event: { preventDefault: () => void }) => {
        event.preventDefault();
        apply({ [key]: value });
      },
    };
  }

  const activeLabels: Partial<Record<FilterKey, string>> = {
    ciudad: filters.ciudad && cityName(filters.ciudad),
    modalidad: filters.modalidad === "virtual" ? "En línea" : "Presencial",
    fecha: filters.fecha, interes: filters.interes, min: "Desde $" + filters.min, max: "Hasta $" + filters.max,
  };
  const resetLink = {
    href: "/explorar",
    onNavigate: (event: { preventDefault: () => void }) => { event.preventDefault(); apply({}, true); },
  };

  return (
    <>
      <h1>{filters.favoritos === "1" ? "Favoritos" : "Explora planes"}</h1>
      <div className="explorer-tools">
        <form className="catalog-search" key={filters.q ?? ""} onSubmit={(event) => {
          event.preventDefault();
          apply({ q: String(new FormData(event.currentTarget).get("q") ?? "").trim() });
        }}>
          <Search size={19} aria-hidden="true" />
          <input name="q" type="search" placeholder="Nombre, actividad o interés" aria-label="Buscar perfiles" defaultValue={filters.q ?? ""} />
          <button type="submit" className="button compact">Buscar</button>
        </form>
        <Link {...filterLink("favoritos", filters.favoritos === "1" ? "" : "1")}
          className={filters.favoritos === "1" ? "button outline selected" : "button outline"} aria-current={filters.favoritos === "1" ? "true" : undefined}>
          <Heart size={17} aria-hidden="true" /> Solo favoritos{favorites.length > 0 ? " (" + favorites.length + ")" : ""}
        </Link>
        <button type="button" className="button outline mobile-filters" onClick={() => setOpen(true)}><SlidersHorizontal size={17} /> Filtros{activeFacets > 0 ? " (" + activeFacets + ")" : ""}</button>
      </div>
      <nav className="category-tabs" aria-label="Filtrar por categoría">
        <Link {...filterLink("categoria", "")} aria-current={filters.categoria ? undefined : "true"}><LayoutGrid size={17} aria-hidden="true" /> Todos</Link>
        {categories.map((category) => <Link key={category.id} {...filterLink("categoria", category.id)}
          aria-current={filters.categoria === category.id ? "true" : undefined}><category.icon size={17} aria-hidden="true" />{category.label}</Link>)}
      </nav>
      <div className="explorer-layout">
        <aside className="filter-panel" aria-label="Filtros del catálogo">
          <div className="filter-heading"><h2 className="sr-only">Filtros</h2><Link {...resetLink}>Restablecer</Link></div>
          <FilterFields key={fieldsKey} filters={filters} interests={interests} onApply={apply} />
        </aside>
        <div>
          {activeFacets > 0 && <div className="active-filters" role="group" aria-label="Filtros activos">
            {facets.filter((key) => filters[key]).map((key) => <button key={key} type="button"
              onClick={() => apply({ [key]: "" })} aria-label={"Quitar filtro " + activeLabels[key]}>
              {activeLabels[key]} <X size={15} aria-hidden="true" /></button>)}
          </div>}
          <div className="result-bar">
            <p aria-live="polite"><strong>{results.length}</strong> {results.length === 1 ? "perfil" : "perfiles"}<span className="result-note"> Valoraciones ilustrativas</span></p>
            <label>Ordenar por <select aria-label="Ordenar por" value={filters.orden ?? ""} onChange={(event) => apply({ orden: event.target.value })}>
              <option value="">Destacados</option><option value="precio-asc">Precio más bajo</option><option value="precio-desc">Precio más alto</option><option value="valoracion">Mejor valoración</option>
            </select></label>
          </div>
          {filters.favoritos === "1" && <AccountLinks />}
          {results.length === 0 ? <section className="empty">
            <SearchX size={32} aria-hidden="true" />
            <h2>{filters.favoritos === "1" && favorites.length === 0 ? "Aún no tienes favoritos" : "No encontramos perfiles"}</h2>
            <p>{filters.favoritos === "1" && favorites.length === 0 ? "Guarda con el corazón los perfiles que quieras volver a consultar." : "Quita algún filtro o prueba con otra búsqueda."}</p>
            <Link {...resetLink} className="button outline">{filters.favoritos === "1" && favorites.length === 0 ? "Explorar perfiles" : "Restablecer filtros"}</Link>
          </section> : <div className="cards-grid results-grid">
            {results.map(({ person, rate }, index) => <ProfileCard key={person.slug} person={person} rate={rate} origin={exploreHref(filters)} eager={index === 0} />)}
          </div>}
        </div>
      </div>
      {open && <Dialog title="Filtrar perfiles" close={() => setOpen(false)}>
        <FilterFields key={fieldsKey} filters={filters} interests={interests} onApply={apply} />
        <button type="button" className="text-button" onClick={() => apply({}, true)}>Restablecer filtros</button>
      </Dialog>}
    </>
  );
}
