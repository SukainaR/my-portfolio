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

export default function About() {
  return (
    <section id="about" style={{ background: 'var(--surface)' }}>
      <p className="section-label">Background</p>
      <h2 className="section-title">About Me</h2>

      <div className="about-grid">
        <div className="about-text">
          {[
            <>I'm a <strong>Creative Technologist</strong> — a designer who codes and a developer who thinks visually. My work spans AR mobile development, VR game development, projection mapping installations, enterprise UX, and full-stack web applications.</>,
            <>What connects everything I do is an interest in the <strong>intersection of technology and human experience</strong>. Whether I'm mapping surrealist animation onto a book-shaped stage or designing an AI charging coach for Mercedes-Benz, the question is always the same: how does this feel to the person using it?</>,
            <>I've studied at <strong>IADE University</strong> in Lisbon and <strong>Hochschule der Medien</strong> in Stuttgart, building a portfolio across two countries, multiple languages, and an unusually wide range of creative and technical disciplines.</>,
            <>Currently available for opportunities in <strong>Canada</strong> and <strong>Saudi Arabia</strong>.</>,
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
    </section>
  )
}