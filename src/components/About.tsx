'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function StatCard({ value, label, icon }: { value: string; label: string; icon: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      whileHover={{ scale: 1.03, y: -4 }}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-card)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,99,255,0.4)'
        ;(e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-hover)'
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-card)'
        ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
      }}
    >
      <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{icon}</div>
      <div className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-sans)' }}>{value}</div>
      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>{label}</div>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const details = [
    { label: 'Location', value: 'Dhaka, Bangladesh', icon: '📍' },
    { label: 'Education', value: 'B.Sc. Computer Science', icon: '🎓' },
    { label: 'SSC', value: 'K.C.V.N High School (2017)', icon: '🏫' },
    { label: 'HSC', value: 'Cantonment College, Jashore (2019)', icon: '📚' },
    { label: 'Languages', value: 'Bangla, English, Hindi', icon: '🌐' },
    { label: 'Status', value: 'Open to Collaboration', icon: '✅' },
  ]

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">About Me</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '16px' }}>
            The Person Behind <span className="gradient-text">The Code</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '60px', lineHeight: 1.7 }}>
            A driven engineer from Bangladesh with a vision to build technology that matters at scale.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }} className="about-grid">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-card)',
                borderRadius: 'var(--radius-xl)',
                padding: '36px',
                marginBottom: '24px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Decorative top strip */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: 'var(--gradient-primary)',
              }} />

              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '16px' }}>
                👋 Hello, World!
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '16px' }}>
                I&apos;m <strong style={{ color: 'var(--text-primary)' }}>Nuruzzaman Emon</strong>, a passionate Full-Stack Software Engineer
                from Dangmorka, Daulatpur, Kushtia, Bangladesh — now based in Dhaka. I specialize in building
                scalable web applications with a deep focus on backend architecture and real-time systems.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '16px' }}>
                Beyond writing code, I&apos;m a <strong style={{ color: 'var(--accent-primary)' }}>startup founder</strong> with a vision to build
                successful tech businesses and a scalable startup ecosystem. I believe technology should solve real
                problems at real scale.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                My father, <strong style={{ color: 'var(--text-primary)' }}>Abdul Alim Sachchu</strong>, a journalist and Chairman of
                Daulatpur Press Club, inspired my love for communication and impact — which I channel through technology.
              </p>
            </motion.div>

            {/* Personal details grid */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
              }}
            >
              {details.map((d, i) => (
                <motion.div
                  key={d.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.07 }}
                  style={{
                    padding: '14px 16px',
                    background: 'rgba(108, 99, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {d.icon} {d.label}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                    {d.value}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right */}
          <div>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
              <StatCard value="3+" label="Years Experience" icon="⚡" />
              <StatCard value="2" label="Startups Founded" icon="🚀" />
              <StatCard value="20+" label="Projects Delivered" icon="🛠️" />
              <StatCard value="∞" label="Lines of Code" icon="💻" />
            </div>

            {/* Vision card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              style={{
                background: 'linear-gradient(135deg, rgba(108,99,255,0.1), rgba(0,212,255,0.05))',
                border: '1px solid rgba(108,99,255,0.2)',
                borderRadius: 'var(--radius-xl)',
                padding: '28px',
              }}
            >
              <h4 style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>
                // Vision &amp; Mission
              </h4>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                &quot;My goal is to build <strong style={{ color: 'var(--text-primary)' }}>successful tech businesses</strong> and a
                scalable startup ecosystem that empowers the next generation of developers and entrepreneurs
                from Bangladesh and beyond.&quot;
              </p>
              <div style={{ marginTop: '20px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['System Design', 'Backend Arch.', 'Real-time Systems', 'Startups'].map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  )
}
