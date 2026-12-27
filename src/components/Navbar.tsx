import * as motion from 'motion/react-m'
import { useEntrance } from '../useEntrance'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ resumeUrl }: { resumeUrl: string }) {
  const entrance = useEntrance()

  return (
    <motion.header
      {...entrance({ y: -30 }, 0.65)}
      className="relative z-10 border-b border-champagne/38"
    >
      <nav aria-label="Main" className="hero-nav flex flex-wrap items-center justify-between font-semibold">
        <a href="#home" className="brand font-display font-medium">Sujan Devadiga</a>
        <div className="nav-links order-last flex items-center sm:order-none">
          {links.map(({ label, href }) => (
            <a key={href} href={href} className="portfolio-link underline-link relative p-3 active:text-gold">
              {label}
            </a>
          ))}
        </div>
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-link resume-link rounded-button border border-ivory hover:border-gold hover:bg-bronze/63 active:border-champagne active:bg-bronze"
        >
          Résumé <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </motion.header>
  )
}
