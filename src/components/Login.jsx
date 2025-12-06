import React, {useState} from 'react'
import {useNavigate, Link} from 'react-router-dom'

export default function Login({ setUser }){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState(null)
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    if(!email || !password){
      setError('Completa email y contraseña')
      return
    }
    const users = JSON.parse(localStorage.getItem('users')||'[]')
    const u = users.find(x=>x.email===email && x.password===password)
    if(u){
      localStorage.setItem('currentUser', JSON.stringify({name:u.name,email:u.email}))
      if (setUser) setUser({ name: u.name, email: u.email })
      navigate('/projects')
    } else {
      setError('Credenciales incorrectas')
    }
  }

  return (
    <div className="auth-container">
      <div className="card" style={{ maxWidth: '480px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '32px' }}>Iniciar sesión</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={e=>setEmail(e.target.value)} 
              className="input" 
              placeholder="tu@email.com"
            />
          </div>
          <div className="form-row">
            <label>Contraseña</label>
            <input 
              type="password" 
              value={password} 
              onChange={e=>setPassword(e.target.value)} 
              className="input" 
              placeholder="••••••••"
            />
          </div>
          {error && (
            <div style={{
              color:'#EF4444',
              marginBottom:'16px',
              padding:'12px',
              background:'rgba(239, 68, 68, 0.1)',
              borderRadius:'var(--radius-md)',
              border:'1px solid rgba(239, 68, 68, 0.2)'
            }}>
              {error}
            </div>
          )}
          <div style={{display:'flex',gap:'16px',alignItems:'center', marginTop: '24px'}}>
            <button className="btn accent" type="submit" style={{ flex: 1 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              Entrar
            </button>
            <Link to="/register" style={{
              color: 'var(--primary-light)',
              textDecoration: 'none',
              fontSize: '0.95rem'
            }}>
              Crear cuenta
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}