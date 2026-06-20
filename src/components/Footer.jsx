export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "28px 20px", textAlign: "center" }}>
      <p style={{ fontSize: "13px", color: "var(--text-muted)", letterSpacing: "0.3px" }}>
        Built for Jeevan — Abhishek Tyagi
      </p>
      <p style={{ fontSize: "11px", color: "var(--border)", marginTop: "6px" }}>
        Powered by TMDB
      </p>
    </footer>
  );
}