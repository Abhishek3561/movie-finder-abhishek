export default function Loading() {
  return (
    <>
      <div className="movie-grid" style={{ marginTop: "32px" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} style={{
            background: "var(--bg-card)", borderRadius: "10px",
            overflow: "hidden", border: "1px solid var(--border)",
          }}>
            <div className="shimmer" style={{ height: "280px" }} />
            <div style={{ padding: "14px" }}>
              <div className="shimmer" style={{ height: "14px", borderRadius: "4px", marginBottom: "8px", width: "80%" }} />
              <div className="shimmer" style={{ height: "12px", borderRadius: "4px", width: "40%" }} />
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .shimmer {
          background: linear-gradient(90deg, var(--bg-card) 0%, var(--bg-card-hover) 50%, var(--bg-card) 100%);
          background-size: 200% 100%;
          animation: shimmer 1.4s ease-in-out infinite;
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .movie-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        @media (min-width: 640px) { .movie-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (min-width: 1024px) { .movie-grid { grid-template-columns: repeat(4, 1fr); } }
      `}</style>
    </>
  );
}