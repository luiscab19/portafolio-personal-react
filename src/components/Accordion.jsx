import React, { useState, useRef, useEffect } from 'react'

export default function Accordion({ items = [], allowMultiple = false, defaultOpen = [] }){
  const [openIndexes, setOpenIndexes] = useState(() => {
    if(Array.isArray(defaultOpen)) return defaultOpen
    return defaultOpen != null ? [defaultOpen] : []
  })

  const contentRefs = useRef([])

  function toggle(index){
    if(allowMultiple){
      if(openIndexes.includes(index)) setOpenIndexes(openIndexes.filter(i => i !== index))
      else setOpenIndexes([...openIndexes, index])
    } else {
      setOpenIndexes(openIndexes[0] === index ? [] : [index])
    }
  }

  useEffect(() => {
    // ensure refs array length
    contentRefs.current = contentRefs.current.slice(0, items.length)
  }, [items])

  return (
    <div className="accordion">
      {items.map((it, idx) => {
        const open = openIndexes.includes(idx)
        return (
          <div className={`accordion-item ${open ? 'open' : ''}`} key={idx}>
            <button
              className="accordion-header"
              onClick={() => toggle(idx)}
              aria-expanded={open}
              aria-controls={`accordion-content-${idx}`}
              id={`accordion-header-${idx}`}
            >
              <span className="accordion-title">{it.title}</span>
              <span className="accordion-icon" aria-hidden>
                <svg className="icon-down" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
              </span>
            </button>

            <div
              id={`accordion-content-${idx}`}
              role="region"
              aria-labelledby={`accordion-header-${idx}`}
              className="accordion-content"
              ref={el => contentRefs.current[idx] = el}
              style={{
                maxHeight: open && contentRefs.current[idx] ? `${contentRefs.current[idx].scrollHeight}px` : '0px',
                opacity: open ? 1 : 0
              }}
            >
              <div className="accordion-body">
                {it.content}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
