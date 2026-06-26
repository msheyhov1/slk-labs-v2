import { light } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

const mono = (extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: "var(--font-mono)", ...extra });

export function Cases() {
  const c = light.cases;
  return (
    <section id="cases" style={{ background: "var(--ink)", color: "var(--bone)", padding: "clamp(72px,10vw,128px) clamp(1.25rem,4vw,4rem)", scrollMarginTop: 64 }}>
      <div style={{ maxWidth: "88rem", margin: "0 auto" }}>
        <Reveal style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24, paddingBottom: 32, borderBottom: "1px solid rgba(218,214,204,0.16)" }}>
          <div>
            <span style={mono({ fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "#00e08a" })}>{c.kicker}</span>
            <h2 style={{ margin: "18px 0 0", fontWeight: 600, fontSize: "clamp(1.85rem,3.4vw,2.9rem)", lineHeight: 1.08, letterSpacing: "-0.01em", color: "var(--bone)" }}>{c.title}</h2>
          </div>
          <span style={mono({ fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", color: "rgba(242,240,233,0.5)" })}>{c.meta}</span>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 1, marginTop: 1, background: "rgba(218,214,204,0.14)", border: "1px solid rgba(218,214,204,0.14)" }}>
          {c.items.map((item, i) => (
            <Reveal key={item.idx} as="a" delay={(i % 2) * 0.06} className="lt-case">
              <div
                style={{
                  position: "relative",
                  aspectRatio: "16/10",
                  overflow: "hidden",
                  background: "#0f1215",
                  backgroundImage: "repeating-linear-gradient(135deg, rgba(242,240,233,0.05) 0, rgba(242,240,233,0.05) 1px, transparent 1px, transparent 11px)",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: 18,
                }}
              >
                <div style={mono({ position: "absolute", top: 18, left: 18, fontSize: 12, letterSpacing: "0.06em", color: "#00e08a" })}>{item.idx}</div>
                <div style={mono({ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(242,240,233,0.4)" })}>[ ПРЕВЬЮ ПРОЕКТА ]</div>
              </div>
              <div style={{ padding: "24px clamp(20px,2.4vw,28px) 28px" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                  <h3 style={{ margin: 0, fontWeight: 600, fontSize: "1.5rem", letterSpacing: "-0.01em", color: "var(--bone)" }}>{item.title}</h3>
                  <span style={{ fontSize: "1rem", color: "var(--ink-2)" }}>{item.sub}</span>
                </div>
                <div style={mono({ display: "flex", gap: 18, marginTop: 18, paddingTop: 16, borderTop: "1px solid rgba(218,214,204,0.14)", fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", color: "rgba(242,240,233,0.55)" })}>
                  <span>{item.type}</span>
                  <span>{item.year}</span>
                  <span style={{ color: "#00e08a" }}>{item.stack}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
