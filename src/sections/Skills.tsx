import * as motion from 'motion/react-m'
import java from '../assets/skills/java.svg'
import python from '../assets/skills/python.svg'
import javascript from '../assets/skills/javascript.svg'
import react from '../assets/skills/react.svg'
import flask from '../assets/skills/flask.svg'
import figma from '../assets/skills/figma.svg'
import wireframing from '../assets/skills/wireframing.svg'
import prototyping from '../assets/skills/prototyping.svg'
import sqlite from '../assets/skills/sqlite.svg'
import github from '../assets/skills/github.svg'
import vscode from '../assets/skills/vscode.svg'
import BackgroundTexture from '../components/BackgroundTexture'
import { useScrollReveal } from '../useScrollReveal'
import './Skills.css'

const categories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Java', icon: java },
      { name: 'Python', icon: python },
      { name: 'JavaScript', icon: javascript },
    ],
  },
  {
    title: 'Frameworks & libraries',
    skills: [
      { name: 'React', icon: react },
      { name: 'Flask', icon: flask },
    ],
  },
  {
    title: 'UI/UX design',
    skills: [
      { name: 'Figma', icon: figma },
      { name: 'Wireframing', icon: wireframing },
      { name: 'Prototyping', icon: prototyping },
    ],
  },
  {
    title: 'Developer tools',
    skills: [
      { name: 'SQLite', icon: sqlite },
      { name: 'GitHub', icon: github },
      { name: 'VS Code', icon: vscode },
    ],
  },
]

export default function Skills() {
  const reveal = useScrollReveal()

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative isolate bg-walnut text-ivory">
      <BackgroundTexture />
      <div className="skills-shell mx-auto">
        <header className="skills-header grid">
          <motion.p className="skills-label text-gold" {...reveal(0.4, { opacity: 0 })}>
            {'04    /    Expertise'}
          </motion.p>
          <motion.h2
            id="skills-title"
            className="font-display font-medium tracking-[-0.02em]"
            {...reveal(0.75, { opacity: 0, y: 24 })}
          >
            Skills <span className="text-gold italic">&amp; tools.</span>
          </motion.h2>
          <motion.p className="skills-meta text-champagne" {...reveal(0.4, { opacity: 0 })}>
            {'Development    /    Design'}
          </motion.p>
        </header>
        <motion.div aria-hidden="true" className="h-px origin-left bg-gold/76" {...reveal(0.6, { scaleX: 0 })} />

        <div className="skill-groups flex flex-wrap">
          {categories.map(({ title, skills }, index) => (
            <div className="skill-group bg-bronze/17" key={title}>
              <motion.h3
                className="flex justify-between gap-2 font-display font-medium"
                {...reveal(0.6, { opacity: 0, y: 16 })}
              >
                {title}
                <span aria-hidden="true" className="font-sans font-bold tracking-[0.14em] text-gold">
                  0{index + 1}
                </span>
              </motion.h3>
              <ul className="skill-list grid">
                {skills.map(({ name, icon }, skillIndex) => (
                  <motion.li
                    key={name}
                    className="flex flex-col items-center"
                    {...reveal(0.45, { opacity: 0, y: 12 }, skillIndex * 0.07)}
                  >
                    <img src={icon} alt="" width="86" height="86" loading="lazy" decoding="async" />
                    {name}
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
