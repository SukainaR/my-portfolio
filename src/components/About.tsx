const skillCategories = [
  {
    label: 'Creative',
    skills: ['Unity · Vuforia · C#', 'Blender · After Effects', 'Figma · UX Design', 'Projection Mapping', 'VR Development'],
  },
  {
    label: 'Frontend',
    skills: ['React · Next.js', 'Vue.js · TypeScript', 'Tailwind CSS', 'HTML · CSS · JS'],
  },
  {
    label: 'Backend',
    skills: ['Express.js · Node', 'ASP.NET · C#', 'Python', 'MongoDB · MySQL', 'Docker · Deployment'],
  },
  {
    label: 'Tools',
    skills: ['GitHub · VS Code', 'Miro · Jira · Trello', 'OpenAI · Chatbase', 'MySQL Workbench'],
  },
]

const experience = [
  {
    role: 'UI Designer · Full Stack Dev',
    company: 'Vogue Portugal',
    period: 'Jan 2023 – Sept 2023',
    tags: ['AR Development', 'Unity', 'Figma', 'Blender'],
  },
  {
    role: 'Software Developer Intern',
    company: 'DIG-IN (Zomato)',
    period: 'Jul 2024 – Sept 2024',
    tags: ['Web Dev', 'Booking Interface', 'Mobile Responsive'],
  },
  {
    role: 'UX Designer · Software Developer',
    company: 'DIG-IN (Zomato)',
    period: 'Sept 2024 – Sept 2025',
    tags: ['Dashboard Design', 'Frontend Dev', 'Usability Testing'],
  },
  {
    role: 'Project Manager · Full Stack Dev',
    company: 'Mercedes-Benz',
    period: 'Mar 2025 – Dec 2025',
    tags: ['UX Design', 'React', 'TypeScript', 'AI Integration'],
  }
]

export default function About() {
  return (
    <section id="about" style={{ background: 'var(--surface)' }}>
      <p className="section-label">Background</p>
      <h2 className="section-title">About Me</h2>

      <div className="about-grid">
        <div className="about-text">
          {[
            <>I'm a <strong>Creative Technologist</strong>, a designer who codes and a developer who thinks visually. My work spans AR mobile development, VR game development, projection mapping installations, enterprise UX, and full-stack web applications.</>,
            <>What connects everything I do is an interest in the <strong>intersection of technology and human experience</strong>. Whether I'm mapping surrealist animation onto a book-shaped stage or designing an AI charging coach for Mercedes-Benz, the question is always the same: how does this feel to the person using it?</>,
            <>I've studied at <strong>IADE University</strong> in Lisbon and <strong>Hochschule der Medien</strong> in Stuttgart, building a portfolio across two countries, multiple languages, and an unusually wide range of creative and technical disciplines.</>,
            <>Currently available for opportunities globally.</>,
          ].map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <div key={cat.label} className="skill-cat">
              <p className="skill-cat-label">{cat.label}</p>
              <ul className="skill-list">
                {cat.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* EXPERIENCE TIMELINE */}
      <div style={{ marginTop: '5rem' }}>
        <p className="section-label">Experience</p>
        <h2 className="section-title">Work History</h2>

        <div className="timeline-wrap">
          <div className="timeline-line" />
          <div className="timeline-items">
            {experience.map((exp, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-dot-wrap">
                  <div className="timeline-dot" />
                </div>
                <div className="timeline-card">
                  <p className="timeline-period">{exp.period}</p>
                  <p className="timeline-company">{exp.company}</p>
                  <p className="timeline-role">{exp.role}</p>
                  <div className="timeline-tags">
                    {exp.tags.map((t, j) => (
                      <span key={j} className="timeline-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}