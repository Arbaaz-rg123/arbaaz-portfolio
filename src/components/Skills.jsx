
import './Skills.css'

const skillGroups = [
  {
    number: '01',
    title: 'Programming',
    description: 'Building a foundation in programming and problem solving.',
    skills: ['C', 'Java']
  },
  {
    number: '02',
    title: 'Web Development',
    description: 'Exploring the technologies behind modern websites.',
    skills: ['HTML', 'CSS', 'JavaScript']
  },
  {
    number: '03',
    title: 'Cybersecurity Interests',
    description: 'Areas of security and digital investigation I aim to explore.',
    skills: [
      'Digital Forensics',
      'Incident Response',
      'Threat Hunting',
      'Reverse Engineering'
    ]
  }
]

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-inner">
        <div className="skills-heading">
          <p className="section-label">02 / TECHNICAL PROFILE</p>
          <h1>Skills & Areas of Interest.</h1>
          <p className="skills-subtitle">
            Technologies I'm learning and areas I'm exploring.
          </p>
          <hr className="skills-divider" />
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.number}>
              <span className="skill-number">{group.number}</span>

              <h2>{group.title}</h2>

              <p className="skill-description">
                {group.description}
              </p>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-item" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

              <div className="skill-card-line"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
