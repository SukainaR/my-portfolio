import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { projects } from '../data/projects'

export default function Projects() {
  const [hovered, setHovered] = useState<string | null>(null)
  const navigate = useNavigate()

  return (
    <section id="work" style={{ padding: '6rem 3rem' }}>
      <p className="section-label">Selected Work</p>
      <h2 className="section-title">Projects</h2>

      <div className="projects-list">
        {projects.map((p) => (
          <div
            key={p.id}
            className="project-item"
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => navigate(`/projects/${p.id}`)}
            style={{
              background: hovered === p.id ? 'var(--surface)' : 'transparent',
              cursor: 'pointer',
            }}
          >
            <span className="project-num">{p.num}</span>

            <div>
              <p className="project-partner">{p.partner}</p>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.oneliner}</p>
              <div className="project-stack">
                {p.stack.map((s) => (
                  <span key={s} className="stack-tag">{s}</span>
                ))}
              </div>
            </div>

            <div className="project-meta">
              <span className="project-type">{p.type}</span>
              <span className="project-role">
                {p.role.map((r, i) => <span key={i} style={{ display: 'block' }}>{r}</span>)}
              </span>
              <span
                className="project-arrow"
                style={{
                  opacity: hovered === p.id ? 1 : 0,
                  transform: hovered === p.id ? 'translate(0,0)' : 'translate(-4px,4px)',
                }}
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