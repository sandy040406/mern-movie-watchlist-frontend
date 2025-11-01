import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, Star, Clock, Calendar, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMovieDetails, getImageUrl, getBackdropUrl } from "../services/api";
import { addToWatchlist } from "../api/watchlistApi";
import { toast } from "react-hot-toast";

export default function Details() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      if (!id) return;

      try {
        setLoading(true);
        setError(null);
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (err) {
        console.error("Error fetching movie details:", err);
        setError("Failed to load movie details");
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  const handleAddToWatchlist = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add movies to your watchlist');
      return;
    }

    try {
      setAdding(true);
      const watchlistData = {
        title: movie.title,
        description: movie.overview || '',
        poster: movie.poster_path || '',
        genre: movie.genres?.map((g) => g.name) || [],
        tmdbId: movie.id,
      };
      await addToWatchlist(watchlistData);
      toast.success('Movie added to watchlist!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add movie');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-netflix-red border-t-transparent rounded-full mx-auto animate-spin mb-4"></div>
          <p className="text-netflix-light-gray text-lg">Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-netflix-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-netflix-light-gray text-xl mb-4">
            {error || "Movie not found"}
          </p>
          <Link
            to="/"
            className="inline-block btn-netflix"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  const backdropUrl = getBackdropUrl(movie.backdrop_path, "original");
  const posterUrl = getImageUrl(movie.poster_path, "w500");
  const runtime = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : null;
  const genres = movie.genres ? movie.genres.map((g) => g.name).join(", ") : "";
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "";

  return (
    <div className="min-h-screen bg-netflix-black">
      {/* Backdrop Image */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/80 to-transparent" />
        
        {/* Back Button */}
        <Link
          to="/"
          className="absolute top-6 left-6 z-10 flex items-center gap-2 px-4 py-2 bg-netflix-black bg-opacity-60 backdrop-blur-sm rounded-lg text-white hover:bg-opacity-80 transition-all duration-200"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </Link>
      </div>

      {/* Content */}
      <div className="relative -mt-32 md:-mt-48 px-6 md:px-12 lg:px-16 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 md:gap-8">
            {/* Poster */}
            <div className="flex-shrink-0 w-full md:w-64 lg:w-80 mx-auto md:mx-0">
              <img
                src={posterUrl}
                alt={movie.title}
                className="w-full rounded-lg shadow-2xl"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/500x750/141414/808080?text=No+Poster";
                }}
              />
            </div>

            {/* Details */}
            <div className="flex-1 space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {movie.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3 md:gap-4 text-netflix-light-gray text-sm md:text-base mb-4">
                  {movie.vote_average > 0 && (
                    <>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-green-400 font-semibold">
                          {movie.vote_average.toFixed(1)}
                        </span>
                      </div>
                      <span>•</span>
                    </>
                  )}
                  {releaseYear && (
                    <>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{releaseYear}</span>
                      </div>
                      {runtime && <span>•</span>}
                    </>
                  )}
                  {runtime && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{runtime}</span>
                    </div>
                  )}
                </div>
                {genres && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {movie.genres?.map((genre) => (
                      <span
                        key={genre.id}
                        className="px-3 py-1 bg-netflix-gray rounded-full text-xs md:text-sm text-white"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-3">Overview</h2>
                <p className="text-white text-base md:text-lg leading-relaxed">
                  {movie.overview || "No overview available."}
                </p>
              </div>

              {isAuthenticated && (
                <div className="mt-6">
                  <button
                    onClick={handleAddToWatchlist}
                    disabled={adding}
                    className="flex items-center gap-2 px-6 py-3 bg-netflix-red text-white rounded-md font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="h-5 w-5" />
                    {adding ? "Adding..." : "Add to My List"}
                  </button>
                </div>
              )}

              {movie.credits?.cast && movie.credits.cast.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold text-white mb-3">Cast</h2>
                  <div className="flex flex-wrap gap-2">
                    {movie.credits.cast.slice(0, 10).map((actor) => (
                      <span
                        key={actor.id}
                        className="text-netflix-light-gray text-sm"
                      >
                        {actor.name}
                        {actor.character && ` (${actor.character})`}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
