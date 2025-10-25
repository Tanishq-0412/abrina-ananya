import React from 'react'
import { BrowserRouter ,Route,Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'   
import About from './pages/About.jsx'

import Navbar from './components/Navbar.jsx'
export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

        </Routes>
      </BrowserRouter>
    </div>
  )
}
