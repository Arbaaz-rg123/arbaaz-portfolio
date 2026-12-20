
import './Projects.css'

const projects = [
  {
    number: '01',
    title: 'Personal Portfolio Website',
    description:
      'A responsive personal portfolio built with React, featuring reusable components, interactive transitions and custom styling.',
    technologies: ['React', 'JavaScript', 'CSS'],
    status: 'In Progress'
  },
  {
    number: '02',
    title: 'Classical Cryptography Toolkit',
    description:
      'An educational application designed to implement encryption and decryption using classical cipher techniques.',
    technologies: ['Java', 'Cryptography'],
    status: 'Planned'
  },
  {
    number: '03',
    title: 'Digital Forensics Lab',
    description:
      'A practical exploration of file metadata, digital evidence and fundamental forensic investigation techniques.',
    technologies: ['Digital Forensics', 'File Analysis'],
    status: 'Planned'
  },
  {
    number: '04',
    title: 'Network Security Analyzer',
    description:
      'A beginner project exploring network traffic, communication protocols and suspicious network activity.',
    technologies: ['Networking', 'Python', 'Wireshark'],
    status: 'Planned'
  }
]

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-inner">
        <div className="projects-heading">
          <p className="section-label">03 / SELECTED WORK</p>
          <h1>Projects & Explorations</h1>
          <p className="projects-subtitle">
            A collection of projects and technical explorations.
          </p>
          <hr className="projects-divider" />
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-status">{project.status}</span>
              </div>

              <h2>{project.title}</h2>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-card-line"></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
  