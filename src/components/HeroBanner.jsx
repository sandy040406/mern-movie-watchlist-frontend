import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { getTrendingMovies, getBackdropUrl } from "../services/api";

export default function HeroBanner() {
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const movies = await getTrendingMovies(1);
        if (movies && movies.length > 0) {
          // Pick a random movie from top 5 trending
          const randomIndex = Math.floor(Math.random() * Math.min(5, movies.length));
          setFeaturedMovie(movies[randomIndex]);
        }
      } catch (error) {
        console.error("Error fetching featured movie:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  if (loading || !featuredMovie) {
    return (
      <section className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden bg-netflix-dark-gray">
        <div className="flex items-center justify-center h-full">
          <div className="w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin"></div>
        </div>
      </section>
    );
  }

  const backdropUrl = getBackdropUrl(featuredMovie.backdrop_path, "original");
  const overview = featuredMovie.overview || "";
  const truncatedOverview = overview.length > 200 ? overview.substring(0, 200) + "..." : overview;

  return (
    <section className="relative h-[85vh] md:h-[90vh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={backdropUrl}
          alt={featuredMovie.title || featuredMovie.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-netflix-gradient" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-netflix-black to-transparent" />
      </div>

      <div className="relative z-10 flex h-full items-end pb-20 md:pb-32 px-6 md:px-12 lg:px-16">
        <div className="max-w-2xl space-y-4 md:space-y-6 animate-slide-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight drop-shadow-2xl leading-tight">
            {featuredMovie.title || featuredMovie.name}
          </h1>
          <div className="flex items-center gap-4 text-base md:text-lg">
            {featuredMovie.vote_average && (
              <div className="flex items-center gap-2 bg-netflix-black bg-opacity-60 backdrop-blur-sm rounded-full px-3 py-1">
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <span className="font-semibold text-white">
                  {featuredMovie.vote_average.toFixed(1)}
                </span>
              </div>
            )}
            {featuredMovie.release_date && (
              <span className="text-gray-200">
                {new Date(featuredMovie.release_date).getFullYear()}
              </span>
            )}
          </div>
          {truncatedOverview && (
            <p className="text-base md:text-lg lg:text-xl text-gray-200 max-w-xl drop-shadow-lg leading-relaxed">
              {truncatedOverview}
            </p>
          )}
          <div className="pt-2">
            <Link
              to={`/details/${featuredMovie.id}`}
              className="inline-block btn-secondary shadow-lg hover:shadow-xl"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
