import React from 'react';

const Contact = () => (
  <section id="contact" className="section contact-section">
    <div className="page-width">
      <p className="section-kicker">Have something in mind? / 05</p>
      <div className="contact-grid">
        <h2 className="contact-title">Let’s make<br /><em>it work.</em></h2>
        <div className="contact-aside">
          <p>
            Interested in working together, comparing notes, or discussing a backend challenge?
            I’d be glad to hear from you.
          </p>
          <a className="contact-email" href="mailto:itsfarhankurnia@gmail.com">
            itsfarhankurnia@gmail.com
          </a>
          <a className="contact-phone" href="tel:+6283866541337">
            +62 838 6654 1337
          </a>
          <div className="contact-socials">
            <a href="https://github.com/FarhanKurnia" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://linkedin.com/in/farhan-kurnia" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <span>Yogyakarta, Indonesia</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
