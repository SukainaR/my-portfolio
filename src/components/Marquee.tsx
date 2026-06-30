const items = [
   'Design without code is a sketch', 'Code without design is a tool', 'I build the full experience', 'from the first pixel to....', 'the last interaction.'
]

export default function Marquee() {
  return (
    <div className="marquee-wrap">
      <div className="marquee-inner">
        {items.concat(items).map((item, i) => (
          <span key={`${item}-${i}`} className="marquee-item">
            <span className="marquee-text">{item}</span>
            <span className="dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}