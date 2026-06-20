import Link from "next/link";

export default function MovieCard({ movie }) {
  const rating = movie.vote_average?.toFixed(1);
  const year = movie.release_date?.slice(0, 4);
  const ratingColor =
    movie.vote_average >= 7.5 ? "#4ade80"
    : movie.vote_average >= 6 ? "var(--gold)"
    : "var(--text-muted)";

  return (
    <Link href={`/movie/${movie.id}`} style={{ textDecoration: "none" }}>
      <div
        style={{
          background: "var(--bg-card)", borderRadius: "10px", overflow: "hidden",
          border: "1px solid var(--border)", cursor: "pointer",
          height: "100%", display: "flex", flexDirection: "column",
          transition: "transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = "translateY(-4px)";
          e.currentTarget.style.borderColor = "var(--gold-dim)";
          e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.5)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.borderColor = "var(--border)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        <div style={{ position: "relative", height: "280px", flexShrink: 0 }}>
          {movie.poster_path ? (
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <div style={{
              width: "100%", height: "100%", background: "var(--bg-base)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px",
            }}>🎬</div>
          )}
          <div style={{
            position: "absolute", top: "10px", right: "10px",
            background: "rgba(10,15,30,0.9)", border: `1px solid ${ratingColor}`,
            borderRadius: "6px", padding: "3px 8px", fontSize: "12px",
            fontWeight: 700, color: ratingColor, backdropFilter: "blur(4px)",
          }}>
            ★ {rating}
          </div>
        </div>

        <div style={{
          padding: "14px 14px 16px", flex: 1,
          display: "flex", flexDirection: "column", justifyContent: "space-between",
        }}>
          <h2 style={{
            fontSize: "14px", fontWeight: 600, color: "var(--text-primary)",
            lineHeight: 1.35, marginBottom: "6px",
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {movie.title}
          </h2>
          <p style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 500 }}>
            {year || "—"}
          </p>
        </div>
      </div>
    </Link>
  );
}