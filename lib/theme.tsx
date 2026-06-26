"use client";

/* ============================================================
   EditionProvider — управляет «редакцией» и атмосферой.
   Реализует «все 3»: Nocturne (дефолт) + Light с 3 композициями.
   Акцент Nocturne пишется в CSS-переменные на <html>.
   ============================================================ */

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Edition = "nocturne" | "light";
export type Accent = "amber" | "ember" | "steel";
export type Density = "sparse" | "standard" | "dense";

export const ACCENTS: Record<Accent, { label: string; accent: string; glow: string; rgb: string }> = {
  amber: { label: "Амбер", accent: "#e9a23b", glow: "#fbc56a", rgb: "233, 162, 59" },
  ember: { label: "Эмбер-ред", accent: "#d34b2a", glow: "#f0663e", rgb: "211, 75, 42" },
  steel: { label: "Сталь", accent: "#7fa8b8", glow: "#a9cedb", rgb: "127, 168, 184" },
};

export const COMPOSITIONS = ["Полный экран", "Сплит", "Светлый"] as const;

type EditionState = {
  edition: Edition;
  setEdition: (e: Edition) => void;
  accent: Accent;
  setAccent: (a: Accent) => void;
  composition: number; // 0..2 — герой Light-редакции
  setComposition: (i: number) => void;
  density: Density;
  setDensity: (d: Density) => void;
  grain: boolean;
  setGrain: (v: boolean) => void;
  accentHex: string;
};

const Ctx = createContext<EditionState | null>(null);

export function EditionProvider({ children }: { children: ReactNode }) {
  const [edition, setEdition] = useState<Edition>("nocturne");
  const [accent, setAccent] = useState<Accent>("amber");
  const [composition, setComposition] = useState(0);
  const [density, setDensity] = useState<Density>("standard");
  const [grain, setGrain] = useState(true);

  // редакция → data-атрибут на <body> (управляет фоном/выделением/reveal)
  useEffect(() => {
    document.body.dataset.edition = edition;
  }, [edition]);

  // акцент → CSS-переменные на <html>
  useEffect(() => {
    const c = ACCENTS[accent];
    const root = document.documentElement;
    root.style.setProperty("--accent", c.accent);
    root.style.setProperty("--accent-glow", c.glow);
    root.style.setProperty("--accent-rgb", c.rgb);
  }, [accent]);

  const value = useMemo<EditionState>(
    () => ({
      edition,
      setEdition,
      accent,
      setAccent,
      composition,
      setComposition,
      density,
      setDensity,
      grain,
      setGrain,
      accentHex: ACCENTS[accent].accent,
    }),
    [edition, accent, composition, density, grain],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useEdition(): EditionState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useEdition must be used within EditionProvider");
  return ctx;
}
