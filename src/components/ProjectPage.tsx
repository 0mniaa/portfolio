import { Art } from './Art'
import { ProjectTitle } from './ProjectTitle'
import { projects, type Project } from '../data/projects'
import { imagesFor } from '../data/images'

export function ProjectPage({ project: p }: { project: Project }) {
  const i = projects.indexOf(p)
  const prev = projects[(i + projects.length - 1) % projects.length]
  const next = projects[(i + 1) % projects.length]
  const { cover, gallery } = imagesFor(p.id)
  return (
    <article className="shell case" key={p.id}>
      <div>
        <a className="back" href="#project">← All work</a>
        <ProjectTitle name={p.name} kind={p.kind} />
        <figure>
          <div className="shot">{cover ? <img src={cover.src} alt={`${p.name} main screen`} /> : <Art world={p.id} />}</div>
          {!cover && <figcaption className="mono">Illustrative animation. {p.hint}.</figcaption>}
        </figure>
      </div>
      <section className="case-block">
        <h2>Overview</h2>
        <div><p>{p.overview}</p></div>
      </section>
      <section className="case-block">
        <h2>The challenge</h2>
        <div><p>{p.problem}</p></div>
      </section>
      <section className="case-block">
        <h2>{p.id === 'sanad' ? 'How it’s designed to work' : 'How it works'}</h2>
        <ol className="flow">{p.steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>
      {(gallery.length > 0 || import.meta.env.DEV) && (
        <section className="gallery" aria-label={`${p.name} screenshots`}>
          {gallery.map((g) => (
            <figure key={g.src}><img src={g.src} alt={g.caption || `${p.name} screenshot`} loading="lazy" /><figcaption>{g.caption}</figcaption></figure>
          ))}
          {gallery.length === 0 && <div className="empty">Add images to <code>src/assets/projects/{p.id}/</code><br />(this box only shows while you develop)</div>}
        </section>
      )}
      <section className="case-block">
        <h2>Engineering decisions</h2>
        <div>{p.decisions.map((d, n) => <div className="decision" key={d}><h3>{p.titles[n]}</h3><p>{d}</p></div>)}</div>
      </section>
      <section className="case-block">
        <h2>{p.id === 'sanad' ? 'Where it stands' : 'Results'}</h2>
        <div><p>{p.outcome}</p><p>{p.result}</p></div>
      </section>
      <section className="case-block">
        <h2>My role and tools</h2>
        <div>
          <p>{p.role}</p>
          <p className="slide-stack">{p.stack.join(', ')}</p>
          {p.repo && <p><a href={p.repo} target="_blank" rel="noreferrer">View on GitHub</a></p>}
        </div>
      </section>
      <nav className="pager" aria-label="More projects">
        <a href={`#/${prev.id}`}><small>Previous project</small>{prev.name}</a>
        <a href={`#/${next.id}`}><small>Next project</small>{next.name}</a>
      </nav>
    </article>
  )
}
