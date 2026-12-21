import { imagePath } from '../images'
import React from 'react'

export default function Clients() {
  return (
    <div className="clients">
      {[1,2,3,4,5,6].map(n => (
        <img key={n} src={imagePath(`clients/client-${n}.png`)} alt={`Client ${n}`} />
      ))}
    </div>
  )
}
