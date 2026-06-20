export default function Pagination({ page, setPage, totalPages }) {
  const handlePrev = () => { if (page > 1) { setPage(page - 1); window.scrollTo({ top: 0, behavior: "smooth" }); } };
  const handleNext = () => { if (page < totalPages) { setPage(page + 1); window.scrollTo({ top: 0, behavior: "smooth" }); } };

  const base = {
    padding: "10px 24px", borderRadius: "8px", border: "1px solid var(--border)",
    fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 600, cursor: "pointer",
    transition: "all 0.15s ease", background: "var(--bg-card)", color: "var(--text-primary)",
  };
  const disabled = { ...base, opacity: 0.3, cursor: "not-allowed", color: "var(--border)" };

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginTop: "48px" }}>
      <button onClick={handlePrev} disabled={page === 1} style={page === 1 ? disabled : base}>
        ← Previous
      </button>
      <div style={{
        padding: "8px 20px", borderRadius: "8px", background: "var(--gold)",
        color: "#0a0f1e", fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "18px", letterSpacing: "1px", minWidth: "80px", textAlign: "center",
      }}>
        {page} / {totalPages}
      </div>
      <button onClick={handleNext} disabled={page >= totalPages} style={page >= totalPages ? disabled : base}>
        Next →
      </button>
    </div>
  );
}