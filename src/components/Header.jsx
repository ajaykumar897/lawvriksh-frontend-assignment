import React from 'react'
import '../App.css'

export default function Header(){
  return (
    <header className="header">
      <div className="search-wrap">
        <input className="search" placeholder="Search for anything..." />
      </div>

      <div className="profile">
        <div className="profile-name">Alex Meian</div>
        <div className="avatar" />
      </div>
    </header>
  )
}
