const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

// Helper function to make API requests
const fetchAPI = async (endpoint) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

// Get popular movies
export const getPopularMovies = async (page = 1) => {
  const data = await fetchAPI(
    `/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`
  );
  return data.results || [];
};

// Get trending movies (daily)
export const getTrendingMovies = async (page = 1) => {
  const data = await fetchAPI(
    `/trending/movie/day?api_key=${API_KEY}&language=en-US&page=${page}`
  );
  return data.results || [];
};

// Get top rated movies
export const getTopRatedMovies = async (page = 1) => {
  const data = await fetchAPI(
    `/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`
  );
  return data.results || [];
};

// Get now playing movies
export const getNowPlayingMovies = async (page = 1) => {
  const data = await fetchAPI(
    `/movie/now_playing?api_key=${API_KEY}&language=en-US&page=${page}`
  );
  return data.results || [];
};

// Search movies
export const searchMovies = async (query, page = 1) => {
  if (!query.trim()) return [];
  const data = await fetchAPI(
    `/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=${page}`
  );
  return data.results || [];
};

// Get movie genres
export const getMovieGenres = async () => {
  const data = await fetchAPI(`/genre/movie/list?api_key=${API_KEY}&language=en-US`);
  return data.genres || [];
};

// Get movies by genre
export const getMoviesByGenre = async (genreId, page = 1) => {
  const data = await fetchAPI(
    `/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&language=en-US&page=${page}&sort_by=popularity.desc`
  );
  return data.results || [];
};

// Get movie details by ID
export const getMovieDetails = async (movieId) => {
  const data = await fetchAPI(
    `/movie/${movieId}?api_key=${API_KEY}&language=en-US&append_to_response=credits,videos`
  );
  return data;
};

// Get image URL helper
export const getImageUrl = (path, size = "w500") => {
  if (!path) return "https://via.placeholder.com/500x750/141414/808080?text=No+Image";
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

// Get backdrop URL helper
export const getBackdropUrl = (path, size = "original") => {
  if (!path) return "https://via.placeholder.com/1920x1080/141414/808080?text=No+Image";
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

