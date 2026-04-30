'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const startups = [
  {
    name: 'SOLIDY.IO',
    tagline: 'Building Solid Foundations for Digital Success',
    description: 'SOLIDY.IO is a technology company focused on delivering enterprise-grade software solutions. From scalable backend systems to intuitive frontend experiences, we help businesses solidify their digital infrastructure and achieve sustainable growth through technology.',
    role: 'Founder & Lead Engineer',
    founded: '2024',
    status: 'Active',
    color: '#6c63ff',
    gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
    domain: 'solidy.io',
    focus: ['Enterprise Software', 'Web Applications', 'API Development', 'System Architecture'],
    achievements: [
      'Bootstrapped from zero to first clients',
      'Built scalable multi-tenant architecture',
      'Assembled core engineering team',
      'Delivered enterprise solutions',
    ],
    icon: '◈',
  },
  {
    name: 'PiRhoTech',
    tagline: 'Where Math Meets Technology',
    description: 'PiRhoTech is a technology venture that bridges mathematical thinking with software engineering. We develop innovative software products with a focus on precision, performance, and problem-solving. The name reflects our philosophy — approaching tech with the rigor of mathematics.',
    role: 'Co-Founder & CTO',
    founded: '2023',
    status: 'Active',
    color: '#00d4ff',
    gradient: 'linear-gradient(135deg, #00d4ff, #0099cc)',
    domain: 'pirhotech.com',
    focus: ['Product Development', 'Tech Innovation', 'Data Solutions', 'Software Consulting'],
    achievements: [
      'Co-founded with strong technical vision',
      'Delivered multiple product iterations',
      'Built engineering culture from scratch',
      'Expanded to consulting services',
    ],
    icon: 'π',
  },
]

export default function Startups() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="startups" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '60px' }}
        >
          <div className="section-label">Ventures</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '16px' }}>
            Startups I&apos;ve <span className="gradient-text">Founded</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', lineHeight: 1.7 }}>
            Beyond engineering, I&apos;m building companies. Two active ventures pushing the boundaries of what&apos;s possible with technology in Bangladesh and beyond.
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {startups.map((startup, i) => (
            <motion.div
              key={startup.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.2 }}
              style={{
                background: 'var(--bg-card)',
                border: `1px solid ${startup.color}20`,
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* Top gradient strip */}
              <div style={{
                height: '4px',
                background: startup.gradient,
              }} />

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0',
              }} className="startup-grid">
                {/* Left info */}
                <div style={{
                  padding: '40px',
                  borderRight: `1px solid ${startup.color}10`,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                    <div style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '16px',
                      background: startup.gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.8rem',
                      fontWeight: 800,
                      color: 'white',
                      fontFamily: 'var(--font-sans)',
                      boxShadow: `0 8px 24px ${startup.color}30`,
                    }}>
                      {startup.icon}
                    </div>
                    <div>
                      <h3 style={{
                        fontSize: '1.6rem',
                        fontWeight: 800,
                        fontFamily: 'var(--font-sans)',
                        background: startup.gradient,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}>
                        {startup.name}
                      </h3>
                      <div style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                      }}>
                        {startup.domain}
                      </div>
                    </div>
                  </div>

                  <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    fontStyle: 'italic',
                    marginBottom: '16px',
                    fontWeight: 500,
                  }}>
                    &quot;{startup.tagline}&quot;
                  </p>

                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '24px' }}>
                    {startup.description}
                  </p>

                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <div style={{
                      padding: '8px 16px',
                      background: `${startup.color}10`,
                      border: `1px solid ${startup.color}30`,
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.8rem',
                    }}>
                      <span style={{ color: 'var(--text-muted)', marginRight: '6px' }}>Role:</span>
                      <span style={{ color: startup.color, fontWeight: 600 }}>{startup.role}</span>
                    </div>
                    <div style={{
                      padding: '8px 16px',
                      background: `${startup.color}10`,
                      border: `1px solid ${startup.color}30`,
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.8rem',
                    }}>
                      <span style={{ color: 'var(--text-muted)', marginRight: '6px' }}>Founded:</span>
                      <span style={{ color: startup.color, fontWeight: 600 }}>{startup.founded}</span>
                    </div>
                    <div style={{
                      padding: '8px 16px',
                      background: 'rgba(0,255,136,0.1)',
                      border: '1px solid rgba(0,255,136,0.3)',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.8rem',
                    }}>
                      <span style={{ color: 'var(--accent-green)' }}>● {startup.status}</span>
                    </div>
                  </div>
                </div>

                {/* Right - Focus & Achievements */}
                <div style={{ padding: '40px' }}>
                  <div style={{ marginBottom: '28px' }}>
                    <h4 style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: startup.color,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      marginBottom: '14px',
                    }}>
                      // Focus Areas
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {startup.focus.map((f) => (
                        <span key={f} style={{
                          padding: '6px 14px',
                          background: `${startup.color}08`,
                          border: `1px solid ${startup.color}20`,
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.8rem',
                          color: 'var(--text-secondary)',
                        }}>
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: startup.color,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      marginBottom: '14px',
                    }}>
                      // Key Milestones
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {startup.achievements.map((achievement, j) => (
                        <motion.div
                          key={achievement}
                          initial={{ opacity: 0, x: 10 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.5 + i * 0.2 + j * 0.08 }}
                          style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
                        >
                          <div style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: `${startup.color}20`,
                            border: `1px solid ${startup.color}40`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}>
                            <span style={{ color: startup.color, fontSize: '0.65rem' }}>✓</span>
                          </div>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{achievement}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Decorative element */}
                  <div style={{
                    marginTop: '32px',
                    padding: '20px',
                    background: `${startup.color}06`,
                    borderRadius: 'var(--radius-lg)',
                    border: `1px dashed ${startup.color}20`,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.8,
                  }}>
                    <span style={{ color: startup.color }}>const</span> {startup.name.toLowerCase().replace('.', '_')} = {'{'}
                    <br />
                    &nbsp;&nbsp;status: <span style={{ color: 'var(--accent-green)' }}>&apos;building&apos;</span>,
                    <br />
                    &nbsp;&nbsp;vision: <span style={{ color: startup.color }}>&apos;global&apos;</span>,
                    <br />
                    &nbsp;&nbsp;founded_in: <span style={{ color: 'var(--accent-orange)' }}>&apos;Bangladesh&apos;</span>
                    <br />
                    {'}'}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .startup-grid {
            grid-template-columns: 1fr !important;
          }
          .startup-grid > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid rgba(108,99,255,0.1);
          }
          .startup-grid > div {
            padding: 28px !important;
          }
        }
      `}</style>
    </section>
  )
}
