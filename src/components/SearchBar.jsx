import { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() && onSearch) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full md:w-auto">
      <div className={`relative transition-all duration-200 ${isFocused ? 'scale-105' : ''}`}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="bg-netflix-dark-gray bg-opacity-80 backdrop-blur-sm text-sm text-white rounded-full pl-10 pr-4 py-2 w-full md:w-48 lg:w-64 focus:outline-none focus:ring-2 focus:ring-netflix-red focus:bg-netflix-gray transition-all duration-200 placeholder:text-netflix-light-gray"
        />
        <button type="submit" className="absolute left-3 top-1/2 transform -translate-y-1/2">
          <Search 
            className="h-4 w-4 text-netflix-light-gray hover:text-white transition-colors" 
          />
        </button>
      </div>
    </form>
  );
}
