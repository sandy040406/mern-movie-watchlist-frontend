import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { getImageUrl } from "../services/api";

export default function MovieCard({ movie }) {
  const imageUrl = getImageUrl(movie.poster_path, "w500");
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
  const overview = movie.overview || "";
  const truncatedOverview = overview.length > 150 ? overview.substring(0, 150) + "..." : overview;

  return (
    <Link to={`/details/${movie.id}`}>
      <div className="movie-card group cursor-pointer">
        <div className="aspect-[2/3] relative overflow-hidden rounded-lg bg-netflix-dark-gray">
          <img
            src={imageUrl}
            alt={movie.title || movie.name}
            className="movie-card-image h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/300x450/141414/808080?text=No+Image";
            }}
          />
          
          {/* Rating badge */}
          <div className="absolute top-2 right-2 bg-netflix-black bg-opacity-80 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
            <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
            <span className="text-xs font-semibold text-white">{rating}</span>
          </div>

          {/* Hover overlay with overview */}
          <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
            <h3 className="text-base font-bold text-white mb-2 line-clamp-2">
              {movie.title || movie.name}
            </h3>
            {truncatedOverview && (
              <p className="text-xs text-gray-300 line-clamp-3 mb-2">
                {truncatedOverview}
              </p>
            )}
            {movie.release_date && (
              <p className="text-xs text-netflix-light-gray">
                {new Date(movie.release_date).getFullYear()}
              </p>
            )}
          </div>
        </div>
        
        {/* Title below card (visible always) */}
        <div className="relative z-20 mt-3 px-1">
          <h3 className="text-sm font-semibold text-white truncate group-hover:text-netflix-red transition-colors duration-200">
            {movie.title || movie.name}
          </h3>
          {movie.release_date && (
            <p className="text-xs text-netflix-light-gray truncate mt-1">
              {new Date(movie.release_date).getFullYear()}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

