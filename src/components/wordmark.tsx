import Link from "next/link";

export function Wordmark({ href = "/", label = "¿Vamos?, inicio" }: { href?: string; label?: string }) {
  return <Link href={href} className="wordmark" aria-label={label}><span>¿</span>Vamos<span>?</span></Link>;
}
