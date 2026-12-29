import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Explorer } from "@/features/explorer";
import { profiles, interests } from "@/demo/profiles";
import { cities } from "@/domain/config";
import { exploreHref, readFilters } from "@/domain/explore";

export const metadata: Metadata = { title: "Explorar planes" };

export default async function ExplorePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const filters = readFilters((key) => typeof params[key] === "string" ? params[key] : undefined);
  if ("lugar" in params) {
    if (params.lugar === "virtual") filters.modalidad = "virtual";
    else if (cities.some((item) => item.id === params.lugar)) filters.ciudad = params.lugar as string;
    redirect(exploreHref(filters));
  }
  return (
    <section className="wrap inner-page explorer">
      <h1>Explora planes</h1>
      <Explorer people={profiles} interests={interests} referenceTime={new Date().toISOString()} />
    </section>
  );
}
