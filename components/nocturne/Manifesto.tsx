import { nocturne } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

export function Manifesto() {
  const m = nocturne.manifesto;
  return (
    <section
      style={{
        position: "relative",
        zIndex: 3,
        background: "var(--noc-bg)",
        padding: "clamp(96px, 14vw, 200px) var(--gutter)",
      }}
    >
      <Reveal style={{ maxWidth: "62rem", margin: "0 auto", textAlign: "center" }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--accent)",
          }}
        >
          {m.kicker}
        </span>
        <p
          style={{
            margin: "34px 0 0",
            fontFamily: "var(--font-serif)",
            fontWeight: 400,
            fontSize: "clamp(1.7rem, 4.2vw, 3.4rem)",
            lineHeight: 1.28,
            letterSpacing: "-0.01em",
            color: "var(--noc-text)",
            textWrap: "pretty",
          }}
        >
          {m.parts[0]}
          <span style={{ fontStyle: "italic", color: "var(--accent)" }}>{m.parts[1]}</span>
          {m.parts[2]}
        </p>
      </Reveal>
    </section>
  );
}
