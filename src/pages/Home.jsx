import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import HeroBanner from "../components/HeroBanner";
import MovieGrid from "../components/MovieGrid";
import MovieRow from "../components/MovieRow";
import GenreSection from "../components/GenreSection";
import {
  getPopularMovies,
  getTrendingMovies,
  getTopRatedMovies,
  searchMovies,
  getMovieGenres,
} from "../services/api";

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchResults, setSearchResults] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState({
    search: false,
    popular: true,
    trending: true,
    topRated: true,
  });

  const searchQuery = searchParams.get("search") || "";

  // Fetch search results
  useEffect(() => {
    const fetchSearchResults = async () => {
      if (searchQuery.trim()) {
        setLoading((prev) => ({ ...prev, search: true }));
        try {
          const results = await searchMovies(searchQuery);
          setSearchResults(results);
        } catch (error) {
          console.error("Error searching movies:", error);
          setSearchResults([]);
        } finally {
          setLoading((prev) => ({ ...prev, search: false }));
        }
      } else {
        setSearchResults([]);
      }
    };

    fetchSearchResults();
  }, [searchQuery]);

  // Fetch popular movies
  useEffect(() => {
    const fetchPopular = async () => {
      try {
        setLoading((prev) => ({ ...prev, popular: true }));
        const movies = await getPopularMovies(1);
        setPopularMovies(movies);
      } catch (error) {
        console.error("Error fetching popular movies:", error);
        setPopularMovies([]);
      } finally {
        setLoading((prev) => ({ ...prev, popular: false }));
      }
    };

    if (!searchQuery) {
      fetchPopular();
    }
  }, [searchQuery]);

  // Fetch trending movies
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        setLoading((prev) => ({ ...prev, trending: true }));
        const movies = await getTrendingMovies(1);
        setTrendingMovies(movies);
      } catch (error) {
        console.error("Error fetching trending movies:", error);
        setTrendingMovies([]);
      } finally {
        setLoading((prev) => ({ ...prev, trending: false }));
      }
    };

    if (!searchQuery) {
      fetchTrending();
    }
  }, [searchQuery]);

  // Fetch top rated movies
  useEffect(() => {
    const fetchTopRated = async () => {
      try {
        setLoading((prev) => ({ ...prev, topRated: true }));
        const movies = await getTopRatedMovies(1);
        setTopRatedMovies(movies);
      } catch (error) {
        console.error("Error fetching top rated movies:", error);
        setTopRatedMovies([]);
      } finally {
        setLoading((prev) => ({ ...prev, topRated: false }));
      }
    };

    if (!searchQuery) {
      fetchTopRated();
    }
  }, [searchQuery]);

  // Fetch genres
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const genreList = await getMovieGenres();
        // Filter to show popular genres
        const popularGenreIds = [28, 12, 16, 35, 80, 99, 18, 10751, 14, 36];
        const filteredGenres = genreList.filter((genre) =>
          popularGenreIds.includes(genre.id)
        );
        setGenres(filteredGenres);
      } catch (error) {
        console.error("Error fetching genres:", error);
        setGenres([]);
      }
    };

    if (!searchQuery) {
      fetchGenres();
    }
  }, [searchQuery]);

  // Show search results if searching
  if (searchQuery) {
    return (
      <div className="space-y-10 md:space-y-12">
        <HeroBanner />
        <div className="px-4 md:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-8">
            Search Results for "{searchQuery}"
          </h2>
          <MovieGrid movies={searchResults} loading={loading.search} />
        </div>
      </div>
    );
  }

  // Show sections when not searching
  return (
    <div className="space-y-10 md:space-y-12">
      <HeroBanner />

      <div className="px-4 md:px-6 lg:px-8 space-y-12">
        {/* Trending Movies */}
        <MovieRow
          title="Trending Now"
          movies={trendingMovies}
        />

        {/* Popular Movies */}
        <MovieRow
          title="Popular Movies"
          movies={popularMovies}
        />

        {/* Top Rated Movies */}
        <MovieRow
          title="Top Rated"
          movies={topRatedMovies}
        />

        {/* Genre Sections */}
        {genres.map((genre) => (
          <GenreSection
            key={genre.id}
            genreId={genre.id}
            genreName={genre.name}
          />
        ))}
      </div>
    </div>
  );
}
