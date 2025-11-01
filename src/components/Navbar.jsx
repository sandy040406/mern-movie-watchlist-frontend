import { Link, useLocation, useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { LogOut, User } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const { isAuthenticated, user, logout } = useAuth();

  const linkStyle = (path) =>
    `px-4 py-2 rounded text-sm font-medium transition-all duration-200 ${
      location.pathname === path
        ? "text-white font-semibold"
        : "text-netflix-light-gray hover:text-white"
    }`;

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      navigate(`/?search=${encodeURIComponent(query)}`);
    } else {
      navigate("/");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-netflix-black bg-opacity-95 backdrop-blur-sm z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
        <Link 
          to="/" 
          className="text-2xl md:text-3xl font-bold text-netflix-red tracking-tight hover:text-red-600 transition-colors duration-200"
          onClick={() => setSearchQuery("")}
        >
          MOVIE<span className="text-white">BOX</span>
        </Link>

        <div className="flex items-center gap-4 md:gap-6">
          <Link to="/" className={linkStyle("/")}>
            Home
          </Link>
          {isAuthenticated ? (
            <>
              <Link to="/watchlist" className={linkStyle("/watchlist")}>
                My List
              </Link>
              <Link to="/recommendations" className={linkStyle("/recommendations")}>
                Recommendations
              </Link>
              <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-netflix-dark-gray rounded-full">
                <User className="h-4 w-4 text-netflix-light-gray" />
                <span className="text-sm text-white">{user?.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-netflix-light-gray hover:text-white transition-colors"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden md:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={linkStyle("/login")}>
                Sign In
              </Link>
              <Link to="/register" className="px-4 py-2 bg-netflix-red text-white rounded hover:bg-red-700 transition-colors">
                Sign Up
              </Link>
            </>
          )}
          <div className="hidden md:block">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </div>
      {/* Mobile search bar */}
      <div className="md:hidden px-6 pb-4">
        <SearchBar onSearch={handleSearch} />
      </div>
    </nav>
  );
}
