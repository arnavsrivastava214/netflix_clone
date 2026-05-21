import React, { useEffect, useState } from "react";
import { Search, Star, Play } from "lucide-react";

const GetMovies = () => {
  const [movie, setMovie] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("batman");

  const getLatestMovies = async (movieName = "batman") => {
    try {
      setLoading(true);

      const API_KEY = "7509058";

      let movies = await fetch(
        `https://www.omdbapi.com/?s=${movieName}&apikey=${API_KEY}`
      );

      let filteredMovies = await movies.json();

      setMovie(filteredMovies.Search || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLatestMovies();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white">
      
      {/* Navbar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-6 border-b border-gray-800 sticky top-0 bg-black/70 backdrop-blur-lg z-50">
        
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">
          MovieFlix
        </h1>

        {/* Search Box */}
        <div className="flex items-center bg-gray-900 border border-gray-700 rounded-xl overflow-hidden w-full md:w-[420px]">
          <input
            type="text"
            placeholder="Search Movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent outline-none px-4 py-3 text-white"
          />

          <button
            onClick={() => getLatestMovies(search)}
            className="bg-pink-600 hover:bg-pink-700 px-5 py-3 transition"
          >
            <Search size={22} />
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="text-center py-12 px-4">
        <h2 className="text-5xl font-black leading-tight">
          Unlimited Movies,
          <span className="text-pink-500"> TV Shows</span> & More
        </h2>

        <p className="text-gray-400 mt-4 text-lg">
          Discover trending movies with stunning UI experience.
        </p>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex justify-center items-center h-[50vh]">
          <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : movie.length === 0 ? (
        <div className="text-center text-3xl font-bold text-red-500 mt-20">
          No Movies Found 😢
        </div>
      ) : (
        <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-8 p-6">
          {movie.map((item) => {
            return (
              <div
                key={item.imdbID}
                className="group bg-gray-900/70 backdrop-blur-lg border border-gray-800 rounded-3xl overflow-hidden shadow-xl hover:shadow-pink-500/20 hover:-translate-y-2 transition duration-500"
              >
                
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={
                      item.Poster !== "N/A"
                        ? item.Poster
                        : "https://via.placeholder.com/400x500"
                    }
                    alt={item.Title}
                    className="h-[420px] w-full object-cover group-hover:scale-110 transition duration-500"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex justify-center items-center">
                    <button className="bg-pink-600 p-4 rounded-full hover:scale-110 transition">
                      <Play fill="white" size={28} />
                    </button>
                  </div>

                  {/* Year Badge */}
                  <div className="absolute top-4 left-4 bg-yellow-500 text-black px-3 py-1 rounded-full font-bold text-sm shadow-lg">
                    {item.Year}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h2 className="text-2xl font-bold line-clamp-1">
                    {item.Title}
                  </h2>

                  <div className="flex justify-between items-center mt-4">
                    <span className="bg-red-600 px-3 py-1 rounded-full text-sm capitalize">
                      {item.Type}
                    </span>

                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star fill="yellow" size={18} />
                      <span className="font-semibold">8.5</span>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm mt-4">
                    IMDb ID :
                    <span className="text-white ml-2">
                      {item.imdbID}
                    </span>
                  </p>

                  {/* Buttons */}
                  <div className="flex gap-3 mt-6">
                    <button className="w-full bg-gradient-to-r from-pink-500 to-red-500 py-3 rounded-xl font-bold hover:opacity-90 transition">
                      Watch Now
                    </button>

                    <button className="border border-gray-600 px-4 rounded-xl hover:bg-white hover:text-black transition">
                      +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default GetMovies;