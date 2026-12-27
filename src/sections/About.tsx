import * as motion from 'motion/react-m'
import { useScrollReveal } from '../useScrollReveal'
import './About.css'

const details = [
  ['Education', 'BCA graduate'],
  ['Experience', 'UI/UX internship'],
  ['Currently', 'MCA student'],
]

export default function About() {
  const reveal = useScrollReveal()

  const rule = (
    <motion.div
      aria-hidden="true"
      className="h-px origin-left bg-bronze/34"
      {...reveal(0.6, { scaleX: 0 })}
    />
  )

  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-label" className="relative isolate bg-ivory text-walnut">
      <div className="about-shell mx-auto">
        <motion.div className="about-meta flex justify-between" {...reveal(0.4, { opacity: 0 })}>
          <p id="about-label" className="whitespace-pre">{'01    /    About me'}</p>
          <p>Karnataka, India</p>
        </motion.div>
        {rule}

        <div className="about-intro grid">
          <motion.h2
            className="about-name font-display font-medium tracking-[-0.02em]"
            {...reveal(0.75, { opacity: 0, y: 24 })}
          >
            Sujan <span className="block text-bronze italic">Devadiga.</span>
          </motion.h2>
          <div className="about-copy flex flex-col gap-4 lg:gap-6">
            <motion.p {...reveal(0.65, { opacity: 0, y: 16 })}>
              I'm an MCA student drawn to both the creative and technical sides of building digital experiences. I enjoy designing interfaces as much as I enjoy writing the code that brings them to life.
            </motion.p>
            <motion.p {...reveal(0.65, { opacity: 0, y: 16 }, 0.1)}>
              I'm constantly learning, experimenting and refining my skills, with the goal of creating digital experiences that are both visually engaging and genuinely useful.            </motion.p>
          </div>
        </div>

        {rule}
        <ul className="grid sm:grid-cols-3">
          {details.map(([label, value], index) => (
            <li key={label}>
              {index > 0 && <div className="sm:hidden">{rule}</div>}
              <motion.div
                className="about-detail flex items-center justify-between sm:flex-col sm:items-start"
                {...reveal(0.6, { opacity: 0, y: 12 })}
              >
                <span className="about-key">{label}</span>
                <span className="font-display font-medium">{value}</span>
              </motion.div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
