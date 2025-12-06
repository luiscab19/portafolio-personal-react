import React from 'react'

export default function About() {
  const skills = [
    { name: 'React', level: 70, icon: '⚛️' },
    { name: 'JavaScript', level: 85, icon: '📜' },
    { name: 'Python', level: 80, icon: '🐍' },
    { name: 'Pandas', level: 75, icon: '🧾' },
    { name: 'NumPy', level: 70, icon: '🔢' },
    { name: 'Scikit-learn', level: 65, icon: '🤖' },
    { name: 'Node.js', level: 75, icon: '🟢' },
    { name: 'HTML/CSS', level: 95, icon: '🎨' },
    { name: 'Git', level: 85, icon: '📊' },
    { name: 'SQL', level: 90, icon: '🗃️' },
    { name: 'Docker', level: 65, icon: '🐳' },
    { name: 'React Native', level: 70, icon: '📱' },
    { name: 'MongoDB', level: 50, icon: '🍃' },
    { name: 'Express.js', level: 80, icon: '🚀' },
    { name: 'TypeScript', level: 70, icon: '📘' }
  ]

  return (
    <div className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 className="section-title">Sobre Mí</h2>
            <p className="about-text">
              Soy <strong>Luis Álvarez</strong>, estudiante de Ingeniería de Computación en la
              Universidad Rafael Urdaneta. Me apasiona la tecnología y el desarrollo de software,
              con intereses concretos en minería de datos, limpieza y preprocesamiento de datos,
              diseño y gestión de bases de datos, y desarrollo frontend.
            </p>

            <p className="about-text">
              Desde que empecé a programar he disfrutado resolviendo problemas reales mediante
              código y datos. Actualmente me estoy formando para consolidarme como Desarrollador
              Full Stack: combino trabajo en frontend con backend y bases de datos, y aplico
              técnicas de ciencia de datos cuando el proyecto lo requiere.
            </p>

            <p className="about-text">
              Me considero un apasionado del aprendizaje continuo y la resolución de problemas
              complejos. Disfruto trabajando en proyectos que me permiten integrar datos,
              lógica y experiencia de usuario para crear soluciones completas y útiles.
            </p>
            
            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🎓</div>
                <span>Estudiante de Ingeniería de Computación - Universidad Rafael Urdaneta</span>
              </div>
              
              <div className="highlight-item">
                <div className="highlight-icon">🎯</div>
                <span>En formación para ser Desarrollador Full Stack</span>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">🧠</div>
                <span>Interés en Minería de Datos y Limpieza de Datos</span>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">🗄️</div>
                <span>Diseño y gestión de Bases de Datos</span>
              </div>
              
              <div className="highlight-item">
                <div className="highlight-icon">💡</div>
                <span>Apasionado por la Innovación Tecnológica</span>
              </div>
              
              <div className="highlight-item">
                <div className="highlight-icon">🚀</div>
                <span>En constante aprendizaje y crecimiento profesional</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="section-subtitle">Mis Habilidades Técnicas</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card" key={index}>
                  <div className="skill-icon">{skill.icon}</div>
                  <h4 className="skill-name">{skill.name}</h4>
                  <div className="skill-level">
                    <div 
                      className="skill-progress" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}