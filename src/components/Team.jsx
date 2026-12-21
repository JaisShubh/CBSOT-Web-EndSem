import React from 'react'
import Title from './Title'
import { team } from '../data'

export default function Team() {
  return (
    <section id="team" className="container">
      <Title>Team Members</Title>

      <div className="members">
        {team.map(([name, role, bio], index) => (
          <article key={name}>
            <div
              className={'photo portrait person' + index}
              role="img"
              aria-label={name}
            />
            <h3>{name}</h3>
            <small>{role}</small>
            <p>{bio}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
