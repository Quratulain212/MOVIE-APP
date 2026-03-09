import { useState } from "react";

const genres = [
  "All",
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Horror",
  "Romance",
  "Sci-Fi",
];

const GenresBar = ({ onSelectGenre }) => {
  const [active, setActive] = useState("All");

  return (
    <div className="flex gap-4 overflow-x-auto mb-6">
      {genres.map((genre) => (
        <button
          key={genre}
          className={`px-4 py-2 rounded-full ${
            active === genre ? "bg-red-600 text-white" : "bg-gray-700 text-gray-200"
          }`}
          onClick={() => {
            setActive(genre);
            onSelectGenre(genre);
          }}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};

export default GenresBar;