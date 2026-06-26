import { brand, light } from "@/lib/content";

export function Header() {
  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: 64,
        display: "flex",
        alignItems: "center",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        background: "rgba(242,240,233,0.72)",
        borderBottom: "1px solid var(--hairline)",
      }}
    >
      <div
        style={{
          maxWidth: "88rem",
          margin: "0 auto",
          width: "100%",
          padding: "0 clamp(1.25rem, 4vw, 4rem)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "var(--ink)" }}>
          <span
            className="pulse-dot--soft"
            style={{ width: 8, height: 8, borderRadius: 1, background: "var(--signal-ink)", boxShadow: "0 0 8px rgba(11,122,75,0.5)" }}
          />
          <span style={{ fontWeight: 600, fontSize: 17, letterSpacing: "-0.01em" }}>
            {brand.name}
            <span style={{ color: "var(--ink-2)" }}>{brand.suffix}</span>
          </span>
        </a>
        <nav style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {light.nav.map((item) => (
            <a key={item.href} href={item.href} className="lt-navlink">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
