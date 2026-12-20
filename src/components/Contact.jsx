
import './Contact.css'

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <p className="section-label">04 / CONTACT</p>

        <h1>Let's connect.</h1>

        <hr className="contact-divider" />

        <p className="contact-description">
          I'm always open to connecting with people interested
          in technology, cybersecurity and digital investigations.
        </p>

        <a
          href="mailto:your-email@example.com"
          className="contact-button"
        >
          GET IN TOUCH <span>↗</span>
        </a>
      </div>

      <footer className="contact-footer">
        <span>ARBAAZ · PERSONAL PORTFOLIO</span>
        <span>HYDERABAD, INDIA</span>
        <span>© 2026 ARBAAZ</span>
      </footer>
    </section>
  )
}

export default Contact
