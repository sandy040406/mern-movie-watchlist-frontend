import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import MovieCard from "./MovieCard";
import { getMoviesByGenre } from "../services/api";

export default function GenreSection({ genreId, genreName }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const data = await getMoviesByGenre(genreId);
        setMovies(data.slice(0, 12)); // Limit to 12 movies per genre
      } catch (error) {
        console.error(`Error fetching ${genreName} movies:`, error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [genreId, genreName]);

  if (loading) {
    return (
      <section className="mb-12">
        <div className="mb-6 flex items-center justify-between px-2">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
            {genreName}
          </h2>
        </div>
        <div className="flex justify-center py-10">
          <div className="w-8 h-8 border-2 border-netflix-red border-t-transparent rounded-full animate-spin"></div>
        </div>
      </section>
    );
  }

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <section className="mb-12 animate-fade-in">
      <div className="mb-6 flex items-center justify-between px-2">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
          {genreName}
        </h2>
        <Link
          to={`/genre/${genreId}`}
          className="flex items-center gap-1 text-sm text-netflix-light-gray hover:text-white transition-colors duration-200 font-medium"
        >
          <span>See all</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

