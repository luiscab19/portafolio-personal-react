import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import GitHubStats from './pages/Githubstats'
import Login from './components/Login'
import Register from './components/Register'
import ProtectedRoute from './components/ProtectedRoute'
import './main.css'

function App(){
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('currentUser'))
    } catch (e) {
      return null
    }
  })

  return (
    <div>
      <Navbar user={user} setUser={setUser} />
      <main style={{ paddingTop: '80px' }}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/github-stats" element={<GitHubStats/>} />
          <Route path="/projects" element={<ProtectedRoute><Projects/></ProtectedRoute>} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App