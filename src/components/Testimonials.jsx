import { imagePath } from '../images'
import React, { useState } from 'react'
import { reviews } from '../data'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [quote, name, job] = reviews[index]
  function move(step) {
    setIndex((index + step + reviews.length) % reviews.length)
  }
  return (
    <section className="texture reviews" aria-label="Testimonials">
      <button aria-label="Previous" onClick={() => move(-1)}>‹</button>
      <div aria-live="polite">
        <b aria-hidden="true">”</b>
        <blockquote>{quote}</blockquote>
        <img src={imagePath(`testimonials/testimonials-${index + 1}.jpg`)} alt={name} />
        <h3>{name}</h3>
        <small>{job}</small>
        <div className="dots">
          {reviews.map(([,person], i) => (
            <button key={person} aria-label={person} aria-pressed={i === index}
              onClick={() => setIndex(i)} />
          ))}
        </div>
      </div>
      <button aria-label="Next" onClick={() => move(1)}>›</button>
    </section>
  )
}
