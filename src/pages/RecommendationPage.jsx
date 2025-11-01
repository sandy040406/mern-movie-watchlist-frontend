import { useState, useEffect } from 'react';
import { Sparkles, Loader } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getWatchlist, getRecommendations } from '../api/watchlistApi';
import { toast } from 'react-hot-toast';

export default function RecommendationPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchWatchlist();
  }, [isAuthenticated, navigate]);

  const fetchWatchlist = async () => {
    try {
      const data = await getWatchlist();
      setWatchlist(data);
    } catch (error) {
      console.error('Failed to fetch watchlist:', error);
    }
  };

  const handleGetRecommendations = async () => {
    if (watchlist.length === 0) {
      toast.error('Your watchlist is empty. Add some movies first!');
      return;
    }

    try {
      setLoading(true);
      const movieTitles = watchlist.map((movie) => movie.title);
      const data = await getRecommendations(movieTitles);
      
      // Handle both array format and object format
      if (Array.isArray(data)) {
        setRecommendations(data);
      } else if (data.recommendations && Array.isArray(data.recommendations)) {
        setRecommendations(data.recommendations);
      } else {
        setRecommendations([]);
      }
      
      if (recommendations.length === 0 && data.length === 0) {
        toast.error('No recommendations found');
      } else {
        toast.success('Recommendations generated!');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to get recommendations');
      // Fallback to static recommendations on error
      setRecommendations([
        {
          title: 'The Matrix',
          genre: 'Sci-Fi',
          reason: 'A mind-bending sci-fi classic with stunning visual effects.',
        },
        {
          title: 'Inception',
          genre: 'Thriller',
          reason: 'Christopher Nolan masterpiece exploring dreams and reality.',
        },
        {
          title: 'Interstellar',
          genre: 'Sci-Fi',
          reason: 'Emotional journey through space and time.',
        },
        {
          title: 'The Dark Knight',
          genre: 'Action',
          reason: 'One of the greatest superhero films ever made.',
        },
        {
          title: 'Pulp Fiction',
          genre: 'Crime',
          reason: 'Quentin Tarantino classic with nonlinear storytelling.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-netflix-black py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-8">
          <Sparkles className="h-8 w-8 text-netflix-red" />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            AI Recommendations
          </h1>
        </div>

        <p className="text-netflix-light-gray text-lg mb-8">
          Get personalized movie recommendations based on your watchlist
        </p>

        <button
          onClick={handleGetRecommendations}
          disabled={loading || watchlist.length === 0}
          className="bg-netflix-red text-white px-8 py-3 rounded-md font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mb-8"
        >
          {loading ? (
            <>
              <Loader className="h-5 w-5 animate-spin" />
              Generating Recommendations...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Get Recommendations
            </>
          )}
        </button>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <Loader className="h-12 w-12 text-netflix-red animate-spin" />
          </div>
        ) : recommendations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((rec, index) => (
              <div
                key={index}
                className="bg-netflix-dark-gray p-6 rounded-lg border border-netflix-light-gray hover:border-netflix-red transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{rec.title}</h3>
                  <span className="bg-netflix-red text-white px-3 py-1 rounded text-sm font-semibold">
                    {rec.genre}
                  </span>
                </div>
                <p className="text-netflix-light-gray">{rec.reason}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32">
            <p className="text-netflix-light-gray text-lg">
              Click the button above to get AI-powered movie recommendations!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

