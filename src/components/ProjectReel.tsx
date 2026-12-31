import { useRef, useState } from 'react'
import { Art } from './Art'
import { ProjectTitle } from './ProjectTitle'
import { projects } from '../data/projects'
import { imagesFor } from '../data/images'

let last = 0 // keeps your place when you come back from a project page

export function ProjectReel() {
  const [index, setIndex] = useState(last)
  const touch = useRef(0)
  const p = projects[index]
  const { cover } = imagesFor(p.id)
  const go = (i: number) => setIndex((last = (i + projects.length) % projects.length))

  return (
    <section
      className="sec reel"
      id="project"
      aria-roledescription="carousel"
      aria-label="Projects"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
        e.preventDefault()
        go(index + (e.key === 'ArrowRight' ? 1 : -1))
      }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 60) go(index + (dx < 0 ? 1 : -1))
      }}
    >
      <div className="shell">
        <div className="slide" key={p.id}>
          <div className="slide-text" aria-live="polite">
            <ProjectTitle name={p.name} kind={p.kind} />
            <p className="slide-over">{p.overview}</p>
            <p className="slide-stack">{p.stack.join(', ')}</p>
            <a className="go main" href={`#/${p.id}`}>Read the build</a>
          </div>
          <a className="shot" href={`#/${p.id}`} tabIndex={-1} aria-hidden="true">
            {cover ? <img src={cover.src} alt="" /> : <Art world={p.id} />}
            <p className="summary">{p.problem}</p>
          </a>
        </div>
        <div className="slide-nav">
          <button className="arrow" onClick={() => go(index - 1)} aria-label="Previous project">←</button>
          <div className="names">
            {projects.map((x, i) => (
              <button key={x.id} aria-current={i === index} onClick={() => go(i)}>{x.name}</button>
            ))}
          </div>
          <button className="arrow" onClick={() => go(index + 1)} aria-label="Next project">→</button>
        </div>
      </div>
    </section>
  )
}
