import React from 'react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default function GitHubStats() {
  // Estadística de lenguajes (valores guiados por la imagen de referencia)
  const languages = [
    { name: 'JavaScript', percentage: 28.03, color: '#F1E05A' },
    { name: 'CSS', percentage: 25.53, color: '#563D7C' },
    { name: 'Python', percentage: 19.70, color: '#3572A5' },
    { name: 'HTML', percentage: 14.43, color: '#E34C26' },
    { name: 'C++', percentage: 6.66, color: '#FF4D8A' },
    { name: 'TypeScript', percentage: 5.66, color: '#2B7489' }
  ]
  // Actualizado: quitar la tarjeta de 'Contribuciones' y ajustar valores con datos del perfil
  const stats = [
    { icon: '📊', label: 'Repositorios Públicos', value: '16' },
    { icon: '⭐', label: 'Estrellas Recibidas', value: '2' },
    { icon: '🔄', label: 'Commits (último año)', value: '105' },
    { icon: '🔧', label: 'Pull Requests', value: '30+' },
    { icon: '🐛', label: 'Issues Resueltos', value: '25+' },
    { icon: '📈', label: 'Líneas de Código', value: '15K+' },
    { icon: '🏆', label: 'Proyectos Destacados', value: '5' }
  ]

  const contributions = [
    { month: 'Ene', count: 12 },
    { month: 'Feb', count: 18 },
    { month: 'Mar', count: 22 },
    { month: 'Abr', count: 15 },
    { month: 'May', count: 25 },
    { month: 'Jun', count: 30 },
    { month: 'Jul', count: 28 },
    { month: 'Ago', count: 32 },
    { month: 'Sep', count: 20 },
    { month: 'Oct', count: 18 },
    { month: 'Nov', count: 25 },
    { month: 'Dic', count: 15 }
  ]

  const contributionData = {
    labels: contributions.map(c => c.month),
    datasets: [
      {
        label: 'Contribuciones (commits/PRs)',
        data: contributions.map(c => c.count),
        backgroundColor: 'rgba(139,92,246,0.85)',
        borderRadius: 6,
        barThickness: 24
      }
    ]
  }

  const contributionOptions = {
    responsive: true,
    plugins: {
      legend: { display: false, labels: { color: '#ffffff' } },
      title: { display: false, color: '#ffffff' },
      tooltip: { titleColor: '#ffffff', bodyColor: '#ffffff', backgroundColor: 'rgba(0,0,0,0.7)' }
    },
    scales: {
      x: {
        grid: { display: false, color: 'rgba(255,255,255,0.03)' },
        ticks: { color: '#ffffff' }
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(255,255,255,0.03)' },
        ticks: { color: '#ffffff' }
      }
    }
  }

  return (
    <div className="github-section">
      <div className="container">
        <h2 className="section-title">Estadísticas de GitHub</h2>
        <p className="section-subtitle">
          Mi actividad y contribuciones en GitHub reflejan mi pasión por el desarrollo de software
        </p>
        
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <div className="stat-card-icon">{stat.icon}</div>
              <div className="stat-card-number">{stat.value}</div>
              <div className="stat-card-label">{stat.label}</div>
            </div>
          ))}
        </div>
        
        <div style={{ marginTop: '64px' }}>
          <h3 className="section-subtitle">Lenguajes de Programación</h3>
          <div className="languages-grid">
            {languages.map((lang, index) => (
              <div className="language-item" key={index}>
                <div className="language-name">
                  <div 
                    className="language-color" 
                    style={{ backgroundColor: lang.color }}
                  ></div>
                  <span>{lang.name}</span>
                </div>
                <div className="language-bar-wrapper">
                  <div 
                    className="language-bar-fill" 
                    style={{ width: `${lang.percentage}%`, background: `linear-gradient(90deg, ${lang.color}, ${lang.color}CC)` }}
                  ></div>
                </div>
                <div className="language-percentage">{lang.percentage}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sección de contribuciones (gráfico) */}
        <div style={{ marginTop: '48px' }}>
          <h3 className="section-subtitle">Contribuciones Mensuales</h3>
          <div className="contribution-card">
            <div className="contribution-chart">
              <Bar data={contributionData} options={{ ...contributionOptions, maintainAspectRatio: false, layout: { padding: 12 } }} />
            </div>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a 
            href="https://github.com/luiscab19" 
            target="_blank" 
            rel="noreferrer" 
            className="btn accent"
            style={{ padding: '16px 40px' }}
          >
            Ver Perfil Completo en GitHub
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}