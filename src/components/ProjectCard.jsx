import React from 'react'
import CarouselSlider from './CarouselSlider'
import TabsAccordion from './TabsAccordion'
import ChartSection from './ChartSection'

export default function ProjectCard({project}){
  const GITHUB_URL = 'https://github.com/luiscab19'
  
  return (
    <div className="card" style={{ marginBottom: '32px' }}>
      <h3 style={{ color: 'var(--primary-light)', marginBottom: '16px' }}>{project.title}</h3>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>{project.desc}</p>
      
      <CarouselSlider images={project.images} />
      
      <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
        <a className="btn" href={project.github || GITHUB_URL} target="_blank" rel="noreferrer" style={{ flex: 1 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
          </svg>
          Ver en GitHub
        </a>
        
        <button className="btn secondary" style={{ flex: 1 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          Ver Demo
        </button>
      </div>
      
      <div style={{ marginTop: '32px' }}>
        <TabsAccordion>
          <div label="Detalles">
            {project.snippet ? (
              <pre style={{
                background: 'rgba(0, 0, 0, 0.3)',
                padding: '20px',
                borderRadius: 'var(--radius-md)',
                overflowX: 'auto',
                border: '1px solid var(--glass-border)',
                fontSize: '0.9rem',
                fontFamily: 'monospace'
              }}>
                <code>{project.snippet}</code>
              </pre>
            ) : (
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Descripción extendida del proyecto. Este proyecto incluye funcionalidades avanzadas,
                implementación de mejores prácticas y soluciones innovadoras a problemas complejos.
              </p>
            )}
          </div>
          
          <div label="Evidencias">
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Imágenes:</h4>
              <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px' }}>
                {project.images.map((img, idx) => (
                  <li key={idx} style={{ marginBottom: '8px' }}>{img}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Videos:</h4>
              <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px' }}>
                {project.videos.map((video, idx) => (
                  <li key={idx} style={{ marginBottom: '8px' }}>{video}</li>
                ))}
              </ul>
            </div>
          </div>
          
          <div label="Gráficos">
            <ChartSection />
          </div>
        </TabsAccordion>
      </div>
    </div>
  )
}