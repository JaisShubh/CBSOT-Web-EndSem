import { imagePath } from '../images'
import React from 'react'
import Title from './Title'

export default function About() {
  return (
    <section className="container" id="about">
      <Title subtitle="Magnam dolores commodi suscipit eius consequatur">About Us</Title>
      <div className="columns">
        <img className="frame" src={imagePath('about.jpg')} alt="Team meeting" />
        <div>
          <h3>Voluptatem dignissimos provident quasi corporis</h3>
          <p><em>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</em></p>
          <ul>
            <li>Ullamco laboris nisi ut aliquip ex ea commodo consequa</li>
            <li>Duis aute irure dolor in reprehenderit in voluptate velit</li>
            <li>Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur.</li>
          </ul>
          <p>Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum</p>
        </div>
      </div>
    </section>
  )
}
