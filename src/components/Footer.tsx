'use client'

import { motion } from 'framer-motion'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Startups', href: '#startups' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { label: 'GitHub', icon: '⚡', href: 'https://github.com/nzemon' },
  { label: 'LinkedIn', icon: '💼', href: 'https://linkedin.com/in/nzemon' },
  { label: 'Email', icon: '✉️', href: 'mailto:nuruzzamanemon@gmail.com' },
]

export default function Footer() {
  const handleNavClick = (href: string) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-card)',
      padding: '60px 0 30px',
    }}>
      <div className="container">
        {/* Main footer content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '40px',
          marginBottom: '48px',
        }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                background: 'var(--gradient-primary)',
                borderRadius: '10px',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem',
                fontWeight: 800,
                color: 'white',
                fontFamily: 'var(--font-sans)',
              }}>N</div>
              <div>
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-sans)', fontSize: '0.95rem' }}>Md Nuruzzaman Emon</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Software Engineer & Founder</div>
              </div>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.7 }}>
              Building scalable systems and tech ventures from Dhaka, Bangladesh 🇧🇩
            </p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: 'rgba(108,99,255,0.1)',
                    border: '1px solid rgba(108,99,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.9rem',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(108,99,255,0.2)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,99,255,0.4)'
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(108,99,255,0.1)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,99,255,0.2)'
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-primary)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
              // Navigation
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  style={{
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    transition: 'color 0.2s ease',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Startups */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-secondary)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
              // Ventures
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { name: 'SOLIDY.IO', domain: 'solidy.io', color: '#6c63ff' },
                { name: 'PiRhoTech', domain: 'pirhotech.com', color: '#00d4ff' },
              ].map((venture) => (
                <div key={venture.name} style={{
                  padding: '12px 16px',
                  background: `${venture.color}08`,
                  border: `1px solid ${venture.color}20`,
                  borderRadius: 'var(--radius-md)',
                }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: venture.color, marginBottom: '2px' }}>
                    {venture.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {venture.domain}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--border-card)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Md Nuruzzaman Emon. Crafted with ❤️ from Bangladesh 🇧🇩
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'var(--accent-green)',
              animation: 'pulse-glow 2s infinite',
              display: 'inline-block',
            }} />
            <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
        }
      `}</style>
    </footer>
  )
}
