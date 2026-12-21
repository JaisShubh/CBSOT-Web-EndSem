import { imagePath } from '../images';
import React from 'react';
import Navigation from './Navigation';

export default function Header() {
  return (
    <header className="sticky">
      <div className="bar">
        <a href="#home"><img src={imagePath('logo.png')} height="40" alt="Knight" /></a>
        <Navigation />
      </div>
    </header>
  )
}
