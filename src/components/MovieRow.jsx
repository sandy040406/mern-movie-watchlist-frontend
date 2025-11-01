import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import MovieCard from "./MovieCard";

export default function MovieRow({ title, movies }) {
  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <section className="mb-12 animate-fade-in">
      <div className="mb-6 flex items-center justify-between px-2">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
          {title}
        </h2>
        <Link
          to="/"
          className="flex items-center gap-1 text-sm text-netflix-light-gray hover:text-white transition-colors duration-200 font-medium"
        >
          <span>See all</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
        {movies.slice(0, 12).map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
