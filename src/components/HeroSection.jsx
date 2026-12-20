import doomImg from '../assets/doom-opening.jpg'
import './Hero.css'

function Hero({ onEnter }) {
  return (
    <section
      className="hero"
      id="home"
      style={{ backgroundImage: `url(${doomImg})` }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-tag">PERSONAL PORTFOLIO</p>

        <h1>Arbaaz.</h1>

        <h2>Computer Science Student</h2>

        <p className="hero-speciality">
          Digital Forensics · Incident Response · Cyber Intelligence
        </p>

        <p className="hero-description">
          Interested in uncovering the stories hidden within
          digital evidence, investigating cyber incidents and
          understanding the intelligence behind modern threats.
        </p>

        <button onClick={onEnter} className="hero-button">
          ENTER PORTFOLIO
        </button>
      </div>

      <div className="hero-footer">
        <span>PORTFOLIO · 2026</span>
        <span>HYDERABAD, INDIA</span>
      </div>
    </section>
  )
}

export default Hero
