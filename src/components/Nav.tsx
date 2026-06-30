export default function Nav() {
  return (
    <nav>
      <div className="nav-logo">
        <img src="/assets/Sukaina_Rizwan_Logo.svg" alt="Sukaina Rizwan Logo" className="logo-img" />
      </div>

      <ul className="nav-links">
        {['Work', 'About', 'Contact'].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}