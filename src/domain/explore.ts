import { timesFor } from "./booking";
import { categories, cityName } from "./config";
import type { Profile, Service } from "./types";

export type Rate = Service["options"][number] & { service: Service };

export function startingRate(options: Rate[]) {
  return options.reduce((lowest, option) => option.price < lowest.price ? option : lowest);
}

export const filterKeys = ["q", "ciudad", "categoria", "modalidad", "fecha", "min", "max", "interes", "orden", "favoritos"] as const;
export type FilterKey = (typeof filterKeys)[number];
export type Filters = Partial<Record<FilterKey, string>>;

const normalize = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function readFilters(get: (name: FilterKey) => string | null | undefined): Filters {
  return Object.fromEntries(filterKeys.map((name) => [name, get(name)?.trim()]).filter(([, value]) => value));
}

export function exploreHref(filters: Filters) {
  const query = new URLSearchParams();
  for (const key of filterKeys) if (filters[key]) query.set(key, filters[key]);
  return query.size ? "/explorar?" + query : "/explorar";
}

function priceFilter(value?: string) {
  return value && /^\d{1,7}$/.test(value) ? Number(value) : undefined;
}

export function explore(profiles: Profile[], filters: Filters, favorites: string[], now = new Date()) {
  const query = normalize(filters.q ?? "");
  const minimum = priceFilter(filters.min);
  const maximum = priceFilter(filters.max);

  const results = profiles.flatMap((person) => {
    if (filters.favoritos === "1" && !favorites.includes(person.slug)) return [];
    if (filters.ciudad && filters.ciudad !== person.city) return [];
    if (filters.interes && !person.interests.includes(filters.interes)) return [];

    const options = person.services.flatMap((service) => {
      if (filters.categoria && filters.categoria !== service.category) return [];
      if (filters.modalidad && filters.modalidad !== service.mode) return [];
      const searchable = normalize([person.name, cityName(person.city), person.intro, ...person.interests, service.name,
        categories.find((category) => category.id === service.category)?.label ?? ""].join(" "));
      if (query && !query.split(/\s+/).every((word) => searchable.includes(word))) return [];
      return service.options.filter(({ price, minutes }) =>
        (minimum === undefined || price >= minimum) && (maximum === undefined || price <= maximum) &&
        (!filters.fecha || timesFor(person, filters.fecha, minutes, now).length > 0),
      ).map((rate) => ({ ...rate, service }));
    });
    return options.length ? [{ person, rate: startingRate(options) }] : [];
  });

  switch (filters.orden) {
    case "precio-asc": return results.sort((a, b) => a.rate.price - b.rate.price);
    case "precio-desc": return results.sort((a, b) => b.rate.price - a.rate.price);
    case "valoracion": return results.sort((a, b) => (b.person.rating ?? 0) - (a.person.rating ?? 0));
    default: return results;
  }
}
