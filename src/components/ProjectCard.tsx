import * as motion from 'motion/react-m'
import { useScrollReveal } from '../useScrollReveal'
import type { Project } from '../data/projects'
import ProjectOverview from './ProjectOverview'

export default function ProjectCard({ project, number }: { project: Project; number: number }) {
  const reveal = useScrollReveal()
  const info = (index: number) => reveal(0.6, { opacity: 0, y: 14 }, index * 0.1)

  return (
    <article className="project-card relative isolate grid" aria-labelledby={`project-${number}`}>
      <motion.figure {...reveal(0.8, { opacity: 0, y: 24 })}>
        <div className="project-frame relative overflow-hidden">
          <img
            {...project.image}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
            style={{ aspectRatio: `${project.image.width} / ${project.image.height}` }}
          />
        </div>
        <figcaption className="text-champagne">{`${project.name}    /    ${project.caption}`}</figcaption>
      </motion.figure>

      <div className="project-info">
        <motion.p className="work-label" {...info(0)}>
          {`${String(number).padStart(2, '0')}   /   ${project.type}`}
        </motion.p>
        <motion.h3 id={`project-${number}`} className="font-display font-medium" {...info(1)}>
          {project.name}
        </motion.h3>
        <motion.p className="project-description" {...info(2)}>{project.description}</motion.p>
        <motion.ul aria-label="Technologies" className="project-tags flex flex-wrap" {...info(3)}>
          {project.technologies.map(technology => (
            <li key={technology} className="rounded-full border border-gold">{technology}</li>
          ))}
        </motion.ul>
        <motion.div className="project-action" {...info(4)}>
          <ProjectOverview project={project} />
        </motion.div>
      </div>
    </article>
  )
}
