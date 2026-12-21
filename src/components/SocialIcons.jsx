import React from 'react'

export default function SocialIcons() {
  return (
    <div className="social" aria-hidden="true">
      {['t', 'f', '\u25ce', 'S', 'in'].map(icon => (
        <span key={icon}>{icon}</span>
      ))}
    </div>
  )
}
