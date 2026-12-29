"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ChevronDown, LogOut, RotateCcw, UserRound } from "lucide-react";
import { accounts, setJourney, useJourney } from "@/demo/account";
import { accountHref } from "@/domain/access";
import { Dialog } from "./dialog";

export function AccountLinks({ origin, inMenu = false, onNavigate }: { origin?: string; inMenu?: boolean; onNavigate?: () => void }) {
  const path = usePathname();
  const search = useSearchParams();
  const source = origin ?? path + (search.size ? "?" + search.toString() : "");
  const session = useJourney();
  const [open, setOpen] = useState(false);
  if (!session) return (
    <div className={inMenu ? "nav-actions" : "demo-access"}>
      <Link className="text-button" href={accountHref("iniciar-sesion", source)} onClick={onNavigate}>Iniciar sesión</Link>
      <Link className={inMenu ? "button compact" : "text-button"} href={accountHref("registro", source)} onClick={onNavigate}>Crear cuenta</Link>
    </div>
  );
  if (!inMenu) return null;
  return (
    <div className="nav-actions">
      <button className="button compact outline" type="button" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <UserRound size={17} aria-hidden="true" />Demo · {accounts[session].label}<ChevronDown size={15} aria-hidden="true" />
      </button>
      {open && <Dialog title="Tu sesión de demostración" close={() => setOpen(false)}>
        <p>Estás explorando como {accounts[session].label.toLowerCase()}. Esta demo no concede permisos ni verifica tu identidad.</p>
        <p className="muted">Puedes probar otra modalidad. Los favoritos, mensajes y planes de prueba se comparten en este navegador y se conservan al salir.</p>
        <Link className="button" href={accountHref("registro", source)} onClick={() => {
          setJourney(null);
          setOpen(false);
          onNavigate?.();
        }}><RotateCcw size={17} aria-hidden="true" />Reiniciar recorrido</Link>
        <button className="text-button" type="button" onClick={() => {
          setOpen(false);
          setJourney(null);
          onNavigate?.();
        }}><LogOut size={17} aria-hidden="true" />Cerrar sesión</button>
      </Dialog>}
    </div>
  );
}
