import { useState } from 'react'
import { ProjectTitle } from './ProjectTitle'
import { stack } from '../data/experience'

const steps = [
  { name: 'Understand', text: 'Start from the person’s problem. In Bayyina, that was asking in Arabic about an English statute.' },
  { name: 'Design', text: 'Choose each part for a reason. SANAD shows the query next to the number, so it can be checked.' },
  { name: 'Build', text: 'Connect the pieces into something usable. Careely puts its three AI services behind one API.' },
  { name: 'Test', text: 'Check what each addition changes. In Bayyina, I compared retrieval setups before and after reranking.' },
]

export function Process() {
  return (
    <section className="sec" id="process">
      <div className="shell">
        <ProjectTitle name="How I build" kind="From a problem to a working system" />
        <ol className="steps">
          {steps.map((s) => <li className="step" key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}
        </ol>
      </div>
    </section>
  )
}

// One line per discipline, in the same order as `stack` in data/experience.ts.
const focus = [
  'Designing assistants and agent workflows that plan, call tools and complete multi-step tasks.',
  'Getting the right evidence in front of the model, from ingestion and search to reranking.',
  'Choosing, adapting and running models, with a focus on open-source ones.',
  'Turning a model into a service: APIs, containers and local inference.',
  'Measuring quality and speed, so changes are judged by evidence.',
]

export function Skills() {
  const [on, setOn] = useState(0)
  return (
    <section className="sec" id="skills">
      <div className="shell">
        <ProjectTitle name="What I engineer" kind="Five areas of my work" />
        <div className="skills">
          <div className="disciplines">
            {stack.map((g, i) => (
              <button key={g.group} aria-pressed={i === on} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)} onFocus={() => setOn(i)}>
                {g.group}
              </button>
            ))}
          </div>
          <div className="detail" key={on} aria-live="polite">
            <p>{focus[on]}</p>
            <ul>{stack[on].items.map((t, i) => <li key={t} style={{ animationDelay: `${i * 35}ms` }}>{t}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
