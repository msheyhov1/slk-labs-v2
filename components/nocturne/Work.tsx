import { nocturne } from "@/lib/content";
import { asset } from "@/lib/asset";
import { Reveal } from "@/components/ui/Reveal";

const mono = (extra: React.CSSProperties = {}): React.CSSProperties => ({
  fontFamily: "var(--font-mono)",
  ...extra,
});

export function Work() {
  const w = nocturne.work;
  return (
    <section
      id="work"
      style={{
        position: "relative",
        zIndex: 3,
        background: "var(--noc-bg-2)",
        padding: "clamp(72px, 10vw, 140px) var(--gutter)",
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
            paddingBottom: 36,
            borderBottom: "1px solid rgba(236,230,216,0.14)",
          }}
        >
          <div>
            <span style={mono({ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)" })}>
              {w.kicker}
            </span>
            <h2 style={{ margin: "18px 0 0", fontWeight: 700, fontSize: "clamp(2rem, 4.4vw, 3.6rem)", lineHeight: 1.04, letterSpacing: "-0.02em" }}>
              {w.title}
            </h2>
          </div>
          <span style={mono({ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--noc-muted-3)" })}>
            {w.meta}
          </span>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "clamp(14px, 1.6vw, 22px)",
            marginTop: "clamp(24px, 3vw, 40px)",
          }}
        >
          {w.cases.map((c, i) => (
            <Reveal key={c.idx} as="a" delay={(i % 3) * 0.06} className="case-card">
              <div className="case-img" style={{ backgroundImage: `url('${asset(c.bg)}')` }} />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(0deg, rgba(6,7,10,0.92) 0%, rgba(6,7,10,0.15) 48%, rgba(6,7,10,0.32) 100%)",
                }}
              />
              <div className="case-glow" />
              <div
                style={mono({
                  position: "absolute",
                  top: 18,
                  left: 18,
                  right: 18,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(236,230,216,0.78)",
                })}
              >
                <span>{c.idx}</span>
                <span style={{ color: "var(--accent)" }}>{c.stack}</span>
              </div>
              <div style={{ position: "absolute", left: 20, right: 20, bottom: 20 }}>
                <h3 style={{ margin: 0, fontWeight: 600, fontSize: "clamp(1.45rem, 2vw, 1.85rem)", letterSpacing: "-0.01em", color: "#f4efe3" }}>
                  {c.title}
                </h3>
                <p style={{ margin: "7px 0 0", fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.02rem", lineHeight: 1.35, color: "#b7b1a4" }}>
                  {c.sub}
                </p>
                <div
                  style={mono({
                    display: "flex",
                    gap: 14,
                    marginTop: 14,
                    paddingTop: 13,
                    borderTop: "1px solid rgba(236,230,216,0.16)",
                    fontSize: 11,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "rgba(236,230,216,0.6)",
                  })}
                >
                  <span>{c.type}</span>
                  <span>{c.year}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
