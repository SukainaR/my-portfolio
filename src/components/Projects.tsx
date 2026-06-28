import { useState } from 'react'
import { projects } from '../data/Projects'

export default function Projects() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="work">
      <p className="section-label">Selected Work</p>
      <h2 className="section-title">Projects</h2>

      <div className="projects-list">
        {projects.map((p) => (
          <div
            key={p.id}
            className="project-item"
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => p.link && window.open(p.link, '_blank')}
            style={{ cursor: p.link ? 'pointer' : 'default' }}
          >
            <span className="project-num">{String(p.id).padStart(2, '0')}</span>

            <div>
              <p className="project-partner">{p.partner}</p>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.description}</p>
              <div className="project-stack">
                {p.stack.map((s) => (
                  <span key={s} className="stack-tag">{s}</span>
                ))}
              </div>
            </div>

            <div className="project-meta">
              <span className="project-type">{p.type}</span>
              <span className="project-role">
                {p.role.map((r, i) => (
                  <span key={`${r}-${i}`} style={{ display: 'block' }}>{r}</span>
                ))}
              </span>
              <span
                className="project-arrow"
                style={{ opacity: hovered === p.id ? 1 : 0, transform: hovered === p.id ? 'translate(0,0)' : 'translate(-4px,4px)' }}
              >
                ↗
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}