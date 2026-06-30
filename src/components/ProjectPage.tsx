import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import { projects } from '../data/projects'

export default function ProjectPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find(p => p.id === id)
  const base = import.meta.env.BASE_URL

  // Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  // Close on Escape, navigate with arrow keys
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (lightboxIndex === null) return
    if (e.key === 'Escape') setLightboxIndex(null)
    if (e.key === 'ArrowRight') setLightboxIndex(i => i !== null && i < galleryImages.length - 1 ? i + 1 : i)
    if (e.key === 'ArrowLeft') setLightboxIndex(i => i !== null && i > 0 ? i - 1 : i)
  }, [lightboxIndex])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [lightboxIndex])

  if (!project) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.5rem',
      }}>
        <p style={{ fontFamily: 'var(--mono)', color: 'var(--muted)', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
          PROJECT NOT FOUND
        </p>
        <button onClick={() => navigate('/')} style={{
          fontFamily: 'var(--mono)',
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          padding: '0.9rem 2rem',
          background: 'var(--accent)',
          color: '#0a0a0a',
          border: 'none',
          cursor: 'pointer',
          fontWeight: 700,
        }}>
          Back to Home
        </button>
      </div>
    )
  }

  const images = Array.from({ length: project.imageCount }, (_, i) =>
    `${base}projects/${project.id}/${String(i + 1).padStart(2, '0')}.jpg`
  )

  // Gallery = all images except hero (index 0)
  const galleryImages = images.slice(1)

  const getGoogleDrivePreviewUrl = (url: string) => {
    const match = url.match(/\/d\/([^/]+)/)
    return match ? `https://drive.google.com/file/d/${match[1]}/preview` : url
  }

  const videoSrc = project.videoUrl ?? `${base}projects/${project.id}/video.mp4`
  const isDriveVideo = Boolean(project.videoUrl?.includes('drive.google.com'))
  const drivePreviewUrl = isDriveVideo ? getGoogleDrivePreviewUrl(project.videoUrl!) : ''

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--text)' }}>

      {/* ── LIGHTBOX ── */}
      {lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background: 'rgba(0,0,0,0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Close button */}
          <button
            onClick={() => setLightboxIndex(null)}
            style={{
              position: 'absolute',
              top: '1.5rem',
              right: '1.5rem',
              fontFamily: 'var(--mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'rgba(240,237,232,0.5)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s',
              zIndex: 1000,
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#f0ede8')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(240,237,232,0.5)')}
          >
            ✕ Close
          </button>

          {/* Counter */}
          <span style={{
            position: 'absolute',
            top: '1.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: 'var(--mono)',
            fontSize: '0.68rem',
            letterSpacing: '0.15em',
            color: 'rgba(240,237,232,0.4)',
          }}>
            {lightboxIndex + 1} / {galleryImages.length}
          </span>

          {/* Prev arrow */}
          {lightboxIndex > 0 && (
            <button
              onClick={e => { e.stopPropagation(); setLightboxIndex(lightboxIndex - 1) }}
              style={{
                position: 'absolute',
                left: '1.5rem',
                top: '50%',
                transform: 'translateY(-50%)',
                fontFamily: 'var(--mono)',
                fontSize: '1.5rem',
                color: 'rgba(240,237,232,0.4)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.2s',
                padding: '1rem',
                zIndex: 1000,
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#10b981')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(240,237,232,0.4)')}
            >
              ←
            </button>
          )}

          {/* Image — stop click propagation so clicking image doesn't close */}
          <img
            src={galleryImages[lightboxIndex]}
            alt={`${project.title} — ${lightboxIndex + 2}`}
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: '90vw',
              maxHeight: '85vh',
              objectFit: 'contain',
              display: 'block',
              userSelect: 'none',
            }}
          />

          {/* Next arrow */}
          {lightboxIndex < galleryImages.length - 1 && (
            <button
              onClick={e => { e.stopPropagation(); setLightboxIndex(lightboxIndex + 1) }}
              style={{
                position: 'absolute',
                right: '1.5rem',
                top: '50%',
                transform: 'translateY(-50%)',
                fontFamily: 'var(--mono)',
                fontSize: '1.5rem',
                color: 'rgba(240,237,232,0.4)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.2s',
                padding: '1rem',
                zIndex: 1000,
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#10b981')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(240,237,232,0.4)')}
            >
              →
            </button>
          )}
        </div>
      )}

      {/* TOP NAV BAR */}
      <div style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.25rem 3rem',
        background: 'rgba(10,10,10,0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
      }}>
        <button
          onClick={() => navigate('/')}
          style={{
            fontFamily: 'var(--mono)',
            fontSize: '0.72rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'color 0.2s',
            padding: 0,
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
        >
          ← Back
        </button>

        <span style={{
          fontFamily: 'var(--mono)',
          fontSize: '0.72rem',
          letterSpacing: '0.1em',
          color: 'var(--muted)',
          textTransform: 'uppercase',
        }}>
          {project.num} / 07
        </span>

        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {(() => {
            const idx = projects.findIndex(p => p.id === id)
            return (
              <>
                {idx > 0 && (
                  <button
                    onClick={() => navigate(`/projects/${projects[idx - 1].id}`)}
                    style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
                  >
                    ← Prev
                  </button>
                )}
                {idx < projects.length - 1 && (
                  <button
                    onClick={() => navigate(`/projects/${projects[idx + 1].id}`)}
                    style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
                  >
                    Next →
                  </button>
                )}
              </>
            )
          })()}
        </div>
      </div>

      {/* HERO IMAGE */}
      <div style={{ paddingTop: '5rem' }}>
        <div style={{
          width: '100%',
          height: '60vh',
          background: 'var(--surface)',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <img
            src={images[0]}
            alt={project.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              opacity: 0.85,
            }}
            onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
          <div style={{
            position: 'absolute',
            bottom: 0, left: 0, right: 0,
            height: '50%',
            background: 'linear-gradient(to bottom, transparent, var(--bg))',
          }} />
        </div>

        {/* HEADER INFO */}
        <div style={{ padding: '3rem 3rem 0' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '2rem',
            alignItems: 'flex-start',
          }}>
            <div>
              <p style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginBottom: '0.75rem',
              }}>
                {project.partner}
              </p>
              <h1 style={{
                fontFamily: 'var(--mono)',
                fontSize: 'clamp(1.8rem, 4vw, 3.2rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                marginBottom: '1rem',
              }}>
                {project.title}
              </h1>
              <p style={{
                fontSize: '1rem',
                color: 'var(--muted)',
                maxWidth: '640px',
                lineHeight: 1.85,
              }}>
                {project.oneliner}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '0.5rem' }}>
              {project.liveLink && (
                <a href={project.liveLink} target="_blank" rel="noreferrer"
                  style={{
                    fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em',
                    textTransform: 'uppercase', padding: '0.75rem 1.5rem',
                    background: 'var(--accent)', color: '#0a0a0a', textDecoration: 'none',
                    fontWeight: 700, whiteSpace: 'nowrap', transition: 'opacity 0.2s', display: 'inline-block',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                >
                  View Live ↗
                </a>
              )}
              {project.figmaLink && project.figmaLink !== 'YOUR_FIGMA_LINK_HERE' && (
                <a href={project.figmaLink} target="_blank" rel="noreferrer"
                  style={{
                    fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em',
                    textTransform: 'uppercase', padding: '0.75rem 1.5rem',
                    border: '1px solid var(--border)', color: 'var(--text)',
                    textDecoration: 'none', whiteSpace: 'nowrap',
                    transition: 'border-color 0.2s, color 0.2s', display: 'inline-block',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)' }}
                >
                  View Figma ↗
                </a>
              )}
            </div>
          </div>
        </div>

        {/* ROLE + STACK STRIP */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          margin: '3rem 3rem 0',
          border: '1px solid var(--border)',
        }}>
          {[
            { label: 'Type', value: project.type },
            { label: 'Role', value: project.role.join(' · ') },
            { label: 'Stack', value: project.stack.join(' · ') },
          ].map(({ label, value }, i) => (
            <div key={label} style={{
              padding: '1.25rem 1.5rem',
              borderRight: i < 2 ? '1px solid var(--border)' : 'none',
            }}>
              <p style={{
                fontFamily: 'var(--mono)', fontSize: '0.58rem', letterSpacing: '0.15em',
                textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem',
              }}>
                {label}
              </p>
              <p style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: 'var(--muted)', lineHeight: 1.6 }}>
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* DESCRIPTION */}
        <div style={{ padding: '3rem 3rem 0', maxWidth: '780px' }}>
          <p style={{
            fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.15em',
            textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem',
            display: 'flex', alignItems: 'center', gap: '0.75rem',
          }}>
            <span style={{ display: 'inline-block', width: '1.5rem', height: '1px', background: 'var(--accent)' }} />
            About the Project
          </p>
          <p style={{ fontSize: '0.95rem', color: 'var(--muted)', lineHeight: 1.95 }}>
            {project.description}
          </p>
        </div>

        {/* VIDEO */}
        {project.hasVideo && (
          <div style={{ padding: '3rem 3rem 0' }}>
            <p style={{
              fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.15em',
              textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1.5rem',
              display: 'flex', alignItems: 'center', gap: '0.75rem',
            }}>
              <span style={{ display: 'inline-block', width: '1.5rem', height: '1px', background: 'var(--accent)' }} />
              Video
            </p>
            {isDriveVideo ? (
              <>
                <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
                  <iframe
                    src={drivePreviewUrl}
                    title={`${project.title} video`}
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      border: 'none',
                    }}
                  />
                </div>
                <p style={{
                  fontFamily: 'var(--mono)',
                  fontSize: '0.82rem',
                  color: 'var(--muted)',
                  marginTop: '1rem',
                  lineHeight: 1.6,
                }}>
                  If the embedded video does not appear, open it directly on Google Drive:
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'var(--accent)', marginLeft: '0.35rem', textDecoration: 'underline' }}
                  >
                    Watch on Google Drive
                  </a>
                </p>
              </>
            ) : (
              <video
                controls
                controlsList="nodownload"
                disablePictureInPicture
                onContextMenu={(e) => e.preventDefault()}
                style={{ width: '100%', maxHeight: '540px', background: 'var(--surface)', display: 'block' }}
              >
                <source src={videoSrc} type="video/mp4" />
              </video>
            )}
          </div>
        )}

        {/* GALLERY */}
        {galleryImages.length > 0 && (
          <div style={{ padding: '3rem 3rem 0' }}>
            <p style={{
              fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.15em',
              textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem',
              display: 'flex', alignItems: 'center', gap: '0.75rem',
            }}>
              <span style={{ display: 'inline-block', width: '1.5rem', height: '1px', background: 'var(--accent)' }} />
              Gallery
            </p>
            <p style={{
              fontFamily: 'var(--mono)', fontSize: '0.6rem', letterSpacing: '0.1em',
              color: 'var(--muted)', marginBottom: '1.5rem',
            }}>
              Click any image to view fullscreen · Use ← → keys to navigate
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem',
            }}>
              {galleryImages.map((src, i) => (
                <div
                  key={i}
                  onClick={() => setLightboxIndex(i)}
                  style={{
                    position: 'relative',
                    cursor: 'zoom-in',
                    overflow: 'hidden',
                    background: 'var(--surface)',
                  }}
                  onMouseEnter={e => {
                    const overlay = e.currentTarget.querySelector('.gallery-overlay') as HTMLElement
                    if (overlay) overlay.style.opacity = '1'
                  }}
                  onMouseLeave={e => {
                    const overlay = e.currentTarget.querySelector('.gallery-overlay') as HTMLElement
                    if (overlay) overlay.style.opacity = '0'
                  }}
                >
                  <img
                    src={src}
                    alt={`${project.title} — ${i + 2}`}
                    style={{
                      width: '100%',
                      aspectRatio: '16/9',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.3s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.02)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                    onError={e => {
                      const el = e.target as HTMLImageElement
                      if (el.parentElement) el.parentElement.style.display = 'none'
                    }}
                  />
                  {/* Hover overlay hint */}
                  <div
                    className="gallery-overlay"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(16,185,129,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: 0,
                      transition: 'opacity 0.2s',
                      pointerEvents: 'none',
                    }}
                  >
                    <span style={{
                      fontFamily: 'var(--mono)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'var(--accent)',
                      background: 'rgba(10,10,10,0.8)',
                      padding: '0.4rem 0.9rem',
                    }}>
                      ⊕ Expand
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NEXT PROJECT */}
        {(() => {
          const idx = projects.findIndex(p => p.id === id)
          const next = projects[idx + 1]
          if (!next) return null
          return (
            <div
              style={{
                margin: '5rem 3rem 0',
                borderTop: '1px solid var(--border)',
                padding: '3rem 0',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'color 0.2s',
              }}
              onClick={() => navigate(`/projects/${next.id}`)}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}
            >
              <div>
                <p style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem' }}>
                  Next Project
                </p>
                <p style={{ fontFamily: 'var(--mono)', fontSize: '1.4rem', fontWeight: 700 }}>
                  {next.title}
                </p>
              </div>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '2rem', color: 'var(--accent)' }}>→</span>
            </div>
          )
        })()}

        <div style={{ height: '5rem' }} />
      </div>
    </div>
  )
}