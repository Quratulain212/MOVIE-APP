import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { searchMovies } from "../api/tmdb";
import MovieRow from "../components/MovieRow";

const SearchResults = () => {
  const { query } = useParams();
  const { data: movies } = useQuery(["search", query], () => searchMovies(query));

  return (
    <div className="bg-gray-900 min-h-screen px-6 py-6">
      <h2 className="text-2xl text-white font-bold mb-4">Search results for "{query}"</h2>
      <MovieRow title={`Results for "${query}"`} movies={movies} />
    </div>
  );
};

export default SearchResults;