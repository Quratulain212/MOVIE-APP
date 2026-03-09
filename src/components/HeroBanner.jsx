import React from "react";

const HeroBanner = ({movie}) => {

  if(!movie) return null;

  const backdrop = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

  return(

    <div
      className="h-[80vh] bg-cover bg-center flex items-end"
      style={{backgroundImage:`url(${backdrop})`}}
    >

      <div className="w-full bg-gradient-to-t from-black via-black/60 to-transparent p-10">

        <h1 className="text-5xl font-bold mb-4">
          {movie.title}
        </h1>

        <p className="max-w-xl text-gray-300">
          {movie.overview?.slice(0,150)}...
        </p>

        <button className="mt-5 bg-red-600 px-6 py-2 rounded hover:bg-red-700 transition">
          Watch Now
        </button>

      </div>

    </div>
  );
};

export default HeroBanner;