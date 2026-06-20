"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MovieGrid from "@/components/MovieGrid";
import Loading from "@/components/Loading";
import { getMovieDetails } from "@/lib/tmdb";
import { getFavorites } from "@/utils/localStorage";

export default function Favorites() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        setLoading(true);
        const ids = getFavorites();
        if (ids.length === 0) { setMovies([]); return; }
        const data = await Promise.all(ids.map((id) => getMovieDetails(id)));
        setMovies(data);
      } catch {
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px 20px 60px" }}>

        <div style={{ marginBottom: "36px" }}>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "3px",
            color: "var(--gold)",
            textTransform: "uppercase",
            marginBottom: "10px",
          }}>
            Your collection
          </p>
          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(40px, 6vw, 72px)",
            lineHeight: 1,
            letterSpacing: "2px",
            color: "var(--text-primary)",
          }}>
            Favorites
          </h1>
        </div>

        {loading && <Loading />}

        {!loading && movies.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <p style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "56px",
              color: "var(--border)",
              marginBottom: "12px",
              letterSpacing: "2px",
            }}>
              Nothing here yet
            </p>
            <p style={{ color: "var(--text-muted)", fontSize: "15px", marginBottom: "28px" }}>
              Browse movies and hit ♡ to save them here.
            </p>
            <Link href="/" style={{
              display: "inline-block",
              padding: "12px 28px",
              background: "var(--gold)",
              color: "#0a0f1e",
              borderRadius: "8px",
              fontWeight: 700,
              fontSize: "14px",
              textDecoration: "none",
            }}>
              Discover movies
            </Link>
          </div>
        )}

        {!loading && movies.length > 0 && (
          <>
            <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "24px" }}>
              {movies.length} {movies.length === 1 ? "movie" : "movies"} saved
            </p>
            <MovieGrid movies={movies} />
          </>
        )}

      </main>
      <Footer />
    </>
  );
}