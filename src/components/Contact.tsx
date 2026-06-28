const links = [
  { label: 'Email', value: 'rizwansukaina@gmail.com', href: 'mailto:rizwansukaina@gmail.com' },
  { label: 'LinkedIn', value: 'linkedin.com/in/sukaina-rizwan', href: 'https://www.linkedin.com/in/sukaina11/' },
  { label: 'GitHub', value: 'github.com/sukaina-rizwan', href: 'https://github.com/SukainaR' },
]

export default function Contact() {
  return (
    <section id="contact">
      <p className="section-label">Get in Touch</p>
      <h2 className="section-title">Let's work together</h2>

      <div className="contact-inner">
        <p className="contact-text">
          I'm currently open to full-time roles and freelance collaborations in Canada and Saudi Arabia.
          If you're working on something interesting — reach out.
        </p>

        <div className="contact-links">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="contact-link"
            >
              <span className="contact-link-label">{link.label}</span>
              <span className="contact-link-val">{link.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
