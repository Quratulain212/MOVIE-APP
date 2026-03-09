import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const fetchSearchMovies = async (query) => {
  if (!query) return { results: [] }; // return empty if query is empty
  const response = await axios.get(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
  );
  return response.data;
};

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSearch, setActiveSearch] = useState(false);

  const { data, refetch } = useQuery({
    queryKey: ["search", searchTerm],
    queryFn: () => fetchSearchMovies(searchTerm),
    enabled: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim() === "") return; // do nothing if empty
    refetch();
    setActiveSearch(true);
  };

  return (
    <div className="absolute top-16 left-0 w-full bg-black p-4 z-50">
      <form onSubmit={handleSubmit} className="flex items-center space-x-2">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search movies..."
          className="flex-1 p-2 rounded bg-gray-800 text-white focus:outline-none"
        />
        <button
          type="submit"
          className="bg-purple-700 px-4 py-2 rounded hover:bg-purple-900 transition text-white"
        >
          Search
        </button>
      </form>

      {activeSearch && data?.results?.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {data.results.map((movie) => (
            <div
              key={movie.id}
              className="bg-gray-900 rounded-xl overflow-hidden shadow-lg"
            >
              {movie.poster_path && (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
              )}
              <div className="p-2">
                <h2 className="text-white font-bold">{movie.title}</h2>
                <p className="text-yellow-400">⭐ {movie.vote_average}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;