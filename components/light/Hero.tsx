"use client";

import { useRef } from "react";
import { light } from "@/lib/content";
import { useEdition } from "@/lib/theme";
import { ConstellationCanvas } from "@/components/hero/ConstellationCanvas";

const SIGNAL = "#00e08a";
const mono = (extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: "var(--font-mono)", ...extra });

function Readout({ refEl }: { refEl: React.RefObject<HTMLSpanElement | null> }) {
  return (
    <span style={mono({ display: "inline-flex", alignItems: "center", gap: 8, color: SIGNAL })}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: SIGNAL, boxShadow: `0 0 8px ${SIGNAL}` }} />
      {light.hero.readoutLabel} <span ref={refEl}>000</span>
    </span>
  );
}

export function Hero() {
  const { composition, density } = useEdition();
  const readoutRef = useRef<HTMLSpanElement | null>(null);
  const h = light.hero;

  const canvas = (
    <ConstellationCanvas
      mode="light"
      accentHex={SIGNAL}
      density={density}
      readoutRef={readoutRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
    />
  );

  /* — Композиция A: полный экран, тёмный — */
  if (composition === 0) {
    return (
      <section style={{ position: "relative", minHeight: "100vh", background: "var(--ink)", color: "var(--bone)", overflow: "hidden", display: "flex", alignItems: "center" }}>
        {canvas}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 90% at 70% 30%, rgba(0,224,138,0.06), transparent 60%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: "88rem", margin: "0 auto", width: "100%", padding: "120px clamp(1.25rem,4vw,4rem) 96px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, paddingBottom: 28, marginBottom: 40, borderBottom: "1px solid rgba(218,214,204,0.16)" }}>
            <span style={mono({ fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(242,240,233,0.62)" })}>{h.eyebrow}</span>
            <Readout refEl={readoutRef} />
          </div>
          <h1 style={{ margin: 0, maxWidth: "14ch", fontWeight: 600, fontSize: "clamp(2.6rem,7vw,7rem)", lineHeight: 1, letterSpacing: "-0.02em" }}>{h.title}</h1>
          <p style={{ margin: "32px 0 0", maxWidth: "40rem", fontSize: "clamp(1.15rem,1.6vw,1.4rem)", lineHeight: 1.6, color: "rgba(242,240,233,0.72)" }}>{h.lead}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 40 }}>
            <a href={h.primary.href} className="btn-signal">{h.primary.label}</a>
            <a href={h.secondary.href} className="btn-line on-dark">{h.secondary.label}</a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 1, marginTop: 80, border: "1px solid rgba(218,214,204,0.14)", background: "rgba(218,214,204,0.14)" }}>
            {h.stats.map((s) => (
              <div key={s.k} style={{ background: "var(--ink)", padding: "16px 18px" }}>
                <div style={mono({ fontSize: 11, letterSpacing: "0.08em", color: "var(--ink-2)", textTransform: "uppercase" })}>{s.k}</div>
                <div style={mono({ fontSize: 14, marginTop: 6, color: s.accent ? SIGNAL : "var(--bone)" })}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* — Композиция B: сплит — */
  if (composition === 1) {
    return (
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", minHeight: "100vh" }}>
        <div style={{ position: "relative", background: "var(--ink)", overflow: "hidden", minHeight: "62vh" }}>
          {canvas}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(90% 70% at 40% 40%, rgba(0,224,138,0.08), transparent 65%)", pointerEvents: "none" }} />
          <div style={mono({ position: "absolute", top: 96, left: 32, fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(242,240,233,0.55)" })}>УЗЕЛ // ЖИВАЯ СЕТЬ</div>
          <div style={{ position: "absolute", bottom: 32, left: 32, right: 32, display: "flex", justifyContent: "space-between" }}>
            <Readout refEl={readoutRef} />
            <span style={mono({ fontSize: 12, letterSpacing: "0.06em", color: "rgba(242,240,233,0.45)" })}>52.52°N · 13.40°E</span>
          </div>
        </div>
        <div style={{ background: "var(--bone)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "120px clamp(1.5rem,4vw,4.5rem) 80px" }}>
          <span style={mono({ fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--signal-ink)" })}>{h.eyebrow}</span>
          <h1 style={{ margin: "24px 0 0", fontWeight: 600, fontSize: "clamp(2.4rem,4.4vw,4.6rem)", lineHeight: 1.04, letterSpacing: "-0.02em", color: "var(--ink)" }}>{h.title}</h1>
          <p style={{ margin: "28px 0 0", maxWidth: "34rem", fontSize: "clamp(1.1rem,1.5vw,1.35rem)", lineHeight: 1.6, color: "var(--ink-2)" }}>{h.leadSplit}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 36 }}>
            <a href={h.primary.href} className="btn-ink">{h.primary.label}</a>
            <a href={h.secondary.href} className="btn-line on-bone">{h.secondary.label}</a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 44 }}>
            {h.chips.map((chip) => (
              <span key={chip} style={mono({ fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-2)", border: "1px solid var(--hairline)", padding: "7px 11px", borderRadius: 2 })}>{chip}</span>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* — Композиция C: светлый + приборный модуль — */
  return (
    <section style={{ background: "var(--bone)", minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px clamp(1.25rem,4vw,4rem) 80px" }}>
      <div style={{ maxWidth: "88rem", margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "clamp(32px,5vw,72px)", alignItems: "center" }}>
        <div>
          <span style={mono({ fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--signal-ink)" })}>{h.eyebrow}</span>
          <h1 style={{ margin: "24px 0 0", fontWeight: 600, fontSize: "clamp(2.6rem,5.4vw,5.6rem)", lineHeight: 1.02, letterSpacing: "-0.02em", color: "var(--ink)" }}>{h.title}</h1>
          <p style={{ margin: "28px 0 0", maxWidth: "34rem", fontSize: "clamp(1.1rem,1.5vw,1.35rem)", lineHeight: 1.6, color: "var(--ink-2)" }}>{h.lead}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 36 }}>
            <a href={h.primary.href} className="btn-ink">{h.primary.label}</a>
            <a href={h.secondary.href} className="btn-line on-bone">{h.secondary.label}</a>
          </div>
        </div>
        <div style={{ position: "relative", background: "var(--ink)", borderRadius: 3, overflow: "hidden", aspectRatio: "4/5", minHeight: 380, boxShadow: "0 24px 60px rgba(20,23,26,0.18)" }}>
          {canvas}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(90% 70% at 50% 45%, rgba(0,224,138,0.08), transparent 65%)", pointerEvents: "none" }} />
          <div style={mono({ position: "absolute", top: 20, left: 20, right: 20, display: "flex", justifyContent: "space-between", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(242,240,233,0.5)" })}>
            <span>ЖИВАЯ СЕТЬ</span>
            <span style={{ color: SIGNAL, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: SIGNAL, boxShadow: `0 0 8px ${SIGNAL}` }} />LIVE
            </span>
          </div>
          <div style={mono({ position: "absolute", bottom: 20, left: 20, right: 20, display: "flex", justifyContent: "space-between", fontSize: 12, letterSpacing: "0.06em", color: SIGNAL })}>
            <span>{h.readoutLabel} <span ref={readoutRef}>000</span></span>
            <span style={{ color: "rgba(242,240,233,0.4)" }}>60 FPS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
