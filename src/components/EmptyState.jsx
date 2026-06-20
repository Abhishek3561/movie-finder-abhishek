export default function EmptyState({ query }) {
  return (
    <div style={{ textAlign: "center", padding: "80px 20px" }}>
      <p style={{
        fontFamily: "'Bebas Neue', sans-serif", fontSize: "56px",
        color: "var(--border)", letterSpacing: "2px", marginBottom: "12px",
      }}>No results</p>
      <p style={{ color: "var(--text-muted)", fontSize: "15px", maxWidth: "400px", margin: "0 auto" }}>
        {query ? `No movies found for "${query}". Try a different title.` : "No movies to show."}
      </p>
    </div>
  );
}