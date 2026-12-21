import { imagePath } from './images';
import React from 'react';
import Hero from './components/Hero';
import Header from './components/Header';
import About from './components/About';
import Services from './components/Services';
import Features from './components/Features';
import WhyUs from './components/WhyUs';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Clients from './components/Clients';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ '--texture': `url("${imagePath('hero-bg.png')}")` }}>
      <Hero />
      <Header />
      <main>
        <About />
        <Services />
        <Features />
        <WhyUs />
        <Portfolio />
        <Testimonials />
        <Clients />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
