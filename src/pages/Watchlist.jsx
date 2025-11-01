import { useState, useEffect } from 'react';
import { Film, Plus, Trash2, Edit2, Check, X, Loader } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getWatchlist, addToWatchlist, updateWatchlist, deleteFromWatchlist } from '../api/watchlistApi';
import { getImageUrl } from '../services/api';
import { toast } from 'react-hot-toast';
import { getMovieDetails } from '../services/api';

export default function Watchlist() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ watched: false, rating: null });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchWatchlist();
  }, [isAuthenticated, navigate]);

  const fetchWatchlist = async () => {
    try {
      setLoading(true);
      const data = await getWatchlist();
      setMovies(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch watchlist');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this movie?')) return;

    try {
      await deleteFromWatchlist(id);
      setMovies(movies.filter((movie) => movie._id !== id));
      toast.success('Movie removed from watchlist');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete movie');
    }
  };

  const handleEdit = (movie) => {
    setEditingId(movie._id);
    setEditData({ watched: movie.watched || false, rating: movie.rating || null });
  };

  const handleSave = async (id) => {
    try {
      const updated = await updateWatchlist(id, editData);
      setMovies(movies.map((movie) => (movie._id === id ? updated : movie)));
      setEditingId(null);
      toast.success('Movie updated');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update movie');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({ watched: false, rating: null });
  };

  // Add movie to watchlist from details page
  const handleAddToWatchlist = async (tmdbId) => {
    try {
      const movieData = await getMovieDetails(tmdbId);
      const watchlistData = {
        title: movieData.title,
        description: movieData.overview || '',
        poster: movieData.poster_path || '',
        genre: movieData.genres?.map((g) => g.name) || [],
        tmdbId: movieData.id,
      };
      await addToWatchlist(watchlistData);
      toast.success('Movie added to watchlist');
      fetchWatchlist();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add movie');
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-black py-20 flex items-center justify-center">
        <Loader className="h-12 w-12 text-netflix-red animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-netflix-black py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
              My List
            </h1>
            <p className="text-netflix-light-gray text-lg">
              {movies.length} {movies.length === 1 ? 'movie' : 'movies'} in your watchlist
            </p>
          </div>
          <button
            onClick={() => navigate('/recommendations')}
            className="bg-netflix-red text-white px-6 py-2 rounded-md hover:bg-red-700 transition-colors flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Get Recommendations
          </button>
        </div>

        {movies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="bg-netflix-dark-gray rounded-full p-8 mb-6">
              <Film className="h-16 w-16 text-netflix-light-gray" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Your watchlist is empty
            </h2>
            <p className="text-netflix-light-gray text-lg mb-8 text-center max-w-md">
              Start adding movies and shows you want to watch later. They'll appear here.
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-netflix-red text-white px-6 py-2 rounded-md hover:bg-red-700 transition-colors"
            >
              Browse Movies
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {movies.map((movie) => (
              <div key={movie._id} className="movie-card group">
                <div className="aspect-[2/3] relative overflow-hidden rounded-lg bg-netflix-dark-gray">
                  <img
                    src={
                      movie.poster
                        ? `https://image.tmdb.org/t/p/w500${movie.poster}`
                        : 'https://via.placeholder.com/500x750/141414/808080?text=No+Image'
                    }
                    alt={movie.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />

                  {/* Actions overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                    <button
                      onClick={() => handleEdit(movie)}
                      className="bg-netflix-red text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(movie._id)}
                      className="bg-red-600 text-white p-2 rounded-full hover:bg-red-800 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Watched badge */}
                  {movie.watched && (
                    <div className="absolute top-2 left-2 bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold">
                      Watched
                    </div>
                  )}
                </div>

                <div className="mt-3">
                  <h3 className="text-sm font-semibold text-white truncate">{movie.title}</h3>
                  {editingId === movie._id ? (
                    <div className="mt-2 space-y-2">
                      <label className="flex items-center gap-2 text-xs text-white">
                        <input
                          type="checkbox"
                          checked={editData.watched}
                          onChange={(e) => setEditData({ ...editData, watched: e.target.checked })}
                          className="rounded"
                        />
                        Watched
                      </label>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSave(movie._id)}
                          className="bg-green-600 text-white p-1 rounded flex-1"
                        >
                          <Check className="h-3 w-3 mx-auto" />
                        </button>
                        <button
                          onClick={handleCancel}
                          className="bg-red-600 text-white p-1 rounded flex-1"
                        >
                          <X className="h-3 w-3 mx-auto" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    movie.genre && movie.genre.length > 0 && (
                      <p className="text-xs text-netflix-light-gray mt-1">
                        {movie.genre.join(', ')}
                      </p>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
