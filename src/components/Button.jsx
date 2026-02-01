import React from 'react'

export default function Button({ children, variant = 'primary', type = 'button', disabled = false, onClick }) {
  const className = variant === 'secondary' ? 'btn secondary' : 'btn'
  return (
    <button type={type} className={className} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}