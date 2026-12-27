import { Fragment, useEffect, useRef } from 'react'
import * as motion from 'motion/react-m'
import { projects } from '../data/projects'
import BackgroundTexture from '../components/BackgroundTexture'
import ProjectCard from '../components/ProjectCard'
import { useScrollReveal } from '../useScrollReveal'
import './SelectedWork.css'

export default function SelectedWork() {
  const reveal = useScrollReveal()
  const sectionRef = useRef<HTMLElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const spotlight = spotlightRef.current
    if (!section || !spotlight) return

    const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let pointer: PointerEvent | null = null
    let frame = 0

    const update = () => {
      frame = 0
      if (!pointer) return
      const bounds = section.getBoundingClientRect()
      spotlight.style.setProperty('--spot-x', `${pointer.clientX - bounds.left}px`)
      spotlight.style.setProperty('--spot-y', `${pointer.clientY - bounds.top}px`)
      if (!spotlight.hasAttribute('data-lit')) spotlight.dataset.lit = ''
    }

    function schedule() {
      if (pointer && !frame) frame = requestAnimationFrame(update)
    }

    function track(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== 'mouse') return
      pointer = event
      schedule()
    }

    const hide = () => {
      pointer = null
      delete spotlight.dataset.lit
    }

    const controller = new AbortController()
    const { signal } = controller
    section.addEventListener('pointerenter', track, { signal })
    section.addEventListener('pointermove', track, { signal })
    section.addEventListener('pointerleave', hide, { signal })
    section.addEventListener('pointercancel', hide, { signal })
    window.addEventListener('scroll', schedule, { signal })
    enabled.addEventListener('change', hide, { signal })
    return () => {
      cancelAnimationFrame(frame)
      controller.abort()
    }
  }, [])

  return (
    <section ref={sectionRef} id="work" tabIndex={-1} aria-labelledby="work-title" className="relative isolate bg-walnut text-ivory">
      <BackgroundTexture />
      <div ref={spotlightRef} aria-hidden="true" className="work-spotlight pointer-events-none absolute inset-0 -z-1 overflow-clip" />
      <div className="work-shell mx-auto">
        <header className="work-header grid">
          <motion.p className="work-label" {...reveal(0.4, { opacity: 0 })}>
            {'02    /    Development'}
          </motion.p>
          <motion.h2 id="work-title" className="font-display font-medium" {...reveal(0.75, { opacity: 0, y: 24 })}>
            Selected <span className="text-gold italic">work.</span>
          </motion.h2>
          <motion.p className="work-years" {...reveal(0.4, { opacity: 0 })}>
            {'2025  —  2026'}
          </motion.p>
        </header>
        {projects.map((project, index) => (
          <Fragment key={project.name}>
            <motion.div aria-hidden="true" className="work-rule h-px origin-left" {...reveal(0.6, { scaleX: 0 })} />
            <ProjectCard project={project} number={index + 1} />
          </Fragment>
        ))}
      </div>
    </section>
  )
}
