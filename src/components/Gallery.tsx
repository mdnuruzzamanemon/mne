'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const placeholderImages = Array.from({ length: 9 }, (_, i) => i + 1)

const galleryLabels = [
  'Workspace Setup',
  'Hackathon 2024',
  'Team Meeting',
  'Conference Talk',
  'Office Hours',
  'Startup Launch',
  'Dev Session',
  'Community Event',
  'Milestone Celebration',
]

export default function Gallery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="gallery" className="section" ref={ref} style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '50px' }}
        >
          <div className="section-label">Gallery</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '16px' }}>
            Moments &amp; <span className="gradient-text">Memories</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', lineHeight: 1.7 }}>
            A visual story of the journey — conferences, hackathons, team sessions, and milestone moments.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'auto',
          gap: '16px',
        }} className="gallery-grid">
          {placeholderImages.map((num, i) => (
            <motion.div
              key={num}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ scale: 1.02, zIndex: 1 }}
              style={{
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                position: 'relative',
                aspectRatio: i === 0 ? '2/1' : i === 4 ? '2/1' : '1/1',
                gridColumn: i === 0 ? 'span 2' : i === 4 ? 'span 2' : 'span 1',
                background: `linear-gradient(135deg, 
                  hsl(${240 + i * 20}, 50%, 12%), 
                  hsl(${260 + i * 15}, 40%, 8%))`,
                border: '1px solid var(--border-card)',
                cursor: 'pointer',
                transition: 'box-shadow 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 60px rgba(108,99,255,0.2)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = 'none'
              }}
            >
              {/* Placeholder content */}
              <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: 'rgba(108, 99, 255, 0.15)',
                  border: '1px dashed rgba(108, 99, 255, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.4rem',
                }}>
                  📸
                </div>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.05em',
                }}>
                  {galleryLabels[i]}
                </span>
              </div>

              {/* Hover overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(108,99,255,0.15), rgba(0,212,255,0.1))',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '16px',
                }}
              >
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'rgba(255,255,255,0.8)',
                  letterSpacing: '0.05em',
                }}>
                  {galleryLabels[i]}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Upload hint */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{
            marginTop: '32px',
            padding: '20px 28px',
            background: 'rgba(108, 99, 255, 0.05)',
            border: '1px dashed rgba(108, 99, 255, 0.3)',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <span style={{ fontSize: '1.5rem' }}>💡</span>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              <strong style={{ color: 'var(--accent-primary)' }}>Gallery placeholder</strong> — Replace these with your actual photos by updating the gallery images in the{' '}
              <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-secondary)', fontSize: '0.8rem' }}>Gallery.tsx</code> component.
            </p>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .gallery-grid > div {
            grid-column: span 1 !important;
            aspect-ratio: 1/1 !important;
          }
        }
        @media (max-width: 480px) {
          .gallery-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
