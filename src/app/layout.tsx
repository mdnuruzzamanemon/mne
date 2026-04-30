import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Md Nuruzzaman Emon | Software Engineer & Startup Founder',
  description: 'Personal portfolio of Md Nuruzzaman Emon — Full-Stack Software Engineer, Founder of SOLIDY.IO & PiRhoTech. Building scalable systems and tech startups from Bangladesh.',
  keywords: ['Md Nuruzzaman Emon', 'Software Engineer', 'Full-Stack Developer', 'Startup Founder', 'SOLIDY.IO', 'PiRhoTech', 'Bangladesh'],
  authors: [{ name: 'Md Nuruzzaman Emon' }],
  openGraph: {
    title: 'Md Nuruzzaman Emon | Software Engineer & Startup Founder',
    description: 'Full-Stack Software Engineer & Startup Founder building scalable systems and tech startups.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  )
}
