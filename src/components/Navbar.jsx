
import { Link } from "react-router-dom";
import { FaFilm, FaSearch } from "react-icons/fa";

function Navbar(props) { 
    
    return (
    <>
     <nav className="w-full h-[100] bg-gray-900 text-white flex items-center justify-between px-8 ">
      
      <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
        <FaFilm className="text-red-500" />
        Movie<span className="text-blue-300">Hub</span>
      </Link>

      <ul className="flex gap-8 text-lg">
        <li>
          <Link to="/" className="hover:text-red-500  transition">
            Home
          </Link>
        </li>
        <li>
          <Link to="/movies" className="hover:text-red-500 transition">
            Movies
          </Link>
        </li>
        <li>
          <Link to="/favorites" className="hover:text-red-500 transition">
            Favorites
          </Link>
        </li>
      </ul>

      
      {/* <div className="flex items-center bg-gray-800 px-3 py-2 rounded-lg">
        <input
          type="text"
          placeholder="Search movie..."
          className="bg-transparent outline-none text-sm w-40"
        />
        <FaSearch className="text-gray-400 ml-2 cursor-pointer hover:text-white" />
      </div> */}

    </nav>

     
    </>
    
  );
      
}

export default Navbar;