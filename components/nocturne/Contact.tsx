import { brand, nocturne } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

const mono = (extra: React.CSSProperties = {}): React.CSSProperties => ({
  fontFamily: "var(--font-mono)",
  ...extra,
});

export function Contact() {
  const c = nocturne.contact;
  return (
    <footer
      id="contact"
      style={{
        position: "relative",
        zIndex: 3,
        background: "radial-gradient(120% 100% at 80% 0%, #15161a 0%, var(--noc-bg) 58%)",
        padding: "clamp(88px, 12vw, 180px) var(--gutter) 52px",
        scrollMarginTop: 68,
      }}
    >
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
        <Reveal
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "clamp(40px, 6vw, 96px)",
            alignItems: "end",
            paddingBottom: 64,
            borderBottom: "1px solid var(--noc-line)",
          }}
        >
          <div>
            <span style={mono({ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)" })}>
              {c.kicker}
            </span>
            <h2 style={{ margin: "20px 0 0", fontWeight: 700, fontSize: "clamp(2.6rem, 6.5vw, 5.4rem)", lineHeight: 0.98, letterSpacing: "-0.03em" }}>
              {c.titleTop}
              <br />
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400, color: "var(--accent)" }}>
                {c.titleAccent}
              </span>
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <a href={`mailto:${brand.email}`} className="email-pill">
              {brand.email} <span>→</span>
            </a>
            <div style={mono({ display: "flex", flexWrap: "wrap", gap: 22, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--noc-muted-2)" })}>
              <span>TELEGRAM {brand.telegram}</span>
              <span>{brand.base}</span>
            </div>
          </div>
        </Reveal>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, paddingTop: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)", boxShadow: "0 0 12px var(--accent)" }} />
            <span style={mono({ fontSize: 12, letterSpacing: "0.08em", color: "var(--noc-muted-2)" })}>
              {brand.copyright} — {c.footnote}
            </span>
          </div>
          <span style={mono({ fontSize: 12, letterSpacing: "0.08em", color: "var(--noc-muted-2)" })}>{c.stack}</span>
        </div>
      </div>
    </footer>
  );
}
