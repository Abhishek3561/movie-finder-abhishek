"use client";

export default function SearchBar({ query, setQuery }) {
  return (
    <div style={{ position: "relative", maxWidth: "640px", margin: "0 auto" }}>
      <span style={{
        position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)",
        fontSize: "18px", pointerEvents: "none", color: "var(--text-muted)",
      }}>🔍</span>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a movie…"
        style={{
          width: "100%", background: "var(--bg-card)", border: "1px solid var(--border)",
          borderRadius: "10px", padding: "14px 16px 14px 48px",
          fontSize: "15px", color: "var(--text-primary)", outline: "none",
          fontFamily: "'Inter', sans-serif",
          transition: "border-color 0.15s ease, box-shadow 0.15s ease",
        }}
        onFocus={e => {
          e.currentTarget.style.borderColor = "var(--gold-dim)";
          e.currentTarget.style.boxShadow = "0 0 0 3px rgba(245,200,66,0.1)";
        }}
        onBlur={e => {
          e.currentTarget.style.borderColor = "var(--border)";
          e.currentTarget.style.boxShadow = "none";
        }}
      />

      {query && (
        <button
          onClick={() => setQuery("")}
          style={{
            position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
            background: "none", border: "none", cursor: "pointer",
            color: "var(--text-muted)", fontSize: "18px", padding: "4px", lineHeight: 1,
          }}
          aria-label="Clear search"
        >✕</button>
      )}
    </div>
  );
}