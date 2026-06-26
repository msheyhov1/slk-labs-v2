"use client";

import { ACCENTS, COMPOSITIONS, useEdition, type Accent, type Density } from "@/lib/theme";

const ACCENT_KEYS: Accent[] = ["amber", "ember", "steel"];
const DENSITIES: { key: Density; label: string }[] = [
  { key: "sparse", label: "Разр" },
  { key: "standard", label: "Станд" },
  { key: "dense", label: "Плотн" },
];

export function EditionSwitcher() {
  const { edition, setEdition, accent, setAccent, composition, setComposition, density, setDensity, grain, setGrain } =
    useEdition();

  return (
    <div className="switcher" role="group" aria-label="Переключатель редакции и атмосферы">
      <div className="sw-group">
        <span className="sw-label">Редакция</span>
        <button className="sw-btn" aria-pressed={edition === "nocturne"} onClick={() => setEdition("nocturne")}>
          Nocturne
        </button>
        <button className="sw-btn" aria-pressed={edition === "light"} onClick={() => setEdition("light")}>
          Light
        </button>
      </div>

      <span className="sw-divider" aria-hidden />

      {edition === "nocturne" ? (
        <>
          <div className="sw-group">
            <span className="sw-label">Акцент</span>
            {ACCENT_KEYS.map((k) => (
              <button
                key={k}
                className="sw-swatch"
                aria-pressed={accent === k}
                aria-label={ACCENTS[k].label}
                title={ACCENTS[k].label}
                onClick={() => setAccent(k)}
              >
                <span className="sw-dot" style={{ background: ACCENTS[k].accent }} />
              </button>
            ))}
          </div>
          <span className="sw-divider" aria-hidden />
          <div className="sw-group">
            <button className="sw-btn" aria-pressed={grain} onClick={() => setGrain(!grain)}>
              Зерно
            </button>
          </div>
        </>
      ) : (
        <div className="sw-group">
          <span className="sw-label">Композиция</span>
          {COMPOSITIONS.map((label, i) => (
            <button key={label} className="sw-btn" aria-pressed={composition === i} onClick={() => setComposition(i)}>
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      )}

      <span className="sw-divider" aria-hidden />

      <div className="sw-group">
        <span className="sw-label">Плотность</span>
        {DENSITIES.map((d) => (
          <button key={d.key} className="sw-btn" aria-pressed={density === d.key} onClick={() => setDensity(d.key)}>
            {d.label}
          </button>
        ))}
      </div>
    </div>
  );
}
