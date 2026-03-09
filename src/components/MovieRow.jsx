import React from "react";
import MovieCard from "./MovieCard";

const MovieRow = ({ title, movies }) => {

  if (!movies?.length) return null;

  return (

    <div className="mt-10">

      <h2 className="text-xl font-bold mb-4 px-6">
        {title}
      </h2>

      <div className="flex gap-5 overflow-x-auto px-6 pb-6 scrollbar-hide">

        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}

      </div>

    </div>

  );
};

export default MovieRow;