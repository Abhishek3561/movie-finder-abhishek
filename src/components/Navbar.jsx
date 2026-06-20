import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(10, 15, 30, 0.85)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      borderBottom: "1px solid var(--border)",
    }}>
      <div style={{
        maxWidth: "1280px", margin: "0 auto", padding: "0 20px",
        height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>

        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{
            width: "32px", height: "32px", background: "var(--gold)", borderRadius: "8px",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
          }}>🎬</span>
          <span style={{
            fontFamily: "'Bebas Neue', sans-serif", fontSize: "24px",
            letterSpacing: "2px", color: "var(--text-primary)",
          }}>MovieFinder</span>
        </Link>

        <div style={{ display: "flex", gap: "4px" }}>
          <Link href="/" style={{
            padding: "8px 16px", borderRadius: "6px", color: "var(--text-muted)",
            textDecoration: "none", fontSize: "14px", fontWeight: 500,
          }}>Browse</Link>
          <Link href="/favorites" style={{
            padding: "8px 16px", borderRadius: "6px", color: "var(--gold)",
            textDecoration: "none", fontSize: "14px", fontWeight: 600,
            border: "1px solid var(--gold-dim)",
          }}>♥ Favorites</Link>
        </div>

      </div>
    </nav>
  );
}