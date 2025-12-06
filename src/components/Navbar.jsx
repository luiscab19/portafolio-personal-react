import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

export default function Navbar({user}){
  const navigate = useNavigate()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [localUser, setLocalUser] = useState(() => {
    if (user) return user
    try {
      const raw = localStorage.getItem('currentUser')
      return raw ? JSON.parse(raw) : null
    } catch (e) {
      return null
    }
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // sincronizar `localUser` cuando el prop `user` cambie
  useEffect(() => {
    if (user) {
      setLocalUser(user)
      return
    }
    try {
      const raw = localStorage.getItem('currentUser')
      setLocalUser(raw ? JSON.parse(raw) : null)
    } catch (e) {
      setLocalUser(null)
    }
  }, [user])

  // escuchar cambios de localStorage desde otras pestañas
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'currentUser') {
        try {
          setLocalUser(e.newValue ? JSON.parse(e.newValue) : null)
        } catch (err) {
          setLocalUser(null)
        }
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  function logout(){
    localStorage.removeItem('currentUser')
    // actualizar estado local para forzar re-render y ocultar saludo
    setLocalUser(null)
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="left-group">
          <Link to="/" className="logo">
            <div className="logo-icon">LA</div>
            <span className="brand">Luis Álvarez</span>
          </Link>
          
          <div className="nav-links">
            <Link to="/" className={isActive('/') ? 'active' : ''}>Inicio</Link>
            <Link to="/about" className={isActive('/about') ? 'active' : ''}>Sobre Mí</Link>
            <Link to="/github-stats" className={isActive('/github-stats') ? 'active' : ''}>GitHub Stats</Link>
            <Link to="/projects" className={isActive('/projects') ? 'active' : ''}>Proyectos</Link>
          </div>
        </div>

        <div className="right">
          <a
            href="https://github.com/luiscab19"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
            </svg>
            GitHub
          </a>
          
          {localUser ? (
            <>
              <span className="greeting">Hola, {localUser.name}</span>
              <button className="btn" onClick={logout}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <div style={{display:'flex', gap:'12px'}}>
              <Link to="/login" className="btn secondary">
                Iniciar
              </Link>
              <Link to="/register" className="btn">
                Registrarse
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

// sincronizar cuando el prop `user` cambie o cuando otras pestañas modifiquen localStorage
// (por ejemplo, iniciar/cerrar sesión en otra pestaña)
// Note: mantenemos esta lógica fuera del componente principal para evitar hooks condicionales.