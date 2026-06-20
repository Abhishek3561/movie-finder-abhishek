"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MovieGrid from "@/components/MovieGrid";
import Pagination from "@/components/Pagination";
import Loading from "@/components/Loading";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import { getPopularMovies, searchMovies } from "@/lib/tmdb";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Reset to page 1 whenever search query changes
  useEffect(() => {
    setPage(1);
  }, [query]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");
        const data = query.trim()
          ? await searchMovies(query, page)
          : await getPopularMovies(page);
        setMovies(data.results.slice(0, 12));
        setTotalPages(data.total_pages);
      } catch {
        setError("Something went wrong. Check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [query, page]);

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 20px 60px" }}>

        <div style={{ padding: "48px 0 32px", textAlign: "center" }}>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "3px",
            color: "var(--gold)",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}>
            Discover · Explore · Save
          </p>
          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(48px, 8vw, 88px)",
            lineHeight: 1,
            letterSpacing: "2px",
            color: "var(--text-primary)",
          }}>
            What will you watch tonight?
          </h1>
        </div>

        <SearchBar query={query} setQuery={setQuery} />

        {!loading && !error && movies.length > 0 && (
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            margin: "32px 0 20px",
          }}>
            <p style={{ fontSize: "13px", color: "var(--text-muted)", fontWeight: 500 }}>
              {query.trim() ? `Results for "${query}"` : "Popular right now"}
            </p>
            <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>
              Page {page} of {totalPages}
            </p>
          </div>
        )}

        {loading && <Loading />}
        {!loading && error && <ErrorState message={error} />}
        {!loading && !error && movies.length === 0 && <EmptyState query={query} />}
        {!loading && !error && movies.length > 0 && (
          <>
            <MovieGrid movies={movies} />
            <Pagination page={page} setPage={setPage} totalPages={totalPages} />
          </>
        )}

      </main>
      <Footer />
    </>
  );
}