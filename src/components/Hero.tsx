import ThreeScene from './ThreeScene'

const tags = [
  'Unity · Vuforia',
  'React · Vue · Next.js',
  'Blender · After Effects',
  'ASP.NET · Express · MongoDB',
  'Figma · UX Design',
  'Docker · Deployment',
  'C# · TypeScript · Python',
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" />

      <div className="hero-content">
        <div className="hero-copy">
          <p className="hero-eyebrow">Creative Technologist</p>

          <h1 className="hero-headline">
            Design.<br />
            <span className="line2">Code. Create.</span>
          </h1>

          <p className="hero-sub">
            I'm <strong>Sukaina Rizwan</strong> — I build at the intersection of design and technology.
            AR experiences, VR games, political installations, enterprise UX,
            and full-stack applications. From concept to code.
          </p>

          <div className="hero-ctas">
            <a href="#work" className="btn-primary">View Work</a>
            <a href="#contact" className="btn-ghost">Get in Touch</a>
          </div>

          <div className="hero-tags">
            {tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </div>

        <div className="hero-visual" aria-label="3D rotating cube preview">
          <ThreeScene />
        </div>
      </div>
    </section>
  )
}