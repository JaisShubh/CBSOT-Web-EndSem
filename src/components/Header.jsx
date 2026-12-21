import React from 'react'
import Crest from './Crest'
import Navigation from './Navigation'

export default function Header() {
  return (
    <header id="home">
      <div className="bar">
        <a href="#home"><Crest /></a>
        <Navigation />
      </div>
    </header>
  )
}
