import type { Project } from '../data/projects'
import ProjectDialog from './ProjectDialog'
import './ProjectOverview.css'

export default function ProjectOverview({ project }: { project: Project }) {
  const { overview, image } = project

  return (
    <ProjectDialog
      className="project-overview"
      trigger={{ text: 'View project' }}
      label={overview.category}
      title={overview.title}
      source={{ href: overview.href, text: 'View source code' }}
    >
      <p>{overview.description}</p>
      <img {...image} loading="lazy" decoding="async" className="overview-image" />
      <h3>Key features</h3>
      <ul className="overview-features">
        {overview.features.map(feature => <li key={feature}>{feature}</li>)}
      </ul>
      <h3>Technology stack</h3>
      <ul className="overview-stack flex flex-wrap">
        {overview.stack.map(technology => <li key={technology}>{technology}</li>)}
      </ul>
    </ProjectDialog>
  )
}
