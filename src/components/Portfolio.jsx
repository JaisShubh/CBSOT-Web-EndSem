import { imagePath } from '../images';
import React, { useState } from 'react';
import Title from './Title';

const categories = ['All', 'App', 'Cards', 'Web']

export default function Portfolio() {
  const [filter, setFilter] = useState(0)
  return (
    <section id="portfolio">
      <Title subtitle="Magnam dolores commodi suscipit eius consequatur ex aliquid fuga eum quidem">Portfolio</Title>
      <div className="filters">
        {categories.map((label, index) => (
          <button key={label} aria-pressed={filter === index}
            onClick={() => setFilter(index)}>{label}</button>
        ))}
      </div>
      <div className="gallery">
        {[1,2,3,4,5,6,7,8,9].map(n => {
          if (filter && filter !== Math.ceil(n / 3)) return null
          const src = imagePath(`portfolio/portfolio-${n}.jpg`)
          return (
            <a href={src} key={n}>
              <img src={src} alt={`Portfolio project ${n}`} />
            </a>
          )
        })}
      </div>
    </section>
  )
}
