import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const [query,setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e)=>{
    e.preventDefault();

    if(query.trim()){
      navigate(`/search/${query}`);
      setQuery("");
    }
  };

  return(
    <nav className="fixed w-full z-50 backdrop-blur bg-black/50 border-b border-gray-800">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-red-600 tracking-wider cursor-pointer">
          MOVIEFLIX
        </h1>

        <form onSubmit={handleSearch} className="flex">

          <input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
            className="bg-gray-900 px-4 py-2 rounded-l text-sm focus:outline-none"
          />

          <button className="bg-red-600 px-4 rounded-r hover:bg-red-700 transition">
            Search
          </button>

        </form>

      </div>

    </nav>
  );
};

export default Navbar;