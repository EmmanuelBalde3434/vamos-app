"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { AccountLinks } from "./account-links";
import { Wordmark } from "./wordmark";

const navigation = [
  { label: "Explorar", href: "/explorar" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Seguridad", href: "/#seguridad" },
  { label: "Conviértete en acompañante", href: "/#acompanantes" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="wrap header-inner">
        <Wordmark />
        <button ref={menuButton} className="icon-button menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation"
          aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav id="site-navigation" aria-label="Navegación principal" className={open ? "site-nav open" : "site-nav"}>
          <div className="nav-links">
            {navigation.map(({ label, href }) => <Link key={href} href={href} onClick={() => setOpen(false)}
              aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
          </div>
          <AccountLinks inMenu onNavigate={() => setOpen(false)} />
        </nav>
      </div>
    </header>
  );
}
