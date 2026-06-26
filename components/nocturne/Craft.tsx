import { nocturne } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

const mono = (extra: React.CSSProperties = {}): React.CSSProperties => ({
  fontFamily: "var(--font-mono)",
  ...extra,
});

export function Craft() {
  const c = nocturne.craft;
  return (
    <section
      id="craft"
      style={{
        position: "relative",
        zIndex: 3,
        background: "var(--noc-bg)",
        padding: "clamp(64px, 9vw, 120px) var(--gutter)",
        scrollMarginTop: 68,
      }}
    >
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
        <Reveal
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 24,
            marginBottom: 48,
          }}
        >
          <div>
            <span style={mono({ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)" })}>
              {c.kicker}
            </span>
            <h2 style={{ margin: "18px 0 0", fontWeight: 700, fontSize: "clamp(2rem, 4.4vw, 3.6rem)", lineHeight: 1.04, letterSpacing: "-0.02em" }}>
              {c.title}
            </h2>
          </div>
          <p style={{ margin: 0, maxWidth: "28rem", fontSize: "1.0625rem", lineHeight: 1.6, color: "var(--noc-muted-2)" }}>
            {c.lead}
          </p>
        </Reveal>

        <div>
          {c.services.map((s, i) => (
            <Reveal key={s.n} as="div" className="craft-row" delay={i * 0.05}>
              <span style={mono({ fontSize: 14, letterSpacing: "0.04em", color: "var(--accent)" })}>{s.n}</span>
              <h3 style={{ margin: 0, fontWeight: 600, fontSize: "clamp(1.5rem, 3vw, 2.6rem)", lineHeight: 1.05, letterSpacing: "-0.02em", color: "var(--noc-text)" }}>
                {s.title}
              </h3>
              <p
                className="craft-desc"
                style={{ margin: 0, fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(1.05rem, 1.5vw, 1.4rem)", lineHeight: 1.4, color: "var(--noc-muted)" }}
              >
                {s.desc}
              </p>
              <span
                className="craft-tag"
                style={mono({ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--noc-muted-3)", whiteSpace: "nowrap", justifySelf: "end" })}
              >
                {s.tag}
              </span>
            </Reveal>
          ))}
          <div style={{ borderTop: "1px solid var(--noc-line)" }} />
        </div>
      </div>
    </section>
  );
}
