import { nocturne } from "@/lib/content";

function Lane() {
  return (
    <span
      style={{
        display: "inline-flex",
        gap: 48,
        paddingRight: 48,
        fontFamily: "var(--font-mono)",
        fontSize: 13,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: "var(--noc-muted-3)",
        whiteSpace: "nowrap",
      }}
    >
      {nocturne.marquee.map((word, i) => (
        <span key={`${word}-${i}`} style={{ display: "inline-flex", gap: 48 }}>
          <span>{word}</span>
          <span style={{ color: "var(--accent)" }}>✦</span>
        </span>
      ))}
    </span>
  );
}

export function Marquee() {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 3,
        borderTop: "1px solid rgba(236,230,216,0.1)",
        borderBottom: "1px solid rgba(236,230,216,0.1)",
        background: "var(--noc-bg)",
        overflow: "hidden",
        padding: "18px 0",
      }}
    >
      <div className="marquee-track" style={{ display: "flex", width: "max-content", gap: 0 }}>
        <Lane />
        <Lane />
      </div>
    </div>
  );
}
