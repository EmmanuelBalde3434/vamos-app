import Image from "next/image";
import { LockKeyhole } from "lucide-react";
import type { Profile } from "@/domain/types";

export function Avatar({ person }: { person: Profile }) {
  return <span className="person-avatar" aria-hidden="true">
    {person.privacy === "publica" && person.photos[0] ?
      <Image src={person.photos[0].src} alt="" width={52} height={52} /> : <LockKeyhole size={18} />}
  </span>;
}
