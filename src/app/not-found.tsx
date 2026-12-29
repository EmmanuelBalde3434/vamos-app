import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="wrap inner-page empty">
      <Compass size={36} aria-hidden="true" />
      <h1>No encontramos esa página</h1>
      <Link className="button" href="/explorar">Volver al explorador</Link>
    </section>
  );
}
