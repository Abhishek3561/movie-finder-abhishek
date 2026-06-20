import MovieCard from "./MovieCard";

export default function MovieGrid({ movies }) {
  return (
    <>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <style>{`
        .movie-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        @media (min-width: 640px) {
          .movie-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (min-width: 1024px) {
          .movie-grid { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>
    </>
  );
}