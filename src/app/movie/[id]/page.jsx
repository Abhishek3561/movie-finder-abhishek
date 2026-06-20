"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loading from "@/components/Loading";
import { getMovieDetails } from "@/lib/tmdb";
import { toggleFavorite, isFavorite } from "@/utils/localStorage";

export default function MoviePage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [favorite, setFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getMovieDetails(id);
        setMovie(data);
        setFavorite(isFavorite(data.id));
      } catch {
        setError("Could not load this movie. It may have been removed.");
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  const handleFavorite = () => {
    toggleFavorite(movie.id);
    setFavorite(isFavorite(movie.id));
  };

  if (loading) return <><Navbar /><Loading /><Footer /></>;

  if (error) return (
    <>
      <Navbar />
      <div style={{ maxWidth: "600px", margin: "80px auto", textAlign: "center", padding: "0 20px" }}>
        <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "48px", color: "var(--red)", marginBottom: "12px" }}>Oops</p>
        <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>{error}</p>
        <Link href="/" style={{
          display: "inline-block", padding: "10px 24px", background: "var(--gold)",
          color: "#0a0f1e", borderRadius: "6px", fontWeight: 700, fontSize: "13px", textDecoration: "none",
        }}>← Back to home</Link>
      </div>
      <Footer />
    </>
  );

  const year = movie.release_date?.slice(0, 4);
  const rating = movie.vote_average?.toFixed(1);
  const runtime = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : null;
  const genres = movie.genres?.map((g) => g.name) || [];

  return (
    <>
      <Navbar />

      {movie.backdrop_path && (
        <div style={{ position: "relative", height: "420px", overflow: "hidden" }}>
          <img
            src={`https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%", filter: "brightness(0.35)" }}
          />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to bottom, transparent 40%, var(--bg-base) 100%)",
          }} />
        </div>
      )}

      <main style={{
        maxWidth: "1100px",
        margin: movie.backdrop_path ? "-120px auto 60px" : "40px auto 60px",
        padding: "0 20px",
        position: "relative",
        zIndex: 10,
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "40px", alignItems: "start" }} className="detail-grid">

          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            style={{ width: "100%", borderRadius: "12px", boxShadow: "0 25px 60px rgba(0,0,0,0.7)" }}
          />

          <div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
              {genres.map((g) => (
                <span key={g} style={{
                  padding: "3px 10px", borderRadius: "100px", border: "1px solid var(--border)",
                  fontSize: "11px", fontWeight: 600, color: "var(--text-muted)",
                  letterSpacing: "0.5px", textTransform: "uppercase",
                }}>{g}</span>
              ))}
            </div>

            <h1 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(36px, 5vw, 64px)",
              lineHeight: 1.05, letterSpacing: "1px",
              marginBottom: "16px", color: "var(--text-primary)",
            }}>
              {movie.title}
            </h1>

            <div style={{ display: "flex", gap: "20px", alignItems: "center", marginBottom: "24px", flexWrap: "wrap" }}>
              <span style={{
                background: "var(--gold)", color: "#0a0f1e", fontWeight: 800,
                fontSize: "15px", padding: "4px 12px", borderRadius: "6px",
              }}>★ {rating}</span>
              {year && <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>{year}</span>}
              {runtime && <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>{runtime}</span>}
              {movie.vote_count && (
                <span style={{ color: "var(--text-muted)", fontSize: "13px" }}>
                  {movie.vote_count.toLocaleString()} votes
                </span>
              )}
            </div>

            {movie.tagline && (
              <p style={{ fontStyle: "italic", color: "var(--gold)", fontSize: "15px", marginBottom: "16px", opacity: 0.85 }}>
                "{movie.tagline}"
              </p>
            )}

            <p style={{ color: "var(--text-muted)", fontSize: "15px", lineHeight: 1.75, marginBottom: "32px", maxWidth: "620px" }}>
              {movie.overview}
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button
                onClick={handleFavorite}
                style={{
                  padding: "12px 28px", borderRadius: "8px", border: "none", cursor: "pointer",
                  fontWeight: 700, fontSize: "14px", letterSpacing: "0.5px",
                  transition: "all 0.2s ease",
                  background: favorite ? "var(--red)" : "var(--gold)",
                  color: favorite ? "#fff" : "#0a0f1e",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {favorite ? "♥ Remove from Favorites" : "♡ Add to Favorites"}
              </button>
              <Link href="/" style={{
                padding: "12px 24px", borderRadius: "8px", border: "1px solid var(--border)",
                color: "var(--text-muted)", fontWeight: 600, fontSize: "14px",
                textDecoration: "none", fontFamily: "'Inter', sans-serif",
              }}>
                ← Back
              </Link>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @media (max-width: 680px) {
          .detail-grid { grid-template-columns: 1fr !important; }
          .detail-grid img { max-width: 220px; margin: 0 auto; }
        }
      `}</style>

      <Footer />
    </>
  );
}