import React from 'react'

export default function TextField({ label, type = 'text' }) {
  return <input type={type} placeholder={label} aria-label={label} />
}
