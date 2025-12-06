import React, {useState} from 'react'
import {useNavigate} from 'react-router-dom'

export default function Register({ setUser }){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [msg,setMsg]=useState(null)
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('users')||'[]')
    if(users.find(u=>u.email===email)){
      setMsg('Ya existe una cuenta con ese email')
      return
    }
    users.push({name,email,password})
    localStorage.setItem('users', JSON.stringify(users))
    // Auto-login después de registrar
    localStorage.setItem('currentUser', JSON.stringify({name,email}))
    if (setUser) setUser({ name, email })
    setMsg('Registrado correctamente. Redirigiendo...')
    setTimeout(()=>navigate('/projects'),800)
  }

  return (
    <div className="auth-container">
      <div className="card" style={{ maxWidth: '480px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '32px' }}>Registrarse</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Nombre Completo</label>
            <input 
              value={name} 
              onChange={e=>setName(e.target.value)} 
              className="input" 
              placeholder="Luis Álvarez"
            />
          </div>
          <div className="form-row">
            <label>Email</label>
            <input 
              type="email"
              value={email} 
              onChange={e=>setEmail(e.target.value)} 
              className="input" 
              placeholder="luis@ejemplo.com"
            />
          </div>
          <div className="form-row">
            <label>Contraseña</label>
            <input 
              type="password" 
              value={password} 
              onChange={e=>setPassword(e.target.value)} 
              className="input" 
              placeholder="Mínimo 6 caracteres"
            />
          </div>
          {msg && (
            <div style={{
              color: msg.includes('Ya existe') ? '#EF4444' : '#10B981',
              marginBottom:'16px',
              padding:'12px',
              background: msg.includes('Ya existe') ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
              borderRadius:'var(--radius-md)',
              border: msg.includes('Ya existe') ? '1px solid rgba(239, 68, 68, 0.2)' : '1px solid rgba(16, 185, 129, 0.2)'
            }}>
              {msg}
            </div>
          )}
          <button className="btn accent" type="submit" style={{ width: '100%', marginTop: '16px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="8.5" cy="7" r="4"/>
              <line x1="20" y1="8" x2="20" y2="14"/>
              <line x1="23" y1="11" x2="17" y2="11"/>
            </svg>
            Crear cuenta
          </button>
        </form>
      </div>
    </div>
  )
}