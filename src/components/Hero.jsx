import React from "react";
import Crest from "./Crest";

export default function Hero() {
    return <section className="texture hero">
        <Crest />
        <h1>Welcome to Knight Studios</h1>
        <p>We are a team of talented designers making websites with Bootstrap</p>
        <a className="button" href="#about"></a> 
    </section>
}