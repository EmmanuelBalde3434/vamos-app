"use client";

import { Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { updateDemo, useDemoState } from "@/demo/local-state";

export function Favorite({ slug, name }: { slug: string; name: string }) {
  const active = useDemoState().favorites.includes(slug);
  const reduced = useReducedMotion();
  return (
    <motion.button type="button" className="icon-button favorite" tabIndex={0} aria-pressed={active} aria-label={name + " en favoritos"}
      whileTap={reduced === false ? { scale: 0.86 } : undefined}
      onClick={() => updateDemo((state) => ({
        ...state, favorites: state.favorites.includes(slug) ? state.favorites.filter((item) => item !== slug) : [...state.favorites, slug],
      }))}>
      <Heart size={20} fill={active ? "currentColor" : "none"} aria-hidden="true" />
    </motion.button>
  );
}
