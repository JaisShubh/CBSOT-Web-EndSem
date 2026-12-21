import React from "react";
import Crest from "./Crest";
import Newsletter from './Newsletter';
import SocialIcons from './SocialIcons';
import BackToTop from "./BacktoTop";

export default function Footer() {
    return (
        <footer className="texture">
            <Crest />
            <h2>Knight</h2>
            <p>Et aut eum quis fuga eos sunt ipsa nihil. Labore corporis magni eligendi fuga maxime saepe commodi placeat.</p>
            <Newsletter />
            <SocialIcons />
            <p>&copy; Copyright <strong>Knight</strong>. All Rights Reserved</p>
            <p>Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a></p>
            <BackToTop />
        </footer>
    )
}