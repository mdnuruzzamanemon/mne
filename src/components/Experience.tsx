'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const experiences = [
  {
    period: '2024 – Present',
    role: 'Software Engineer',
    company: 'Global Info-Tech Systems Ltd.',
    type: 'Full-time',
    description: 'Working as a Software Engineer delivering full-stack solutions for enterprise clients. Designing and developing scalable backend services, REST APIs, and modern frontend interfaces while collaborating with cross-functional teams on high-impact software products.',
    tags: ['Node.js', 'React', 'PostgreSQL', 'TypeScript', 'REST API'],
    color: '#00ff88',
    icon: '🏢',
    current: true,
  },
  {
    period: '2024 – Present',
    role: 'Founder & Lead Engineer',
    company: 'SOLIDY.IO',
    type: 'Startup',
    description: 'Founded and leading the technical vision of SOLIDY.IO. Architecting scalable backend systems, defining product roadmap, and building the core engineering team. Focused on delivering enterprise-grade solutions.',
    tags: ['Node.js', 'React', 'PostgreSQL', 'Docker', 'System Design'],
    color: '#6c63ff',
    icon: '🚀',
    current: true,
  },
  {
    period: '2023 – Present',
    role: 'Founder & CTO',
    company: 'PiRhoTech',
    type: 'Startup',
    description: 'Founded PiRhoTech, a technology venture focused on building innovative software products. Driving the full technical vision — from architecture design and engineering culture to product strategy and team leadership.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'AWS', 'Microservices'],
    color: '#00d4ff',
    icon: '⚡',
    current: true,
  },
  {
    period: '2022 – 2024',
    role: 'Full-Stack Developer',
    company: 'Freelance & Contract',
    type: 'Contract',
    description: 'Delivered multiple full-stack web applications for clients across different industries. Built RESTful APIs, designed database schemas, implemented responsive frontend interfaces with React and Next.js, and managed projects end-to-end.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'REST API'],
    color: '#ff9f43',
    icon: '💼',
    current: false,
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '60px' }}
        >
          <div className="section-label">Career Journey</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '16px' }}>
            Experience &amp; <span className="gradient-text">Timeline</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', lineHeight: 1.7 }}>
            From freelance builder to startup founder and full-time engineer — a journey driven by curiosity, code, and vision.
          </p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
            style={{
              position: 'absolute',
              left: '200px',
              top: 0,
              bottom: 0,
              width: '2px',
              background: 'linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary), transparent)',
              transformOrigin: 'top',
            }}
            className="timeline-line"
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company + exp.role}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              style={{
                display: 'flex',
                gap: '40px',
                marginBottom: '32px',
                position: 'relative',
              }}
              className="timeline-item"
            >
              {/* Date */}
              <div style={{
                width: '160px',
                minWidth: '160px',
                textAlign: 'right',
                paddingTop: '24px',
              }} className="timeline-date">
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                }}>
                  {exp.period}
                </span>
              </div>

              {/* Dot */}
              <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', paddingTop: '24px' }} className="timeline-dot-wrapper">
                <motion.div
                  whileHover={{ scale: 1.3 }}
                  style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    background: exp.color,
                    border: '3px solid var(--bg-primary)',
                    boxShadow: `0 0 0 3px ${exp.color}30, 0 0 20px ${exp.color}40`,
                    marginLeft: '-6px',
                    zIndex: 1,
                    flexShrink: 0,
                    animation: exp.current ? 'pulse-glow 2s infinite' : 'none',
                  }}
                />
              </div>

              {/* Content Card */}
              <motion.div
                whileHover={{ scale: 1.01, x: 4 }}
                style={{
                  flex: 1,
                  background: 'var(--bg-card)',
                  border: `1px solid ${exp.color}20`,
                  borderRadius: 'var(--radius-xl)',
                  padding: '28px',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${exp.color}50`
                  ;(e.currentTarget as HTMLElement).style.boxShadow = `0 8px 40px ${exp.color}10`
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${exp.color}20`
                  ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
                }}
              >
                {/* Top accent */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '4px',
                  height: '100%',
                  background: exp.color,
                  borderRadius: '4px 0 0 4px',
                }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontSize: '1.2rem' }}>{exp.icon}</span>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{exp.role}</h3>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: exp.color, fontWeight: 600 }}>{exp.company}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{
                      padding: '4px 12px',
                      background: `${exp.color}15`,
                      border: `1px solid ${exp.color}30`,
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.72rem',
                      color: exp.color,
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 600,
                    }}>
                      {exp.type}
                    </span>
                    {exp.current && (
                      <span style={{
                        padding: '4px 10px',
                        background: 'rgba(0,255,136,0.1)',
                        border: '1px solid rgba(0,255,136,0.3)',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.7rem',
                        color: 'var(--accent-green)',
                        fontFamily: 'var(--font-mono)',
                      }}>
                        ● Active
                      </span>
                    )}
                  </div>
                </div>

                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '16px' }}>
                  {exp.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tag" style={{ fontSize: '0.72rem' }}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line { display: none !important; }
          .timeline-date { display: none !important; }
          .timeline-dot-wrapper { display: none !important; }
          .timeline-item { flex-direction: column !important; gap: 0 !important; }
        }
      `}</style>
    </section>
  )
}
