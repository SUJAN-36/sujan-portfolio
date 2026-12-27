import * as motion from 'motion/react-m'
import { useEntrance } from '../useEntrance'

const designLine = 'The art of design.'
const codeLine = 'The logic of code.'

export default function Hero() {
  const entrance = useEntrance()
  const rowOffset = window.matchMedia('(width < 40rem)').matches ? 32 : 65

  return (
    <section id="main-content" tabIndex={-1} aria-labelledby="headline" className="hero grid w-full">
      <div className="hero-type">
        {/* Keep the heading continuous for screen readers across the two animated rows. */}
        <h1 id="headline" className="sr-only">{designLine} {codeLine}</h1>
        <motion.div {...entrance({ x: -rowOffset }, 0.95, 0.18)} className="hero-row">
          <span aria-hidden="true" className="design-line font-display font-medium">{designLine}</span>
          <p className="role designer justify-self-end">UI/UX Designer</p>
        </motion.div>
        <motion.div {...entrance({ x: rowOffset }, 0.95, 0.32)} className="hero-row">
          <span aria-hidden="true" className="code-line justify-self-end font-display font-medium text-gold italic">
            {codeLine}
          </span>
          <p className="role developer justify-self-start">Developer</p>
        </motion.div>
      </div>

      <motion.div {...entrance({ y: 30 }, 0.8, 0.55)} className="hero-intro flex flex-col items-end sm:flex-row sm:items-start sm:justify-between">
        <p>I’m Sujan, an MCA student designing interfaces in Figma and building apps with Java and React.</p>
        <a
          href="#work"
          className="portfolio-link work-link rounded-button bg-gold px-6 py-3 font-semibold text-walnut hover:bg-champagne active:bg-gold active:inset-ring-2 active:inset-ring-copper"
        >
          Explore my work <span aria-hidden="true">↘</span>
        </a>
      </motion.div>
    </section>
  )
}
