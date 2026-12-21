import { imagePath } from '../images';
import React from 'react';

export default function Crest() {
  return <img className="crest" src={imagePath('hero-logo.png')} alt="Knight" />
}
