import { useParams } from "react-router-dom";
import { imgs } from "../constants";
import DataMovie from "../json/DataMovie";
import { CiStar } from "react-icons/ci";
import { div } from "framer-motion/client";
function Movies() {
  const { id } = useParams();
  const movie = DataMovie.find(m => m.id === parseInt(id));
  if (!movie) return <div className="p-6 text-red-500 font-semibold">Movie not found</div>;

  return (
    <div className=" bg-blue-950 h-screen ">
    <div className="p-6 max-w-6xl mx-auto ">
      
      <button
        onClick={() => window.history.back()}
        className="mb-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
      >
        ← Back
      </button>

   
      <div className="flex flex-col lg:flex-row gap-8 bg-gray-900 p-6 rounded-2xl shadow-lg text-white">
      
        <div className="shrink-0">
          <img
            src={imgs[movie.poster]}
            alt={movie.title}
            className="w-full max-w-md rounded-xl shadow-lg object-cover"
          />
        </div>


        <div className="flex-1 space-y-4">
          <h1 className="text-4xl font-bold">{movie.title}</h1>

          <div className="flex items-center gap-6 text-gray-300">
            <span className="text-lg">{movie.year}</span>
            <span className="flex items-center gap-1 bg-yellow-500 text-black px-3 py-1 rounded-lg font-semibold">
              <CiStar /> {movie.rating}
            </span>
          </div>

          <p className="text-gray-300 text-lg">{movie.description}</p>

          <p className="text-gray-400"><span className="font-semibold">Genre:</span> {movie.genre.join(", ")}</p>
          <p className="text-gray-400"><span className="font-semibold">Duration:</span> {movie.duration}</p>


          <button className="mt-4 bg-red-600 hover:bg-red-700 py-2 px-6 rounded-xl font-medium transition text-white">
            Watch Now
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Movies;

