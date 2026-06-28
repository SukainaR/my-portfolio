const items = [
  'AR Development', 'VR Games', 'Projection Mapping', 'UX Design',
  'Full Stack', '3D Modeling', 'Interactive Installation',
  'React · Vue · Next.js', 'Unity · Blender', 'Figma',
  'AR Development', 'VR Games', 'Projection Mapping', 'UX Design',
  'Full Stack', '3D Modeling', 'Interactive Installation',
  'React · Vue · Next.js', 'Unity · Blender', 'Figma',
]

export default function Marquee() {
  return (
    <div className="marquee-wrap">
      <div className="marquee-inner">
        {items.concat(items).map((item, i) => (
          <span key={`${item}-${i}`}>
            {item}
            <span className="dot"> ✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}