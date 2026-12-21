import React from 'react';

export default function Contact() {
  return (
    <section id="contact">
      <div className="heading">
        <h2>Contact</h2>
        <p>Magnam dolores commodi suscipit eius consequatur ex aliquid fuga eum quidem</p>
      </div>

      <div className="contact-grid">
        <address>
          <div>
            <b aria-hidden="true">&#8982;</b>
            <div>
              <h3>Location:</h3>
              A108 Adam Street, New York, NY 535022
            </div>
          </div>

          <div>
            <b aria-hidden="true">&#9993;</b>
            <div>
              <h3>Email:</h3>
              info@example.com
            </div>
          </div>

          <div>
            <b aria-hidden="true">&#9742;</b>
            <div>
              <h3>Call:</h3>
              +1 5589 55488 55
            </div>
          </div>
        </address>

        <form onSubmit={event => event.preventDefault()}>
          <input type="text" placeholder="Your Name" aria-label="Your Name" />
          <input type="email" placeholder="Your Email" aria-label="Your Email" />
          <input type="text" placeholder="Subject" aria-label="Subject" />
          <textarea rows="6" placeholder="Message" aria-label="Message" />
          <button type="button">Send Message</button>
        </form>
      </div>
    </section>
  )
}