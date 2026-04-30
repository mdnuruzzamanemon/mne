'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const projects = [
  {
    title: 'Land Management System — Mongla',
    description: 'Full-stack government project for Mongla Port Authority managing govt. land leases, auctions, flat allocations, and internal employee records. Handles the complete lifecycle of land and property management including application processing, approval workflows, and payment tracking.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Prisma', 'REST API'],
    color: '#6c63ff',
    icon: '🏛️',
    category: 'Government',
    highlights: ['Land lease & auction management', 'Flat allocation system', 'Employee records portal', 'Multi-role approval workflow'],
    status: 'Production',
    client: 'Govt. of Bangladesh',
  },
  {
    title: 'Outcome Based Education (OBE) Management System',
    description: 'Comprehensive academic management platform built around the OBE framework. Enables institutions to define course outcomes, map learning objectives, track student performance, and generate accreditation-ready reports for regulatory compliance.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'TypeScript'],
    color: '#00d4ff',
    icon: '🎓',
    category: 'EdTech',
    highlights: ['Course outcome mapping', 'Student performance analytics', 'Accreditation report generation', 'Multi-institution support'],
    status: 'Production',
    client: 'Universities & Colleges',
  },
  {
    title: 'Biddarthi — EdTech Platform',
    description: 'Modern e-learning platform tailored for Bangladeshi students. Features live classes, recorded content, quiz & assessment engine, progress tracking, certificate generation, and a subscription-based payment system. Built to bridge the education gap with technology.',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Stripe', 'AWS S3'],
    color: '#a855f7',
    icon: '📚',
    category: 'EdTech',
    highlights: ['Live & recorded classes', 'Quiz & assessment engine', 'Certificate generation', 'Subscription payments'],
    status: 'Development',
    client: 'Biddarthi',
  },
  {
    title: 'Assets & Inventory Management System',
    description: 'Enterprise-grade asset tracking and inventory control system for organizations managing physical resources. Includes asset lifecycle management, depreciation tracking, stock alerts, procurement workflows, and detailed audit reports.',
    tags: ['React', 'Node.js', 'MySQL', 'Express', 'TypeScript'],
    color: '#ff9f43',
    icon: '📦',
    category: 'Full-Stack',
    highlights: ['Asset lifecycle tracking', 'Depreciation calculation', 'Low-stock alerts', 'Procurement & audit trails'],
    status: 'Completed',
    client: 'Enterprise',
  },
  {
    title: 'Kormi — Worker Management System',
    description: 'Cross-border workforce management platform connecting local and global employers with skilled workers. Handles job postings, worker verification, contract management, payroll processing, and compliance tracking across both local and international markets.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    color: '#00ff88',
    icon: '👷',
    category: 'Full-Stack',
    highlights: ['Local & global worker matching', 'Contract & payroll management', 'Worker verification system', 'Multi-currency support'],
    status: 'Development',
    client: 'Kormi Platform',
  },
  {
    title: 'Traffic Violation Detection System',
    description: 'AI-powered traffic monitoring system using computer vision to automatically detect and log vehicle violations. Features a real-time dashboard, OCR-based license plate recognition, violation capture pipeline, and automated reporting to backend authorities.',
    tags: ['Python', 'OpenCV', 'Node.js', 'React', 'MongoDB'],
    color: '#ff6b6b',
    icon: '🚦',
    category: 'AI/ML',
    highlights: ['Computer vision detection', 'OCR license plate extraction', 'Real-time violation alerts', 'Video processing pipeline'],
    status: 'Development',
    client: 'Traffic Authority',
  },
]

const categories = ['All', 'Government', 'EdTech', 'Full-Stack', 'AI/ML']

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

                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-primary)' }}>
                  {project.title}
                </h3>
                {'client' in project && (
                  <div style={{ marginBottom: '10px' }}>
                    <span style={{
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--text-muted)',
                    }}>
                      Client:{' '}
                      <span style={{ color: project.color, fontWeight: 600 }}>
                        {(project as typeof project & { client: string }).client}
                      </span>
                    </span>
                  </div>
                )}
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
