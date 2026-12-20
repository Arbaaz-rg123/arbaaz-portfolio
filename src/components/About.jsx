
import './About.css'
import statue from '../assets/statue.png'

function About() {
  return (
    <section className="about" id="about">
      <div className="about-layout">
        <div className="about-copy">
          <p className="section-label">ABOUT ME</p>

          <h1>Curiosity drives<br />investigation.</h1>

          <hr className="about-divider" />

          <h2 className="about-role">
            Computer Science Undergraduate
          </h2>

          <p>
            I'm a second-year Computer Science undergraduate
            with a growing interest in cybersecurity and
            digital investigations.
          </p>

          <p>
            My interests lie in digital forensics, incident
            response, threat hunting and reverse engineering.
            I'm particularly drawn to the intersection of
            technology and law enforcement, where technical
            expertise can help investigate cybercrime, analyse
            digital evidence and support intelligence operations.
          </p>

          <p>
            My long-term ambition is to build a career in
            cybersecurity supporting law enforcement and
            investigative agencies.
          </p>

          <p>
            Beyond technology, I enjoy music, playing guitar,
            cinema, gaming, travelling and art.
          </p>
        </div>

        <div className="about-visual">
          <img src={statue} alt="White marble classical bust with gold fractures" />
        </div>
      </div>
    </section>
  )
}

export default About
