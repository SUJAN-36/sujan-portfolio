import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import BackgroundTexture from './components/BackgroundTexture'
import Navbar from './components/Navbar'
import About from './sections/About'
import Contact from './sections/Contact'
import DesignGallery from './sections/DesignGallery'
import Hero from './sections/Hero'
import SelectedWork from './sections/SelectedWork'
import Skills from './sections/Skills'

const resumeUrl = `${import.meta.env.BASE_URL}resume/Sujan-Devadiga-Resume.pdf`

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <a href="#main-content" className="skip-link fixed top-3 left-3 z-50 rounded-button bg-ivory px-4 py-3 font-semibold text-walnut">
          Skip to main content
        </a>
        <main>
          <div id="home" tabIndex={-1} className="relative isolate overflow-x-clip bg-walnut">
            <BackgroundTexture />
            <div className="hero-shell mx-auto flex min-h-svh flex-col">
              <Navbar resumeUrl={resumeUrl} />
              <div className="flex flex-1">
                <Hero />
              </div>
            </div>
          </div>
          <About />
          <SelectedWork />
          <DesignGallery />
          <Skills />
        </main>
        <Contact resumeUrl={resumeUrl} />
      </LazyMotion>
    </MotionConfig>
  )
}
