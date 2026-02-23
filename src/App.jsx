import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Weather from './pages/Weather'
import Store from './pages/Store'
import Recipes from './pages/Recipes'
import Music from './pages/Music'
import './App.css'

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navigation />
      <div className="container mt-4 fade-in flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services/weather" element={<Weather />} />
          <Route path="/services/store" element={<Store />} />
          <Route path="/services/recipes" element={<Recipes />} />
          <Route path="/services/music" element={<Music />} />
        </Routes>
      </div>
      <div className="text-center py-4 mt-auto" style={{ color: '#64748b', fontSize: '0.9rem' }}>
        developed by sahil kumar
      </div>
    </div>
  )
}

export default App
