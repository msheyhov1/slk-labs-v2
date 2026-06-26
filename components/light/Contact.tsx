import { brand, light } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

const mono = (extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: "var(--font-mono)", ...extra });

export function Contact() {
  const c = light.contact;
  return (
    <footer id="contact" style={{ background: "var(--bone)", padding: "clamp(72px,10vw,128px) clamp(1.25rem,4vw,4rem) 48px", scrollMarginTop: 64 }}>
      <div style={{ maxWidth: "88rem", margin: "0 auto" }}>
        <Reveal style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "clamp(40px,6vw,96px)", alignItems: "end", paddingBottom: 64, borderBottom: "1px solid var(--hairline)" }}>
          <div>
            <span style={mono({ fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--signal-ink)" })}>{c.kicker}</span>
            <h2 style={{ margin: "18px 0 0", fontWeight: 600, fontSize: "clamp(2.2rem,5vw,4.2rem)", lineHeight: 1.02, letterSpacing: "-0.02em", color: "var(--ink)" }}>
              {c.titleTop}
              <br />
              {c.titleBottom}
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <a href={`mailto:${brand.email}`} className="lt-email">
              {brand.email} <span style={{ color: "#00e08a" }}>→</span>
            </a>
            <div style={mono({ display: "flex", flexWrap: "wrap", gap: 20, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-2)" })}>
              <span>TELEGRAM {brand.telegram}</span>
              <span>{brand.base}</span>
            </div>
          </div>
        </Reveal>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, paddingTop: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="pulse-dot--soft" style={{ width: 8, height: 8, borderRadius: 1, background: "var(--signal-ink)" }} />
            <span style={mono({ fontSize: 12, letterSpacing: "0.06em", color: "var(--ink-2)" })}>{brand.copyright} — {c.footnote}</span>
          </div>
          <span style={mono({ fontSize: 12, letterSpacing: "0.06em", color: "var(--ink-2)" })}>{c.stack}</span>
        </div>
      </div>
    </footer>
  );
}
