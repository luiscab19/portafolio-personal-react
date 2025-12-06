import React from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

export default function CarouselSlider({images=[]}){
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false
        }
      }
    ]
  }
  
  if(!images || images.length===0) {
    return (
      <div style={{
        height: 300,
        background: 'linear-gradient(135deg, var(--glass-card) 0%, rgba(139, 92, 246, 0.1) 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--glass-border)',
        marginBottom: '24px'
      }}>
        <span style={{ color: 'var(--text-muted)' }}>Sin imágenes disponibles</span>
      </div>
    )
  }
  
  return (
    <div style={{ marginBottom: '32px', position: 'relative' }}>
      <Slider {...settings}>
        {images.map((src, idx) => (
          <div key={idx} style={{ padding: '4px' }}>
            <img 
              src={src} 
              alt={`Imagen ${idx + 1}`} 
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--glass-border)'
              }}
              onError={(e) => {
                e.target.src = `https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop&auto=format&q=80`
              }}
            />
          </div>
        ))}
      </Slider>
    </div>
  )
}