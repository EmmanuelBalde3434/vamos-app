"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ChevronDown, LogOut, RotateCcw, UserRound } from "lucide-react";
import { accounts, setJourney, useJourney, useProfile } from "@/demo/account";
import { accountHref } from "@/domain/access";
import { Dialog } from "./dialog";

export function AccountLinks({ origin, inMenu = false, onNavigate }: { origin?: string; inMenu?: boolean; onNavigate?: () => void }) {
  const path = usePathname();
  const search = useSearchParams();
  const source = origin ?? path + (search.size ? "?" + search.toString() : "");
  const session = useJourney();
  const profile = useProfile();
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
        <UserRound size={17} aria-hidden="true" />Mi cuenta<ChevronDown size={15} aria-hidden="true" />
      </button>
      {open && <Dialog title="Mi cuenta" close={() => setOpen(false)}>
        <p>{profile?.name ?? accounts[session].name} · {accounts[session].label} de ejemplo</p>
        <div className="account-shortcuts">
          <Link href="/mi-cuenta" onClick={() => { setOpen(false); onNavigate?.(); }}>Mi perfil</Link>
          <Link href="/mi-cuenta?seccion=configuracion" onClick={() => { setOpen(false); onNavigate?.(); }}>Configuración</Link>
          <Link href="/mi-cuenta?seccion=privacidad" onClick={() => { setOpen(false); onNavigate?.(); }}>Privacidad</Link>
          <Link href="/mi-cuenta?seccion=seguridad" onClick={() => { setOpen(false); onNavigate?.(); }}>Seguridad</Link>
        </div>
        <p className="muted">Tus favoritos, mensajes y solicitudes se quedan en este navegador al salir.</p>
        <Link className="text-button" href={accountHref("registro", source)} onClick={() => {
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
