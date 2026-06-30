import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

const SERVICE_ID = 'service_rtg0txw'
const TEMPLATE_ID = 'template_4is5one'
const PUBLIC_KEY = 'RYtgbP3nS2qs5z7kU'

type Status = 'idle' | 'sending' | 'success' | 'error'

const links = [
  { label: 'Email', value: 'rizwansukaina@gmail.com', href: 'mailto:rizwansukaina@gmail.com' },
  { label: 'LinkedIn', value: 'linkedin.com/in/sukaina-rizwan', href: 'https://linkedin.com/in/sukaina-rizwan' },
  { label: 'GitHub', value: 'github.com/sukaina-rizwan', href: 'https://github.com/sukaina-rizwan' },
]

const inputStyle = {
  width: '100%',
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  color: 'var(--text)',
  fontFamily: 'var(--sans)',
  fontSize: '0.9rem',
  fontWeight: 300,
  padding: '0.9rem 1rem',
  outline: 'none',
  transition: 'border-color 0.2s',
  display: 'block',
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [focused, setFocused] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current!, PUBLIC_KEY)
      setStatus('success')
      formRef.current?.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" style={{ padding: '6rem 3rem' }}>
      <p className="section-label">Get in Touch</p>
      <h2 className="section-title">Let's work together</h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '5rem',
        marginTop: '3rem',
        alignItems: 'start',
      }}>

        {/* LEFT — Form */}
        <div>
          <p style={{ fontSize: '0.95rem', color: 'var(--muted)', lineHeight: 1.9, marginBottom: '2.5rem' }}>
            I'm currently open to full-time roles and freelance collaborations
            globally. If you're working on something
            interesting, reach out.
          </p>

          <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* Name */}
            <div>
              <label style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.62rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: focused === 'name' ? 'var(--accent)' : 'var(--muted)',
                display: 'block',
                marginBottom: '0.4rem',
                transition: 'color 0.2s',
              }}>
                Name
              </label>
              <input
                type="text"
                name="from_name"
                required
                placeholder="Your name"
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
                style={{
                  ...inputStyle,
                  borderColor: focused === 'name' ? 'rgba(16,185,129,0.4)' : 'var(--border)',
                }}
              />
            </div>

            {/* Email */}
            <div>
              <label style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.62rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: focused === 'email' ? 'var(--accent)' : 'var(--muted)',
                display: 'block',
                marginBottom: '0.4rem',
                transition: 'color 0.2s',
              }}>
                Email
              </label>
              <input
                type="email"
                name="from_email"
                required
                placeholder="your@email.com"
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                style={{
                  ...inputStyle,
                  borderColor: focused === 'email' ? 'rgba(16,185,129,0.4)' : 'var(--border)',
                }}
              />
            </div>

            {/* Subject */}
            <div>
              <label style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.62rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: focused === 'subject' ? 'var(--accent)' : 'var(--muted)',
                display: 'block',
                marginBottom: '0.4rem',
                transition: 'color 0.2s',
              }}>
                Subject
              </label>
              <input
                type="text"
                name="subject"
                required
                placeholder="What's this about?"
                onFocus={() => setFocused('subject')}
                onBlur={() => setFocused(null)}
                style={{
                  ...inputStyle,
                  borderColor: focused === 'subject' ? 'rgba(16,185,129,0.4)' : 'var(--border)',
                }}
              />
            </div>

            {/* Message */}
            <div>
              <label style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.62rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: focused === 'message' ? 'var(--accent)' : 'var(--muted)',
                display: 'block',
                marginBottom: '0.4rem',
                transition: 'color 0.2s',
              }}>
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project..."
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                style={{
                  ...inputStyle,
                  resize: 'vertical',
                  minHeight: '140px',
                  borderColor: focused === 'message' ? 'rgba(16,185,129,0.4)' : 'var(--border)',
                }}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'sending'}
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontWeight: 700,
                padding: '0.9rem 2rem',
                background: status === 'sending' ? 'var(--muted)' : 'var(--accent)',
                color: '#0a0a0a',
                border: 'none',
                cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                transition: 'opacity 0.2s, background 0.2s',
                alignSelf: 'flex-start',
                marginTop: '0.5rem',
              }}
              onMouseEnter={e => { if (status !== 'sending') e.currentTarget.style.opacity = '0.85' }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {/* Feedback messages */}
            {status === 'success' && (
              <p style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.08em',
                color: 'var(--accent)',
                marginTop: '0.25rem',
              }}>
                ✓ Message sent — I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.08em',
                color: '#ef4444',
                marginTop: '0.25rem',
              }}>
                ✕ Something went wrong. Try emailing me directly.
              </p>
            )}
          </form>
        </div>

        {/* RIGHT — Direct links */}
        <div style={{ paddingTop: '0.5rem' }}>
          <p style={{
            fontFamily: 'var(--mono)',
            fontSize: '0.62rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            marginBottom: '1.5rem',
          }}>
            Or reach me directly
          </p>
          <div style={{ borderTop: '1px solid var(--border)' }}>
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1.25rem 0',
                  borderBottom: '1px solid var(--border)',
                  textDecoration: 'none',
                  color: 'var(--text)',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}
              >
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.85rem', letterSpacing: '0.1em' }}>
                  {link.label}
                </span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: 'var(--muted)' }}>
                  {link.value}
                </span>
              </a>
            ))}
          </div>

          {/* Availability badge */}
          <div style={{
            marginTop: '2rem',
            padding: '1.25rem',
            border: '1px solid rgba(16,185,129,0.2)',
            background: 'rgba(16,185,129,0.04)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
              <span style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: 'var(--accent)',
                display: 'inline-block',
                boxShadow: '0 0 6px var(--accent)',
              }} />
              <span style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
              }}>
                Available for work
              </span>
            </div>
            <p style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--muted)', lineHeight: 1.6 }}>
              Open to full-time roles and freelance globally.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}