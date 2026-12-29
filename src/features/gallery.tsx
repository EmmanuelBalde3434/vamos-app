"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Images } from "lucide-react";
import { Dialog } from "@/components/dialog";
import { PrivacyVisual } from "@/components/profile-card";
import type { Profile } from "@/domain/types";

export function Gallery({ person }: { person: Pick<Profile, "name" | "photos" | "privacy"> }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const main = person.photos[0];
  const active = person.photos[index];
  return (
    <>
      <div className="profile-gallery">
        {main ? <Image src={main.src} alt={main.alt} fill sizes="(max-width: 760px) 94vw, 420px" preload /> : <PrivacyVisual privacy={person.privacy} />}
        {main && <button type="button" className="button outline compact gallery-trigger" onClick={() => { setIndex(0); setOpen(true); }}>
          <Images size={17} /> {person.photos.length > 1 ? "Ver galería" : "Ver foto"}
        </button>}
      </div>
      {open && active && <Dialog title={"Galería de " + person.name} close={() => setOpen(false)}>
        <div className="gallery-full"><Image src={active.src} alt={active.alt} fill sizes="(max-width: 650px) 90vw, 530px" /></div>
        {person.photos.length > 1 && <div className="gallery-controls">
          <button type="button" className="icon-button" aria-label="Foto anterior" onClick={() => setIndex((index + person.photos.length - 1) % person.photos.length)}><ArrowLeft size={20} /></button>
          <span aria-live="polite">Foto {index + 1} de {person.photos.length}</span>
          <button type="button" className="icon-button" aria-label="Foto siguiente" onClick={() => setIndex((index + 1) % person.photos.length)}><ArrowRight size={20} /></button>
        </div>}
      </Dialog>}
    </>
  );
}
