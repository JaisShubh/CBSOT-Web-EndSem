import React from 'react'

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
            <b aria-hidden="true"><svg width="21" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M8 6V3H16V6H22V12H14V11H10V12H2V6ZM10 6H14V5H10ZM2 13H10V15H14V13H22V21H2Z" /></svg></b>
            <div>
              <h3>Location:</h3>
              A108 Adam Street, New York, NY 535022
            </div>
          </div>

          <div>
            <b aria-hidden="true"><svg width="21" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M8 6V3H16V6H22V12H14V11H10V12H2V6ZM10 6H14V5H10ZM2 13H10V15H14V13H22V21H2Z" /></svg></b>
            <div>
              <h3>Email:</h3>
              info@example.com
            </div>
          </div>

          <div>
            <b aria-hidden="true"><svg width="21" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M8 6V3H16V6H22V12H14V11H10V12H2V6ZM10 6H14V5H10ZM2 13H10V15H14V13H22V21H2Z" /></svg></b>
            <div>
              <h3>Lorem Ipsum</h3>
              Voluptatum deleniti atque corrupti t
            </div>
          </div>
        </address>

        <form onSubmit={event => event.preventDefault()}>
          <input type="text" placeholder="Your Name" aria-label="Your Name" />
          <input type="email" placeholder="Your Email" aria-label="Your Email" />
          <input type="text" placeholder="Subject" aria-label="Subject" />
          <textarea rows="5" placeholder="Message" aria-label="Message" />
          <button type="button">Send Message</button>
        </form>
      </div>
    </section>
  )
}
