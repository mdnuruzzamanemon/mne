'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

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
          ; (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-hover)'
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-card)'
          ; (e.currentTarget as HTMLElement).style.boxShadow = 'none'
      }}
    >
      <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{icon}</div>
      <div className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-sans)' }}>{value}</div>
      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>{label}</div>
    </motion.div>
  )
}

function FamilyMember({ icon, name, relation, note }: { icon: string; name: string; relation: string; note?: string }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 14px',
      background: 'rgba(108, 99, 255, 0.05)',
      border: '1px solid rgba(108, 99, 255, 0.12)',
      borderRadius: '12px',
    }}>
      <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{icon}</span>
      <div>
        <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-primary)' }}>{name}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)', marginTop: '1px' }}>{relation}</div>
        {note && <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '2px' }}>{note}</div>}
      </div>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [expanded, setExpanded] = useState(false)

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

              {/* Always-visible family teaser */}
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '20px' }}>
                I come from a close-knit family. My father,{' '}
                <strong style={{ color: 'var(--text-primary)' }}>Abdul Alim Sachchu</strong> — a journalist and
                Chairman of Daulatpur Press Club — and my mother,{' '}
                <strong style={{ color: 'var(--text-primary)' }}>Mst. Shahina Akhtar</strong>, instilled in me
                the values of discipline, curiosity, and impact.
              </p>

              {/* Read More toggle */}
              <motion.button
                onClick={() => setExpanded(v => !v)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 18px',
                  background: expanded ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.08)',
                  border: '1px solid rgba(108,99,255,0.3)',
                  borderRadius: 'var(--radius-full)',
                  color: 'var(--accent-primary)',
                  fontSize: '0.83rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  transition: 'all 0.2s ease',
                  marginBottom: expanded ? '20px' : '0',
                }}
              >
                {expanded ? '↑ Read Less' : '↓ Read More'}
                <motion.span
                  animate={{ rotate: expanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ display: 'inline-block', fontSize: '0.75rem' }}
                >
                  ▾
                </motion.span>
              </motion.button>

              {/* Expandable family section */}
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    key="family-section"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{
                      paddingTop: '4px',
                      borderTop: '1px solid var(--border-subtle)',
                      marginTop: '4px',
                    }}>
                      <h4 style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--accent-secondary)',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '14px',
                        marginTop: '20px',
                      }}>
                        // Family Background
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <FamilyMember
                          icon="👨"
                          name="Abdul Alim Sachchu"
                          relation="Father · Businessman & Journalist"
                          note="Chairman, Daulatpur Press Club (D.P.C.)"
                        />
                        <FamilyMember
                          icon="👩"
                          name="Mst. Shahina Akhtar"
                          relation="Mother · Housewife"
                        />
                        <FamilyMember
                          icon="👧"
                          name="Esrat Jahan Emi"
                          relation="Elder Sister"
                        />
                        <FamilyMember
                          icon="👦"
                          name="Md Mutasaddik Limon"
                          relation="Younger Brother"
                        />
                      </div>

                      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.88rem', marginTop: '18px' }}>
                        Growing up surrounded by a journalist father&apos;s stories and a supportive family shaped my
                        perspective — I approach technology not just as a craft, but as a means of communication
                        and positive change in society.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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
