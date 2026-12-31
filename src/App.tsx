import { useEffect } from 'react'
import { HeroLine } from './components/HeroLine'
import { useScrollMotion, useKeyboardPaging, useHash } from './hooks'
import { motion, useScroll } from 'motion/react'
import { Backdrop } from './components/Backdrop'
import { Chatbot } from './components/Chatbot'
import { ProjectReel } from './components/ProjectReel'
import { ProjectPage } from './components/ProjectPage'
import { Process, Skills } from './components/HomeSections'
import { Footer } from './components/Footer'
import { projects } from './data/projects'
import { ProjectTitle } from './components/ProjectTitle'
import { contact } from './data/contact'
import { roles, education } from './data/experience'

export default function App() {
  const { scrollYProgress } = useScroll()
  const hash = useHash()
  const project = projects.find((p) => hash === `#/${p.id}`)
  useScrollMotion(project?.id ?? 'home')
  useKeyboardPaging()

  // Project pages open at the top; section links still work when coming back from one.
  useEffect(() => {
    document.title = project ? `${project.name} · Omnia Mahmoud` : 'Omnia Mahmoud · AI Engineer'
    if (project) scrollTo({ top: 0, behavior: 'instant' })
    else if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, project])
  return (
    <>
      <Backdrop />
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <div id="top" style={{ position: 'relative', zIndex: 1 }}>
        <header className="nav">
          <a href="#top" className="who">Omnia Mahmoud</a>
          <nav className="links" aria-label="Sections">
            <a href="#project">Work</a>
            <a href="#process">Process</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <main>
          {project ? (
            <ProjectPage project={project} />
          ) : (
            <>
              <section className="shell intro">
                <HeroLine />
                <p>Hi, I’m Omnia, an AI Engineer.</p>
                <h1>I build AI systems people can use.</h1>
                <p>I work with LLMs, AI agents and generative AI, from the first experiment to a deployed service.</p>
                <div className="links-row">
                  <a className="go main" href="#project">See the work</a>
                  <a className="go" href={`mailto:${contact.email}`}>Email me</a>
                </div>
              </section>

              <ProjectReel />
              <Process />
              <Skills />

          <section className="sec" id="experience">
            <div className="shell split">
              <ProjectTitle name="Experience" kind="Work, training and education" />
              <div>
                {roles.map((r) => (
                  <article key={r.org}>
                    <h3>{r.title}, {r.org}</h3>
                    <p className="mono">{r.dates}</p>
                    <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  </article>
                ))}
                <article>
                  <h3>{education.degree}</h3>
                  <p>{education.school}</p>
                  <p className="mono">{education.dates}</p>
                </article>
              </div>
            </div>
          </section>
            </>
          )}
        </main>
        <Footer />
        <Chatbot />
      </div>
    </>
  )
}
