import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HostCta() {
  return <Link className="button" href="/registro?tipo=acompanante">Quiero ofrecer compañía <ArrowRight size={17} aria-hidden="true" /></Link>;
}
