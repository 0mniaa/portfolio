import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Wire3D } from './Wire3D'
import { AssistantOrb } from './AssistantOrb'
import { useEffect, useRef, useState } from 'react'

type Msg = {
  id: number
  role: 'user' | 'bot'
  text: string
  sources?: { label: string; href: string }[]
}

const SUGGESTIONS = [
  'What does Bayyina actually do?',
  'What did the evaluation show?',
  'What is she working on now?',
  'How do I reach her?',
]

const ANSWERS: Record<string, Msg> = {
  bayyina: {
    id: 0,
    role: 'bot',
    text: 'Bayyina is an Arabic-first document intelligence system for legal text. It answers questions over a document and cites the page each claim came from. Dense and lexical retrieval run in parallel, the two rankings are fused, a cross-encoder reranks the result, and a gate decides whether the evidence supports an answer at all.',
    sources: [{ label: 'Bayyina — repository', href: 'https://github.com/0mniaa/bayyina' }],
  },
  refuse: {
    id: 0,
    role: 'bot',
    text: 'Because retrieval always returns something, even when nothing relevant exists. Without a gate, the model answers from whatever came back and sounds just as confident. The gate checks the best reranker score before any generation happens, and refuses when it is below the calibrated floor. It is the difference between "I do not know" and a plausible invention.',
  },
  evaluation: {
    id: 0,
    role: 'bot',
    text: 'nDCG@10 went from 0.859 with dense retrieval to 0.896 with hybrid, and 0.959 once a cross-encoder reranked the results. Recall@10 was 1.00 in all four configurations.',
    sources: [{ label: 'Evaluation notes', href: 'https://github.com/0mniaa/bayyina' }],
  },
  skills: {
    id: 0,
    role: 'bot',
    text: 'Retrieval and reranking: dense embeddings, BM25, reciprocal rank fusion, cross-encoder reranking. Backend in Python and FastAPI, vector search on pgvector, orchestration with LangGraph, deployment on Kubernetes. Arabic and English, both.',
    sources: [{ label: 'Bayyina — repository', href: 'https://github.com/0mniaa/bayyina' }],
  },
  contact: {
    id: 0,
    role: 'bot',
    text: 'The contact buttons at the bottom of the page are the fastest route. She works in Arabic and English, and is available for AI engineering work.',
  },
  who: {
    id: 0,
    role: 'bot',
    text: 'Omnia Mahmoud is an AI engineer working with LLMs, AI agents and generative AI, from experiment to deployment.',
  },
  now: {
    id: 0,
    role: 'bot',
    text: 'Building SANAD, a conversational text-to-SQL assistant, and extending Bayyina’s evaluation to the multilingual NanoMIRACL benchmark.',
  },
}

function pick(q: string): Msg {
  const s = q.toLowerCase()
  if (s.includes('reach') || s.includes('contact') || s.includes('email') || s.includes('hire') || s.includes('available')) return ANSWERS.contact
  if (s.includes('skill') || s.includes('stack') || s.includes('tech') || s.includes('python')) return ANSWERS.skills
  if (s.includes('who') || s.includes('about her') || s.includes('background')) return ANSWERS.who
  if (s.includes('refus') || s.includes('know') || s.includes('answer sometimes')) return ANSWERS.refuse
  if (s.includes('evaluat') || s.includes('result') || s.includes('number')) return ANSWERS.evaluation
  if (s.includes('now') || s.includes('working') || s.includes('next')) return ANSWERS.now
  return ANSWERS.bayyina
}

const ORB = 84

export function Chatbot() {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const drag = useRef({ active: false, moved: 0, sx: 0, sy: 0, ox: 0, oy: 0 })
  const clampPos = (x: number, y: number) => ({
    x: Math.min(Math.max(8, x), window.innerWidth - ORB - 8),
    y: Math.min(Math.max(8, y), window.innerHeight - ORB - 8),
  })

  useEffect(() => {
    const saved = window.localStorage.getItem('orb-pos')
    if (saved) {
      try {
        const p = JSON.parse(saved) as { x: number; y: number }
        setPos(clampPos(p.x, p.y))
        return
      } catch {
        /* ignore */
      }
    }
    setPos(clampPos(window.innerWidth - ORB - 28, window.innerHeight * 0.62))
  }, [])

  useEffect(() => {
    const onResize = () => setPos((p) => (p ? clampPos(p.x, p.y) : p))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      id: 1,
      role: 'bot',
      text: 'Hi. This is a prototype of the portfolio assistant. Ask it about the projects and it will answer only from published material.',
    },
  ])
  const bodyRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const nextId = useRef(2)

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: reduce ? 'auto' : 'smooth' })
  }, [msgs, typing, reduce])

  function send(text: string) {
    const q = text.trim()
    if (!q) return
    setMsgs((m) => [...m, { id: nextId.current++, role: 'user', text: q }])
    setInput('')
    setTyping(true)
    window.setTimeout(() => {
      const a = pick(q)
      setMsgs((m) => [...m, { ...a, id: nextId.current++ }])
      setTyping(false)
    }, reduce ? 120 : 900)
  }

  const panelPos = (() => {
    if (!pos) return undefined
    const W = Math.min(400, window.innerWidth - 32)
    const H = Math.min(620, window.innerHeight - 48)
    let left = pos.x + ORB + 14
    if (left + W > window.innerWidth - 12) left = pos.x - W - 14
    left = Math.max(12, Math.min(left, window.innerWidth - W - 12))
    let top = pos.y + ORB / 2 - H / 2
    top = Math.max(12, Math.min(top, window.innerHeight - H - 12))
    return { left, top, right: 'auto', bottom: 'auto', width: W, maxHeight: H }
  })()

  return (
    <>
      {!open && pos && (
        <button
          className="chat-orb"
          style={{ left: pos.x, top: pos.y, width: ORB, height: ORB }}
          aria-label="Ask about Omnia's work"
          onPointerDown={(e) => {
            drag.current = { active: true, moved: 0, sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y }
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (!drag.current.active) return
            const dx = e.clientX - drag.current.sx
            const dy = e.clientY - drag.current.sy
            drag.current.moved = Math.max(drag.current.moved, Math.abs(dx) + Math.abs(dy))
            const next = clampPos(drag.current.ox + dx, drag.current.oy + dy)
            setPos(next)
          }}
          onPointerUp={() => {
            const wasDrag = drag.current.moved > 8
            drag.current.active = false
            setPos((p) => {
              if (p) window.localStorage.setItem('orb-pos', JSON.stringify(p))
              return p
            })
            if (!wasDrag) setOpen(true)
          }}
          onPointerCancel={() => {
            drag.current.active = false
          }}
        >
          <AssistantOrb size={ORB} />
          <span className="orb-label mono">Ask about the work</span>
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            style={panelPos}
            className="chat-panel"
            role="dialog"
            aria-label="Portfolio assistant"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="chat-top">
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Wire3D size={18} color="#E4693B" speed={0.005} />
                <span className="mono" style={{ color: 'var(--paper)' }}>Portfolio assistant · prototype</span>
              </span>
              <button onClick={() => setOpen(false)} aria-label="Close assistant" className="mono">
                Close
              </button>
            </div>

            <div className="chat-body" ref={bodyRef}>
              {msgs.map((m) => (
                <div key={m.id} className={`msg ${m.role}`}>
                  {m.text}
                  {m.sources && (
                    <div className="src">
                      {m.sources.map((s) => (
                        <a key={s.href} href={s.href} target="_blank" rel="noreferrer">
                          {s.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {typing && (
                <div className="msg bot" aria-label="Assistant is typing">
                  <span className="typing">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              )}
            </div>

            <div className="sugg">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => send(s)}>
                  {s}
                </button>
              ))}
            </div>

            <form
              className="chat-input"
              onSubmit={(e) => {
                e.preventDefault()
                send(input)
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about the projects"
                aria-label="Ask the portfolio assistant"
              />
              <button type="submit" className="mono" style={{ color: 'var(--accent)' }}>
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
