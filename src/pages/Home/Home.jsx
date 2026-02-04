import { useState } from "react";
import { imgs } from '../../constants';
import { CiStar } from "react-icons/ci";
import DataMovie from '../../json/DataMovie';
import { useNavigate } from "react-router-dom";

function Home() {
  const [search, setSearch] = useState(""); 
  const navigate = useNavigate();

  const goToDetails = (id) => {
    navigate(`/movie/${id}`);
  };

  const filteredMovies = DataMovie.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="bg-blue-950">
      <div className="p-6 h-10">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/3 px-4 py-2 rounded-xl bg-gray-600 text-white outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 p-6">
        {filteredMovies.map(movie => (
          <div
            key={movie.id}
            className="bg-gray-900 text-white rounded-2xl overflow-hidden shadow-lg
            hover:scale-105 transition-transform duration-300"
          >
            <div className="h-72 overflow-hidden">
              <img
                src={imgs[movie.poster]}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 space-y-2">
              <h2 className="text-2xl font-semibold">{movie.title}</h2>

              <div className="flex justify-between items-center text-sm text-gray-400">
                <span>{movie.year}</span>
                <span className="bg-yellow-500 text-black px-2 py-1 rounded-lg font-semibold flex items-center gap-1">
                  <CiStar /> {movie.rating}
                </span>
              </div>

              <p className="text-gray-400 text-sm line-clamp-2">
                {movie.description}
              </p>

              <button
                onClick={() => goToDetails(movie.id)}
                className="mt-4 w-full bg-red-600 hover:bg-red-700 py-2 rounded-xl font-medium transition"
              >
                Watch Now
              </button>
            </div>
          </div>
        ))}
      </div>
      </div>
    </>
  );
}

export default Home;
