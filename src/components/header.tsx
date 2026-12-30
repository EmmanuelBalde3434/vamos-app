"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { CalendarDays, Compass, Heart, Menu, MessagesSquare, UserRound, X } from "lucide-react";
import { useRef, useState } from "react";
import { AccountLinks } from "./account-links";
import { Wordmark } from "./wordmark";

const sections = [
  { label: "Explorar", href: "/explorar", icon: Compass },
  { label: "Favoritos", href: "/explorar?favoritos=1", icon: Heart },
  { label: "Mis reservaciones", short: "Reservas", href: "/reservaciones", icon: CalendarDays },
  { label: "Mensajes", href: "/mensajes", icon: MessagesSquare },
  { label: "Mi cuenta", short: "Perfil", href: "/mi-cuenta", icon: UserRound },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const query = useSearchParams();
  const active = path === "/explorar" && query.get("favoritos") === "1" ? "/explorar?favoritos=1" : path;
  const close = () => setOpen(false);

  function links(mobile: boolean) {
    return sections.slice(0, mobile ? 5 : 4).map(({ href, label, icon: Icon, short }) =>
      <Link key={href} href={href} onClick={close} aria-current={href === active ? "page" : undefined}>
        <Icon size={mobile ? 21 : 17} aria-hidden="true" />{mobile && short ? short : label}
      </Link>);
  }
  return <>
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open && !document.querySelector("dialog[open]")) {
        close();
        menuButton.current?.focus();
      }
    }} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <div className="wrap header-inner">
        <Wordmark />
        <button ref={menuButton} className="icon-button menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation"
          aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav id="site-navigation" aria-label="Navegación principal" className={open ? "site-nav open" : "site-nav"}>
          <div className="nav-links desktop-links">{links(false)}</div>
          <div className="nav-links support-links">
            <Link href="/#como-funciona" onClick={close}>Cómo funciona</Link>
            <Link href="/#seguridad" onClick={close}>Seguridad</Link>
            <Link href="/#acompanantes" onClick={close}>Ofrecer compañía</Link>
            <Link href="/#preguntas" onClick={close}>Preguntas frecuentes</Link>
          </div>
          <AccountLinks inMenu onNavigate={close} />
        </nav>
      </div>
    </header>
    <nav aria-label="Navegación móvil" className="bottom-bar">{links(true)}</nav>
  </>;
}
