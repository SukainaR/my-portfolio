import logo from '../assets/Sukaina_Rizwan_Logo.svg?url';

export default function Nav() {
  return (
    <nav>
      <div className="nav-logo">
        <img src={logo} alt="Sukaina Rizwan Logo" className="logo-img" />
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