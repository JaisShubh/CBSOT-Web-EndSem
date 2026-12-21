import { imagePath } from '../images';
import React from 'react';
import { features } from '../data';

export default function Features() {
  return (
    <section className="container columns features">
      <img src={imagePath('featured-1.png')} alt="Digital marketing illustration" />
      <div>
        {features.map(([name, text]) => (
          <article key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
