import api from './axios';

// Get all movies in watchlist
export const getWatchlist = async () => {
  const response = await api.get('/api/watchlist');
  return response.data;
};

// Add movie to watchlist
export const addToWatchlist = async (movieData) => {
  const response = await api.post('/api/watchlist', movieData);
  return response.data;
};

// Update movie in watchlist
export const updateWatchlist = async (id, movieData) => {
  const response = await api.put(`/api/watchlist/${id}`, movieData);
  return response.data;
};

// Delete movie from watchlist
export const deleteFromWatchlist = async (id) => {
  const response = await api.delete(`/api/watchlist/${id}`);
  return response.data;
};

// ✅ Get AI recommendations (fixed)
export const getRecommendations = async (watchlist) => {
  try {
    const response = await api.post('/api/recommendations', { watchlist });

    // Ensure correct structure
    if (response.data && response.data.recommendations) {
      return response.data.recommendations; // ✅ Return only the array
    } else {
      console.error('Invalid AI response format:', response.data);
      throw new Error('Invalid AI response');
    }
  } catch (error) {
    console.error('Error fetching recommendations:', error.response?.data || error.message);
    throw new Error('Failed to get recommendations');
  }
};
