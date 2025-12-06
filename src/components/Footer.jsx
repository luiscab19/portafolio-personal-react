import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Luis Álvarez</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '12px' }}>
              Desarrollador Full Stack especializado en crear soluciones innovadoras con tecnología moderna.
            </p>
          </div>
          
          <div className="footer-section">
            <h3>Enlaces Rápidos</h3>
            <div className="footer-links">
              <Link to="/">Inicio</Link>
              <Link to="/about">Sobre Mí</Link>
              <Link to="/github-stats">GitHub Stats</Link>
              <Link to="/projects">Proyectos</Link>
              <Link to="/login">Iniciar Sesión</Link>
              <Link to="/register">Registrarse</Link>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Contacto</h3>
            <div className="footer-social">
              <a href="https://github.com/luiscab19" target="_blank" rel="noreferrer" title="GitHub">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
              </a>
              
              <a href="https://www.linkedin.com/in/caal-lino" target="_blank" rel="noreferrer" title="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-copyright">
          <p>© {new Date().getFullYear()} - Portafolio Personal de Luis Álvarez. Desarrollado con React.</p>
        </div>
      </div>
    </footer>
  )
}