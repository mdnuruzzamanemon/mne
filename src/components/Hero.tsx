'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const ROLES = [
  'Full-Stack Engineer',
  'Backend Architect',
  'Startup Founder',
  'System Designer',
  'Tech Leader',
]

function TypingText({ texts }: { texts: string[] }) {
  const [current, setCurrent] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const text = texts[current]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && displayed.length < text.length) {
      timeout = setTimeout(() => setDisplayed(text.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === text.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setCurrent((c) => (c + 1) % texts.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, current, texts])

  return (
    <span style={{ color: 'var(--accent-secondary)' }}>
      {displayed}
      <span style={{ animation: 'code-blink 0.8s step-end infinite', color: 'var(--accent-primary)' }}>|</span>
    </span>
  )
}

function FloatingOrb({ style }: { style: React.CSSProperties }) {
  return (
    <div
      style={{
        position: 'absolute',
        borderRadius: '50%',
        filter: 'blur(80px)',
        animation: 'float-orb 8s ease-in-out infinite',
        ...style,
      }}
    />
  )
}

function CodeBlock() {
  const lines = [
    { indent: 0, text: 'const emon = {', color: 'var(--text-primary)' },
    { indent: 1, text: "name: 'Md Nuruzzaman Emon',", color: 'var(--accent-secondary)' },
    { indent: 1, text: "role: 'Software Engineer',", color: 'var(--accent-secondary)' },
    { indent: 1, text: "location: 'Dhaka, Bangladesh',", color: 'var(--accent-secondary)' },
    { indent: 1, text: 'startups: [', color: 'var(--text-primary)' },
    { indent: 2, text: "'SOLIDY.IO', 'PiRhoTech'", color: 'var(--accent-orange)' },
    { indent: 1, text: '],', color: 'var(--text-primary)' },
    { indent: 1, text: "passion: 'Building scalable systems',", color: 'var(--accent-secondary)' },
    { indent: 1, text: "status: 'Open to collaboration',", color: 'var(--accent-green)' },
    { indent: 0, text: '}', color: 'var(--text-primary)' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: 'rgba(10, 10, 20, 0.8)',
        border: '1px solid rgba(108, 99, 255, 0.2)',
        borderRadius: '16px',
        padding: '24px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.82rem',
        lineHeight: '1.8',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(108,99,255,0.1)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Window buttons */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f57' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#febc2e' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#28c840' }} />
        <span style={{ marginLeft: '8px', color: 'var(--text-muted)', fontSize: '0.75rem' }}>emon.config.ts</span>
      </div>
      {lines.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 + i * 0.08 }}
          style={{
            paddingLeft: `${line.indent * 20}px`,
            color: line.color,
          }}
        >
          <span style={{ color: 'var(--text-muted)', marginRight: '16px', userSelect: 'none', fontSize: '0.7rem' }}>
            {String(i + 1).padStart(2, '0')}
          </span>
          {line.text}
        </motion.div>
      ))}
      {/* Glow effect */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '60px',
        background: 'linear-gradient(transparent, rgba(108,99,255,0.05))',
        pointerEvents: 'none',
      }} />
    </motion.div>
  )
}

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="grid-bg"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
      }}
    >
      {/* Background Orbs */}
      <FloatingOrb style={{ width: '600px', height: '600px', background: 'rgba(108, 99, 255, 0.15)', top: '-100px', left: '-200px', animationDelay: '0s' }} />
      <FloatingOrb style={{ width: '400px', height: '400px', background: 'rgba(0, 212, 255, 0.1)', top: '20%', right: '-100px', animationDelay: '-3s' }} />
      <FloatingOrb style={{ width: '300px', height: '300px', background: 'rgba(255, 107, 107, 0.08)', bottom: '10%', left: '30%', animationDelay: '-5s' }} />

      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
        }}
        className="hero-grid">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{ marginBottom: '20px' }}
            >
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                background: 'rgba(0, 255, 136, 0.08)',
                border: '1px solid rgba(0, 255, 136, 0.2)',
                borderRadius: 'var(--radius-full)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--accent-green)',
                letterSpacing: '0.05em',
              }}>
                <span style={{ width: '6px', height: '6px', background: 'var(--accent-green)', borderRadius: '50%', animation: 'pulse-glow 2s infinite' }} />
                Available for Projects
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '12px' }}
            >
              Md Nuruzzaman
              <br />
              <span className="gradient-text">Emon</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                fontFamily: 'var(--font-mono)',
                fontWeight: 500,
                marginBottom: '24px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <TypingText texts={ROLES} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1rem',
                lineHeight: 1.7,
                marginBottom: '36px',
                maxWidth: '480px',
              }}
            >
              Building scalable web applications and leading tech ventures from Bangladesh.
              Founder of <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>SOLIDY.IO</span> &{' '}
              <span style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>PiRhoTech</span>.
              Passionate about system design, backend architecture, and real-time systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}
            >
              <motion.a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-primary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                View My Work
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.a>
              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-secondary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Get In Touch
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{ display: 'flex', gap: '32px', marginTop: '48px', paddingTop: '32px', borderTop: '1px solid var(--border-card)' }}
            >
              {[
                { num: '3+', label: 'Years Experience' },
                { num: '2', label: 'Startups Founded' },
                { num: '20+', label: 'Projects Built' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-sans)' }} className="gradient-text">
                    {stat.num}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Code Block */}
          <div>
            <CodeBlock />
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={scrollToAbout}
          style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--text-muted)',
            fontSize: '0.75rem',
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.1em',
          }}
        >
          <span>SCROLL</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
              width: '1px',
              height: '40px',
              background: 'linear-gradient(to bottom, var(--accent-primary), transparent)',
            }}
          />
        </motion.button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  )
}
