"use client";

import { useEdition } from "@/lib/theme";
import { asset } from "@/lib/asset";

/* Зерно поверх сцены — тонкий кинематографичный слой (Nocturne). */
export function Grain() {
  const { grain } = useEdition();
  if (!grain) return null;
  return (
    <div
      aria-hidden
      className="grain"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 55,
        pointerEvents: "none",
        backgroundImage: `url('${asset("/assets/grain.png")}')`,
        backgroundSize: "180px 180px",
        opacity: 0.05,
        mixBlendMode: "overlay",
      }}
    />
  );
}
