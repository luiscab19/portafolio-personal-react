import React, {useState} from 'react'

export default function TabsAccordion({children}){
  const items = React.Children.toArray(children)
  const [active, setActive] = useState(0)

  return (
    <div>
      <div className="tabs">
        {items.map((child,idx)=>(
          <button 
            key={idx} 
            onClick={()=>setActive(idx)} 
            className={`tab-btn ${active===idx ? 'active' : ''}`}
          >
            {child.props.label}
          </button>
        ))}
      </div>

      <div style={{ marginTop: '24px' }}>
        {items.map((child,idx) => (
          <div key={idx} style={{display: active===idx ? 'block' : 'none'}}>
            {child}
          </div>
        ))}
      </div>

      <div style={{marginTop:'32px'}}>
        <h4 style={{color:'var(--text-primary)', marginBottom:'16px'}}>Accordion</h4>
        {items.map((child,idx) => (
          <details key={idx} style={{
            marginBottom:'12px',
            background:'var(--glass-card)',
            borderRadius:'var(--radius-md)',
            border:'1px solid var(--glass-border)',
            overflow:'hidden'
          }}>
            <summary style={{
              cursor:'pointer',
              padding:'16px 20px',
              color:'var(--text-secondary)',
              fontWeight:'500',
              listStyle:'none',
              position:'relative'
            }}>
              {child.props.label}
              <span style={{
                position:'absolute',
                right:'20px',
                top:'50%',
                transform:'translateY(-50%)'
              }}>▼</span>
            </summary>
            <div style={{
              padding:'20px',
              borderTop:'1px solid var(--glass-border)',
              background:'rgba(0,0,0,0.2)'
            }}>
              {child}
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}