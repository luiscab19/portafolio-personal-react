import React, { useState } from 'react'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [showVideo, setShowVideo] = useState(false)

  const projects = [
    {
      id: 'mineria',
      title: 'Práctica Minería de Datos',
      description: 'Proyecto de minería de datos implementando algoritmos de clasificación y clustering con Python. Incluye limpieza de datos, análisis exploratorio y visualización de resultados.',
      images: [
        '/src/photo/MINERIA/MINERIA1.png',
        '/src/photo/MINERIA/MINERIA2.png',
        '/src/photo/MINERIA/MINERIA3.png',
        '/src/photo/MINERIA/MINERIA4.png',
        '/src/photo/MINERIA/MINERIA5.png'
      ],
      videos: ['/src/video/MINERIA/MINERIA.mp4'],
      tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'NumPy'],
      github: 'https://github.com/luiscab19/PRACTICA-MINERIA.git',
      features: ['Análisis exploratorio', 'Clasificación', 'Visualización', 'Reportes']
    },
    {
      id: 'matriz',
      title: 'Matriz de Clientes Web',
      description: 'Aplicación web para gestión de clientes con generación de matrices dinámicas. Interfaz moderna con funcionalidades CRUD completas y dashboard interactivo.',
      images: [
        '/src/photo/MATRIZ/MATRIZ1.png',
        '/src/photo/MATRIZ/MATRIZ2.png'
      ],
      videos: ['/src/video/MATRIZ/MATRIZ.mp4'],
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      github: 'https://github.com/luiscab19/PROYECTO-CLIENTES-WEB.git',
      features: ['CRUD Completo', 'Matrices dinámicas', 'Dashboard', 'Exportación PDF/Excel']
    },
    {
      id: 'qr',
      title: 'Sistema QR con IA',
      description: 'Aplicación que integra generación y reconocimiento de códigos QR con inteligencia artificial para análisis de datos y patrones. Incluye detección de errores y corrección.',
      images: [
        '/src/photo/QR/QR1.png',
        '/src/photo/QR/QR2.png',
        '/src/photo/QR/QR3.png',
        '/src/photo/QR/QR4.png'
      ],
      videos: ['/src/video/QR/QR.mp4'],
      tech: ['Python', 'OpenCV', 'TensorFlow', 'Flask', 'qrcode'],
      github: 'https://github.com/luiscab19/QR_IA.git',
      features: ['Generación QR', 'Reconocimiento IA', 'Análisis patrones', 'API REST', 'Detección errores']
    },
    {
      id: 'recetas',
      title: 'Recetas Frameworks',
      description: 'Aplicación web de recetas desarrollada con múltiples frameworks JavaScript para comparación de rendimiento y características. Incluye sistema de usuarios y favoritos.',
      images: [
        '/src/photo/RECETAS/RECETAS1.png',
        '/src/photo/RECETAS/RECETAS2.png',
        '/src/photo/RECETAS/RECETAS3.png',
        '/src/photo/RECETAS/RECETAS4.png'
      ],
      videos: ['/src/video/RECETAS/RECETAS.mp4'],
      tech: ['React', 'Vue.js', 'Angular', 'Node.js', 'Firebase'],
      github: 'https://github.com/luiscab19/RECETAS-FRAMEWORKS.git',
      features: ['Multi-framework', 'CRUD Recetas', 'Sistema usuarios', 'Comparación rendimiento', 'Favoritos']
    },
    {
      id: 'tiempos',
      title: 'Time Visualizer',
      description: 'Visualizador de datos temporales con gráficos interactivos y análisis de series de tiempo desarrollado en Angular. Incluye filtros avanzados y exportación de datos.',
      images: [
        '/src/photo/TIEMPOS/TIEMPOS1.png',
        '/src/photo/TIEMPOS/TIEMPOS2.png',
        '/src/photo/TIEMPOS/TIEMPOS3.png',
        '/src/photo/TIEMPOS/TIEMPOS4.png'
      ],
      videos: ['/src/video/TIEMPOS/TIEMPOS.mp4'],
      tech: ['Angular', 'TypeScript', 'Chart.js', 'RxJS', 'Bootstrap'],
      github: 'https://github.com/luiscab19/time-visualizer.git',
      features: ['Gráficos interactivos', 'Series de tiempo', 'Filtros dinámicos', 'Exportación CSV/JSON', 'Dashboard']
    }
  ]

  const openProjectModal = (project) => {
    setSelectedProject(project)
    setShowVideo(false)
  }

  const closeModal = () => {
    setSelectedProject(null)
    setShowVideo(false)
  }

  return (
    <div className="projects-section">
      <div className="container">
        <h2 className="section-title">Mis Proyectos</h2>
        <p className="section-subtitle">
          Una colección de mis proyectos más destacados, desde minería de datos hasta aplicaciones web modernas
        </p>
        
        <div className="grid" style={{ marginTop: '48px' }}>
          {projects.map(project => (
            <div className="project-card" key={project.id} onClick={() => openProjectModal(project)} style={{ cursor: 'pointer' }}>
              <img 
                src={project.images[0]} 
                alt={project.title}
                className="project-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop'
                }}
              />
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech, idx) => (
                    <span className="tech-tag" key={idx}>{tech}</span>
                  ))}
                </div>
                
                <div className="project-links">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="btn"
                    style={{ flex: 1 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                    </svg>
                    Código
                  </a>
                  
                  <button className="btn secondary" style={{ flex: 1 }} onClick={(e) => {
                    e.stopPropagation()
                    openProjectModal(project)
                    setShowVideo(true)
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    Ver Video
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={closeModal}
          showVideo={showVideo}
          setShowVideo={setShowVideo}
        />
      )}
    </div>
  )
}

function ProjectModal({ project, onClose, showVideo, setShowVideo }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === project.images.length - 1 ? 0 : prevIndex + 1
    )
  }

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? project.images.length - 1 : prevIndex - 1
    )
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="modal-close-btn">
          ×
        </button>

        <div className="modal-body">
          <h2 className="modal-title">
            {project.title}
          </h2>

          <div className="media-controls">
            <button 
              onClick={() => setShowVideo(false)}
              className={`media-tab ${!showVideo ? 'active' : ''}`}
            >
              Imágenes ({project.images.length})
            </button>
            <button 
              onClick={() => setShowVideo(true)}
              className={`media-tab ${showVideo ? 'active' : ''}`}
            >
              Video
            </button>
          </div>

          <div className="image-carousel">
            {showVideo ? (
              <div className="video-container">
                <video 
                  controls 
                  className="project-video"
                >
                  <source src={project.videos[0]} type="video/mp4" />
                  Tu navegador no soporta videos.
                </video>
              </div>
            ) : (
              <div className="carousel-container">
                <img 
                  src={project.images[currentImageIndex]} 
                  alt={`${project.title} - Imagen ${currentImageIndex + 1}`}
                  className="carousel-image"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop'
                  }}
                />
                
                {project.images.length > 1 && (
                  <>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                        prevImage()
                      }}
                      className="carousel-btn prev"
                    >
                      ‹
                    </button>
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                        nextImage()
                      }}
                      className="carousel-btn next"
                    >
                      ›
                    </button>
                  </>
                )}

                {project.images.length > 1 && (
                  <div className="carousel-indicators">
                    {project.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={(e) => {
                          e.stopPropagation()
                          setCurrentImageIndex(index)
                        }}
                        className={`carousel-indicator ${index === currentImageIndex ? 'active' : ''}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <p className="modal-description">
            {project.description}
          </p>

          <div className="modal-section">
            <h4 className="modal-section-title">
              Tecnologías utilizadas:
            </h4>
            <div className="project-tech">
              {project.tech.map((tech, idx) => (
                <span className="tech-tag" key={idx}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">
              Características principales:
            </h4>
            <ul className="features-list">
              {project.features.map((feature, idx) => (
                <li key={idx} className="feature-item">{feature}</li>
              ))}
            </ul>
          </div>

          <div className="modal-buttons">
            <a 
              href={project.github} 
              target="_blank" 
              rel="noreferrer" 
              className="btn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
              Ver en GitHub
            </a>
            
            <button 
              className="btn secondary"
              onClick={() => setShowVideo(!showVideo)}
            >
              {showVideo ? (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                  Ver Imágenes
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  Ver Video
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}