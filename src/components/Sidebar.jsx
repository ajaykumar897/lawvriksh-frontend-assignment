import React from 'react'
import '../App.css'

export default function Sidebar(){
  const nav = ['Dashboard','Projects','Tasks']
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo">P</div>
        <div className="brand-name">Promage</div>
      </div>

      <nav className="nav">
        {nav.map((n) => (
          <button key={n} className="nav-item">{n}</button>
        ))}
      </nav>

      <button className="cta">Create new project</button>
    </aside>
  )
}
