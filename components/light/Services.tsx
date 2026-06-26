import { light } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

const mono = (extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: "var(--font-mono)", ...extra });

export function Services() {
  const s = light.services;
  return (
    <section id="services" style={{ background: "var(--bone)", padding: "clamp(72px,10vw,128px) clamp(1.25rem,4vw,4rem)", scrollMarginTop: 64 }}>
      <div style={{ maxWidth: "88rem", margin: "0 auto" }}>
        <Reveal style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24, paddingBottom: 32, borderBottom: "1px solid var(--hairline)" }}>
          <div>
            <span style={mono({ fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--signal-ink)" })}>{s.kicker}</span>
            <h2 style={{ margin: "18px 0 0", fontWeight: 600, fontSize: "clamp(1.85rem,3.4vw,2.9rem)", lineHeight: 1.08, letterSpacing: "-0.01em", color: "var(--ink)" }}>{s.title}</h2>
          </div>
          <p style={{ margin: 0, maxWidth: "30rem", fontSize: "1.0625rem", lineHeight: 1.6, color: "var(--ink-2)" }}>{s.lead}</p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 1, marginTop: 1, background: "var(--hairline)", border: "1px solid var(--hairline)" }}>
          {s.items.map((item, i) => (
            <Reveal key={item.n} as="div" className="lt-service" delay={i * 0.05} style={{ padding: "clamp(28px,3vw,40px)", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={mono({ fontSize: 13, letterSpacing: "0.06em", color: "var(--ink-2)" })}>{item.n}</span>
                <span style={{ width: 7, height: 7, borderRadius: 1, background: "var(--signal-ink)" }} />
              </div>
              <h3 style={{ margin: 0, fontWeight: 600, fontSize: "1.4rem", lineHeight: 1.15, letterSpacing: "-0.01em", color: "var(--ink)" }}>{item.title}</h3>
              <p style={{ margin: 0, fontSize: "1.0625rem", lineHeight: 1.6, color: "var(--ink-2)", flex: 1 }}>{item.desc}</p>
              <div style={mono({ fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--signal-ink)", paddingTop: 16, borderTop: "1px solid var(--hairline)" })}>{item.tag}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
