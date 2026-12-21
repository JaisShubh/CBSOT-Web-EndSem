import React from 'react';
import Crest from './Crest';

export default function Hero(){
  return <section id="home" className="texture hero">
    <Crest/>
    <h1>Welcome To Knight Studios</h1>
    <p>We are team of talented designers making websites with Bootstrap</p>
    <a className="button" href="#">Get Started</a>
  </section>
}
