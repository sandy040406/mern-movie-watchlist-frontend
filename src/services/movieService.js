const API_KEY = "ca2997017988f614ffd5fb6accff322a"; // replace this with your real key
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchMovies = async (query) => {
  try {
    const url = query
      ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
      : `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
};
