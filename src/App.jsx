
import { Routes, Route } from "react-router-dom"
import About from './pages/About/About'
import Home from './pages/home/home'
import Navbar from "./components/Navbar"
import Movies from "./components/Movies"

function App() {
  return (
    <>
       
    <div className="font-sans bg-gray-50">
      <Navbar />
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/movie/:id" element={<Movies />} />
      
    </Routes>
      
    </div>

    </>

  )
}

export default App
