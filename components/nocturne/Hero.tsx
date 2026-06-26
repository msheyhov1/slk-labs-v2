"use client";

import { useRef } from "react";
import { brand, nocturne } from "@/lib/content";
import { useEdition } from "@/lib/theme";
import { asset } from "@/lib/asset";
import { ConstellationCanvas } from "@/components/hero/ConstellationCanvas";

const mono = (extra: React.CSSProperties = {}): React.CSSProperties => ({
  fontFamily: "var(--font-mono)",
  ...extra,
});

export function Hero() {
  const { accentHex, density } = useEdition();
  const readoutRef = useRef<HTMLSpanElement | null>(null);
  const h = nocturne.hero;

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
        alignItems: "stretch",
      }}
    >
      {/* текстовая панель */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "120px clamp(1.5rem, 4.5vw, 5rem) 88px",
          background: "radial-gradient(130% 120% at 0% 60%, var(--noc-panel) 0%, var(--noc-bg) 62%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 40 }}>
          <span style={mono({ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)" })}>
            {h.eyebrow}
          </span>
          <span style={{ height: 1, width: 38, background: "rgba(236,230,216,0.28)" }} />
          <span style={mono({ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--noc-muted-2)" })}>
            {h.eyebrowSub}
          </span>
        </div>

        <h1 style={{ margin: 0, fontWeight: 700, fontSize: "clamp(3.4rem, 8.5vw, 8rem)", lineHeight: 0.92, letterSpacing: "-0.03em" }}>
          {h.titleTop}
          <br />
          <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400, letterSpacing: "-0.01em", color: "var(--noc-text-2)" }}>
            {h.titleAccent}
          </span>
        </h1>

        <p style={{ margin: "36px 0 0", maxWidth: "34rem", fontSize: "clamp(1.1rem, 1.5vw, 1.35rem)", lineHeight: 1.6, color: "var(--noc-muted)" }}>
          {h.lead}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 42 }}>
          <a href={h.primary.href} className="btn-amber">
            {h.primary.label}
          </a>
          <a href={h.secondary.href} className="btn-ghost">
            {h.secondary.label}
          </a>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 28,
            marginTop: 64,
            paddingTop: 26,
            borderTop: "1px solid var(--noc-line)",
          }}
        >
          {h.stats.map((s) => (
            <div key={s.k}>
              <div style={mono({ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--noc-muted-3)" })}>
                {s.k}
              </div>
              <div style={mono({ fontSize: 13, marginTop: 5, color: s.accent ? "var(--accent)" : "var(--noc-text)" })}>
                {s.v}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* фото-панель + созвездие */}
      <div style={{ position: "relative", minHeight: "48vh", overflow: "hidden", background: "var(--noc-bg-3)" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url('${asset("/assets/hero.jpg")}')`,
            backgroundSize: "cover",
            backgroundPosition: "60% center",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, var(--noc-bg) 0%, rgba(11,13,16,0.25) 22%, rgba(11,13,16,0) 45%), linear-gradient(0deg, rgba(11,13,16,0.55), rgba(11,13,16,0) 40%)",
          }}
        />
        <ConstellationCanvas
          mode="nocturne"
          accentHex={accentHex}
          density={density}
          readoutRef={readoutRef}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", mixBlendMode: "screen", pointerEvents: "auto" }}
        />
        <div
          style={mono({
            position: "absolute",
            top: 96,
            right: "clamp(1.25rem, 3vw, 3rem)",
            fontSize: 11,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(236,230,216,0.7)",
            textAlign: "right",
            lineHeight: 1.9,
          })}
        >
          {brand.coords}
          <br />
          <span style={{ color: "var(--accent)" }}>{h.note}</span>
        </div>
        <div
          style={mono({
            position: "absolute",
            bottom: "clamp(1.25rem, 3vw, 2.5rem)",
            right: "clamp(1.25rem, 3vw, 3rem)",
            display: "flex",
            alignItems: "center",
            gap: 9,
            fontSize: 12,
            letterSpacing: "0.1em",
            color: "var(--accent)",
          })}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", boxShadow: "0 0 10px var(--accent)" }} />
          {h.readoutLabel} <span ref={readoutRef}>000</span>
        </div>
      </div>
    </section>
  );
}
