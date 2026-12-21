import React from 'react'
import Title from './Title'
import { services } from '../data'

export default function Services() {
  return (
    <section className="container" id="services">
      <Title subtitle="Magnam dolores commodi suscipit eius consequatur ex aliquid fuga eum quidem">
        Services
      </Title>

      <div className="columns">
        <div className="list">
          {services.map(([name, text]) => (
            <article key={name}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M8 6V4Q8 3 9 3H15Q16 3 16 4V6H21Q23 6 23 8V12H14V11H10V12H1V8Q1 6 3 6ZM10 6H14V5H10ZM1 13H10V15H14V13H23V19Q23 21 21 21H3Q1 21 1 19Z"
                  fillRule="evenodd"
                />
              </svg>
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>

        <div
          className="photo desk"
          role="img"
          aria-label="Overhead view of a designer's desk"
        />
      </div>
    </section>
  )
}
