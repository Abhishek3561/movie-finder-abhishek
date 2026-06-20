export default function ErrorState({ message }) {
  return (
    <div style={{ textAlign: "center", padding: "80px 20px" }}>
      <p style={{
        fontFamily: "'Bebas Neue', sans-serif", fontSize: "56px",
        color: "var(--red)", letterSpacing: "2px", marginBottom: "12px",
      }}>Something broke</p>
      <p style={{ color: "var(--text-muted)", fontSize: "15px", maxWidth: "400px", margin: "0 auto" }}>
        {message || "Failed to load movies. Check your connection and try again."}
      </p>
    </div>
  );
}