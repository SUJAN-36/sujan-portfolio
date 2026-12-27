import * as motion from 'motion/react-m'
import { useScrollReveal } from '../useScrollReveal'
import './Contact.css'

const email = 'mailto:sujandevadiga36@gmail.com'

function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d={up ? 'M12 22V2M3 11l9-9 9 9' : 'M4 20 20 4M6 4h14v14'} />
    </svg>
  )
}

export default function Contact({ resumeUrl }: { resumeUrl: string }) {
  const reveal = useScrollReveal()
  const links = [
    { label: 'GitHub', href: 'https://github.com/SUJAN-36' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sujan-devadiga-57192b3a8' },
    { label: 'Résumé', href: resumeUrl },
  ]

  const rule = (
    <motion.div aria-hidden="true" className="contact-rule origin-left bg-copper" {...reveal(0.6, { scaleX: 0 })} />
  )

  return (
    <div className="contact-area relative isolate bg-ivory text-walnut">
      <div className="contact-shell mx-auto">
        <section id="contact" tabIndex={-1} aria-labelledby="contact-title">
          <motion.div className="contact-meta flex justify-between font-bold" {...reveal(0.4, { opacity: 0 })}>
            <p className="whitespace-pre">{'05    /    Contact'}</p>
            <p>Karnataka, India</p>
          </motion.div>
          {rule}

          <div className="contact-pitch grid">
            <h2 id="contact-title" className="font-display font-medium tracking-[-0.02em]">
              <motion.span className="block" {...reveal(0.75, { opacity: 0, y: 24 })}>
                Have an idea?
              </motion.span>{' '}
              <motion.span className="contact-invite block text-copper italic" {...reveal(0.75, { opacity: 0, y: 24 }, 0.15)}>
                Let’s talk.
              </motion.span>
            </h2>
            <motion.a
              href={email}
              aria-label="Email Sujan Devadiga"
              className="contact-circle grid rounded-full text-copper"
              {...reveal(0.6, { opacity: 0, scale: 0.9 })}
            >
              <Arrow />
            </motion.a>
            <div className="contact-note">
              {rule}
              <p>I’d love to hear about<br />your project.</p>
            </div>
          </div>

          <div className="contact-actions flex flex-wrap items-center justify-between font-semibold">
            <motion.a
              href={email}
              className="contact-email portfolio-link bg-walnut text-ivory"
              {...reveal(0.6, { opacity: 0, y: 16 })}
            >
              Email me <Arrow />
            </motion.a>
            <div className="contact-links flex justify-between">
              {links.map(({ label, href }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-link underline-link relative"
                  {...reveal(0.45, { opacity: 0, y: 12 }, index * 0.08)}
                >
                  {label} <Arrow />
                </motion.a>
              ))}
            </div>
          </div>
          {rule}
        </section>

        <motion.footer className="contact-footer grid" {...reveal(0.5, { opacity: 0 })}>
          <p className="font-display font-medium">Sujan Devadiga</p>
          <small className="font-bold tracking-[0.14em]">© 2026</small>
          <a href="#home" className="back-to-top portfolio-link">
            Back to top <Arrow up />
          </a>
        </motion.footer>
      </div>
    </div>
  )
}
