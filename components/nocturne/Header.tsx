import { brand, nocturne } from "@/lib/content";

export function Header() {
  return (
    <header className="noc-header">
      <div
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          width: "100%",
          padding: "0 var(--gutter)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <a
          href="#top"
          style={{ display: "flex", alignItems: "center", gap: 11, textDecoration: "none", color: "var(--noc-text)" }}
        >
          <span
            className="pulse-dot"
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              background: "var(--accent)",
              boxShadow: "0 0 14px var(--accent)",
            }}
          />
          <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.01em" }}>
            {brand.name}
            <span style={{ color: "var(--noc-muted-2)", fontWeight: 500 }}>{brand.suffix}</span>
          </span>
        </a>
        <nav style={{ display: "flex", alignItems: "center", gap: 30 }}>
          {nocturne.nav.map((item) => (
            <a key={item.href} href={item.href} className="noc-navlink">
              {item.label}
            </a>
          ))}
          <a href={nocturne.cta.href} className="noc-cta">
            {nocturne.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
