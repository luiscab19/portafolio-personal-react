import React from 'react';
import { Link } from 'react-router-dom';
import Accordion from '../components/Accordion'

export default function Home() {
  return (
    <div className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">Luis Álvarez</h1>
          <p className="hero-subtitle">
            Desarrollador Full Stack especializado en crear soluciones innovadoras con tecnología moderna.
          </p>
          
          <div className="hero-buttons" style={{ display: 'flex', gap: '16px', marginTop: '32px' }}>
            <Link to="/projects" className="btn" style={{ padding: '16px 32px' }}>
              Ver Proyectos
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
            </Link>
            
            <Link to="/about" className="btn secondary" style={{ padding: '16px 32px' }}>
              Sobre Mí
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </Link>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Proyectos</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">240+</div>
              <div className="stat-label">Commits</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">45+</div>
              <div className="stat-label">Estrellas</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">30+</div>
              <div className="stat-label">PRs</div>
            </div>
          </div>
          
          <div style={{ marginTop: '48px' }}>
            <h2 style={{ marginBottom: '16px' }}>Más información</h2>
            <Accordion
              items={[
                {
                  title: 'Tecnologías y herramientas',
                  content: (
                    <div>
                      <p>Stack principal usado en este portafolio:</p>
                      <ul>
                        <li><strong>Frontend:</strong> React + Vite, CSS modular y variables CSS.</li>
                        <li><strong>UI:</strong> componentes propios, SVGs, animaciones ligeras.</li>
                        <li><strong>Backend / APIs:</strong> Node.js, Express (proyectos de ejemplo).</li>
                        <li><strong>Control de versiones:</strong> Git / GitHub — ver estadísticas en la sección "GitHub Stats".</li>
                      </ul>
                      <p>Si quieres el detalle por proyecto, visita la página de <a href="/projects">Proyectos</a>.</p>
                    </div>
                  )
                },
                {
                  title: 'Cómo contactarme',
                  content: (
                    <div>
                      <p>Puedes contactarme por:</p>
                      <ul>
                        <li>Email: <a href="mailto:luis19alvarez05@gmail.com">luis19alvarez05@gmail.com</a></li>
                        <li>GitHub: <a href="https://github.com/luiscab19" target="_blank" rel="noreferrer">github.com/luiscab19</a></li>
                        <li>LinkedIn: <a href="https://www.linkedin.com/in/caal-lino" target="_blank" rel="noreferrer">Caal Lino</a></li>
                      </ul>
                      <p>Disponible para proyectos freelance y ofertas de empleo.</p>
                    </div>
                  )
                },
                {
                  title: 'Resumen profesional (breve)',
                  content: (
                    <div>
                      <p>Soy desarrollador Full Stack con experiencia en construir aplicaciones web modernas, optimizadas y accesibles. He trabajado en proyectos que incluyen:</p>
                      <ul>
                        <li>Desarrollo de interfaces y componentes reutilizables.</li>
                        <li>Integración con APIs y despliegues en entornos cloud.</li>
                        <li>Optimización de rendimiento y buenas prácticas en UX.</li>
                      </ul>
                      <p>Ver más en la sección <a href="/about">Sobre Mí</a> y en mis <a href="/projects">Proyectos</a>.</p>
                    </div>
                  )
                },
                {
                  title: 'Servicios y lo que ofrezco',
                  content: (
                    <div>
                      <ul>
                        <li>Desarrollo de aplicaciones web (React, Node).</li>
                        <li>Revisión de código y optimización.</li>
                        <li>Construcción de landing pages y prototipos interactivos.</li>
                        <li>Asesoría técnica y capacitación.</li>
                      </ul>
                      <p>Si te interesa, abre la sección "Cómo contactarme" y escríbeme con tu idea.</p>
                    </div>
                  )
                }
              ]}
              allowMultiple={false}
            />
          </div>
        </div>
      </div>
      
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
    </div>
  );
}