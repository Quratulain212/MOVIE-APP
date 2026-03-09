import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchMovieById, fetchMovieVideos } from "../api/tmdb";

const MovieDetails = () => {
  const { id } = useParams();

  const {
    data: movie,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["movie", id],
    queryFn: fetchMovieById,
  });

  const { data: trailerKey } = useQuery({
    queryKey: ["trailer", id],
    queryFn: fetchMovieVideos,
  });

  if (isLoading) {
    return (
      <p className="text-white text-center mt-10">
        Loading movie details...
      </p>
    );
  }

  if (isError || !movie) {
    return (
      <p className="text-red-500 text-center mt-10">
        Error loading movie details
      </p>
    );
  }

  return (
    <div className="p-6 text-white max-w-6xl mx-auto">

      <h1 className="text-4xl font-bold mb-6">
        {movie.title}
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="rounded-lg shadow-xl"
        />

        <div>
          <p className="mb-6 text-gray-300">
            {movie.overview}
          </p>

          <p className="mb-2">
            ⭐ Rating: {movie.vote_average}
          </p>

          <p className="mb-6">
            📅 Release: {movie.release_date}
          </p>
        </div>

      </div>

      {trailerKey && (
        <div className="mt-10">

          <h2 className="text-2xl font-semibold mb-4">
            Trailer
          </h2>

          <iframe
            width="100%"
            height="500"
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
            title="Movie Trailer"
            allowFullScreen
            className="rounded-lg shadow-lg"
          />

        </div>
      )}

    </div>
  );
};

export default MovieDetails;