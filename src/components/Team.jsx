import { imagePath } from '../images';
import React from 'react';

import { team } from '../data';

export default function Team() {
  return (
    <section id="team" className="container">


      <div className="members">
        {team.map(([name, role, bio], index) => (
          <article key={name}>
            <img src={imagePath(`team/team-${index + 1}.jpg`)} alt={name} />
            <h3>{name}</h3>
            <small>{role}</small>
            <p>{bio}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
