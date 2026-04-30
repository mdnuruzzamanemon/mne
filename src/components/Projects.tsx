'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const projects = [
  {
    title: 'Real-Time Collaboration Platform',
    description: 'A full-stack collaborative workspace with real-time document editing, presence indicators, comments, and role-based access control. Built for teams that need live collaboration without friction.',
    tags: ['Next.js', 'Socket.io', 'PostgreSQL', 'Redis', 'TypeScript'],
    color: '#6c63ff',
    icon: '🤝',
    category: 'Full-Stack',
    highlights: ['WebSocket real-time sync', 'CRDT conflict resolution', 'JWT auth', 'Optimistic UI'],
    status: 'Production',
  },
  {
    title: 'E-Commerce Microservices Backend',
    description: 'Scalable microservices architecture for e-commerce with separate services for auth, products, orders, payments, and notifications. Achieved high availability with Docker and reverse proxy.',
    tags: ['Node.js', 'Docker', 'PostgreSQL', 'RabbitMQ', 'Nginx'],
    color: '#00d4ff',
    icon: '🛒',
    category: 'Backend',
    highlights: ['Microservices architecture', 'Event-driven messaging', 'Payment gateway', 'Auto-scaling'],
    status: 'Production',
  },
  {
    title: 'Traffic Violation Detection System',
    description: 'AI-powered traffic monitoring system using computer vision to detect and log vehicle violations. Includes a real-time dashboard, OCR license plate recognition, and automated reporting.',
    tags: ['Python', 'OpenCV', 'Node.js', 'React', 'MongoDB'],
    color: '#ff6b6b',
    icon: '🚦',
    category: 'AI/ML',
    highlights: ['Computer vision', 'OCR extraction', 'Real-time alerts', 'Video processing'],
    status: 'Development',
  },
  {
    title: 'Job Marketplace Platform',
    description: 'Full-featured job marketplace connecting employers and job seekers. Includes advanced filtering, application tracking, messaging, review system, and payment integration.',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Stripe'],
    color: '#ff9f43',
    icon: '💼',
    category: 'Full-Stack',
    highlights: ['Role-based access', 'Payment processing', 'Search & filter', 'Review system'],
    status: 'Completed',
  },
  {
    title: 'News Portal & ePaper System',
    description: 'Complete news management system with automated ePaper generation using Puppeteer, categorized news feed, admin dashboard, and subscription management.',
    tags: ['Next.js', 'Node.js', 'Puppeteer', 'MongoDB', 'AWS S3'],
    color: '#00ff88',
    icon: '📰',
    category: 'Full-Stack',
    highlights: ['Auto ePaper generation', 'Content management', 'AWS storage', 'SEO optimized'],
    status: 'Production',
  },
  {
    title: 'Government Service Landing Page',
    description: 'Professional, accessible government services portal with multi-language support, service directories, statistical dashboards, and citizen feedback system.',
    tags: ['Next.js', 'TypeScript', 'CSS3', 'REST APIs'],
    color: '#a855f7',
    icon: '🏛️',
    category: 'Frontend',
    highlights: ['Accessibility (WCAG)', 'Bilingual support', 'Statistics dashboard', 'Service directory'],
    status: 'Completed',
  },
]

const categories = ['All', 'Full-Stack', 'Backend', 'Frontend', 'AI/ML']

const statusColors: Record<string, string> = {
  Production: '#00ff88',
  Development: '#ff9f43',
  Completed: '#00d4ff',
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter)

  return (
    <section id="projects" className="section" ref={ref} style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '50px' }}
        >
          <div className="section-label">Portfolio</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '16px' }}>
            Things I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', lineHeight: 1.7 }}>
            A curated collection of projects that showcase problem-solving, architecture thinking, and full-stack engineering.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ display: 'flex', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '8px 20px',
                borderRadius: 'var(--radius-full)',
                border: `1px solid ${activeFilter === cat ? 'var(--accent-primary)' : 'var(--border-card)'}`,
                background: activeFilter === cat ? 'rgba(108,99,255,0.15)' : 'transparent',
                color: activeFilter === cat ? 'var(--accent-primary)' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '24px',
          }}
        >
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                onMouseEnter={() => setHoveredProject(project.title)}
                onMouseLeave={() => setHoveredProject(null)}
                style={{
                  background: 'var(--bg-card)',
                  border: `1px solid ${hoveredProject === project.title ? project.color + '40' : 'var(--border-card)'}`,
                  borderRadius: 'var(--radius-xl)',
                  padding: '28px',
                  cursor: 'default',
                  transition: 'all 0.3s ease',
                  boxShadow: hoveredProject === project.title ? `0 20px 60px ${project.color}10` : 'none',
                  transform: hoveredProject === project.title ? 'translateY(-4px)' : 'none',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Top accent bar */}
                <motion.div
                  animate={{ scaleX: hoveredProject === project.title ? 1 : 0 }}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: project.color,
                    transformOrigin: 'left',
                    transition: 'transform 0.3s ease',
                  }}
                />

                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: `${project.color}15`,
                    border: `1px solid ${project.color}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.4rem',
                  }}>
                    {project.icon}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span style={{
                      padding: '3px 10px',
                      background: `${statusColors[project.status]}15`,
                      border: `1px solid ${statusColors[project.status]}30`,
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.7rem',
                      color: statusColors[project.status],
                      fontFamily: 'var(--font-mono)',
                    }}>
                      {project.status}
                    </span>
                    <span style={{
                      padding: '3px 10px',
                      background: `${project.color}10`,
                      border: `1px solid ${project.color}20`,
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.7rem',
                      color: project.color,
                      fontFamily: 'var(--font-mono)',
                    }}>
                      {project.category}
                    </span>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text-primary)' }}>
                  {project.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '16px' }}>
                  {project.description}
                </p>

                {/* Highlights */}
                <div style={{ marginBottom: '16px' }}>
                  {project.highlights.map((h) => (
                    <div key={h} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: project.color, flexShrink: 0 }} />
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag" style={{ fontSize: '0.7rem' }}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
