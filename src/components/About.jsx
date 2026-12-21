import React from 'react';
import Title from './Title';

export default function About() {
    return <section className="container" id="about">
        <Title subtitle="Meet the people and ideas behind our studio">About Us</Title>
        <div className="columns">
            <div className="frame"><div className="photo office" role="img" aria-label="Creative team gathered around a studio table" /></div>
            <div>
                <h3>Design with a clear purpose</h3>
                <p>We are a small team of designers, strategists and developers. We help organisations tell their stories through visual identities and digital experiences.</p>
                <ul>
                    <li>We start by listening to your team and your customers.</li>
                    <li>We share sketches and prototypes early, while ideas are still easy to change.</li>
                    <li>We test each design across screens, from a phone in your hand to a desktop monitor.</li>
                </ul>
                <p>Our work continues beyond launch. We leave you with practical guidelines and templates so your next campaign feels like part of the same brand.</p>
            </div>
        </div>
    </section>
}
