import MovieCard from "./MovieCard";

export default function MovieGrid({ movies, loading }) {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-pulse space-y-4 text-center">
          <div className="w-16 h-16 border-4 border-netflix-red border-t-transparent rounded-full mx-auto animate-spin"></div>
          <p className="text-netflix-light-gray text-lg">Loading movies...</p>
        </div>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-netflix-light-gray text-xl mb-2">No movies found</p>
        <p className="text-netflix-light-gray text-sm">Try a different search</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

