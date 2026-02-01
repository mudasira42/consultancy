import React from 'react'

export default function Footer() {
  return (
    <footer>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>© 2026 ai consultancy</div>
        <div style={{ display: 'flex', gap: 16 }}>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <span className="visually-hidden">contact@yourcompany.com</span>
        </div>
      </div>
    </footer>
  )
}