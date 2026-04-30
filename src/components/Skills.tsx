'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    color: '#6c63ff',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'Redux / Zustand', level: 82 },
      { name: 'Tailwind CSS', level: 88 },
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    color: '#00d4ff',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 88 },
      { name: 'NestJS', level: 78 },
      { name: 'REST APIs', level: 92 },
      { name: 'GraphQL', level: 72 },
    ],
  },
  {
    title: 'Database',
    icon: '🗄️',
    color: '#00ff88',
    skills: [
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 88 },
      { name: 'MySQL', level: 80 },
      { name: 'Redis', level: 75 },
      { name: 'Prisma ORM', level: 82 },
    ],
  },
  {
    title: 'DevOps & Tools',
    icon: '🚀',
    color: '#ff9f43',
    skills: [
      { name: 'Docker', level: 80 },
      { name: 'Git / GitHub', level: 92 },
      { name: 'Linux / Ubuntu', level: 78 },
      { name: 'AWS (EC2, S3)', level: 70 },
      { name: 'Nginx', level: 75 },
    ],
  },
]

const techStack = [
  'React', 'Next.js', 'Node.js', 'TypeScript', 'Express', 'NestJS',
  'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'GraphQL', 'Prisma',
  'AWS', 'Git', 'Nginx', 'Socket.io', 'JWT', 'REST',
  'Tailwind', 'CSS3', 'HTML5', 'Linux', 'CI/CD', 'Microservices',
]

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-primary)' }}>{name}</span>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{level}%</span>
      </div>
      <div style={{
        height: '6px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: 'var(--radius-full)',
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: delay, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${color}, ${color}aa)`,
            borderRadius: 'var(--radius-full)',
            boxShadow: `0 0 10px ${color}60`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="section" ref={ref} style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Technical Skills</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '16px' }}>
            The Tech <span className="gradient-text">Arsenal</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
            A carefully curated stack built through real-world projects, production systems, and startup challenges.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '40px', flexWrap: 'wrap' }}
        >
          {skillCategories.map((cat, i) => (
            <motion.button
              key={cat.title}
              onClick={() => setActiveCategory(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '10px 22px',
                borderRadius: 'var(--radius-full)',
                border: `1px solid ${activeCategory === i ? cat.color + '60' : 'var(--border-card)'}`,
                background: activeCategory === i ? `${cat.color}15` : 'transparent',
                color: activeCategory === i ? cat.color : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>{cat.icon}</span>
              {cat.title}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Display */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }} className="skills-grid">
          {/* Skill bars */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-card)',
              borderRadius: 'var(--radius-xl)',
              padding: '32px',
            }}
          >
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>{skillCategories[activeCategory].icon}</span>
              {skillCategories[activeCategory].title}
            </h3>
            {skillCategories[activeCategory].skills.map((skill, i) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                color={skillCategories[activeCategory].color}
                delay={i * 0.1}
              />
            ))}
          </motion.div>

          {/* Tech Cloud */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-card)',
                borderRadius: 'var(--radius-xl)',
                padding: '32px',
                marginBottom: '20px',
              }}
            >
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)' }}>
                // Full Stack
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {techStack.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.03 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    style={{
                      padding: '5px 12px',
                      background: `rgba(108, 99, 255, ${0.05 + (i % 3) * 0.03})`,
                      border: '1px solid rgba(108, 99, 255, 0.15)',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.78rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--text-secondary)',
                      cursor: 'default',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Special skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{
                background: 'linear-gradient(135deg, rgba(0,212,255,0.08), rgba(108,99,255,0.05))',
                border: '1px solid rgba(0,212,255,0.2)',
                borderRadius: 'var(--radius-xl)',
                padding: '24px',
              }}
            >
              <h4 style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-secondary)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
                // Specialization
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { icon: '🏗️', text: 'System Design & Architecture' },
                  { icon: '⚡', text: 'Real-time Systems (WebSocket, Socket.io)' },
                  { icon: '🔒', text: 'Authentication & Security (JWT, OAuth)' },
                  { icon: '📦', text: 'Microservices & API Design' },
                ].map((item) => (
                  <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1rem' }}>{item.icon}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
