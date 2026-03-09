import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (

    <Link to={`/movie/${movie.id}`}>

      <div className="relative min-w-[180px] group cursor-pointer transition">

        <img
          src={poster}
          alt={movie.title}
          className="rounded-lg shadow-lg transition duration-300 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-3 rounded-lg">

          <h3 className="text-sm font-semibold">
            {movie.title}
          </h3>

          <p className="text-xs text-gray-300">
            ⭐ {movie.vote_average?.toFixed(1)}
          </p>

        </div>

      </div>

    </Link>

  );
};

export default MovieCard;