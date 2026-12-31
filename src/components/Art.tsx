import { useEffect, useRef } from 'react'

export type World = 'bayyina' | 'careely' | 'sanad' | 'medical' | 'sada'

// Live picture of each project. It runs on its own, follows the pointer and pulses on click.
export function Art({ world }: { world: World }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current!
    const g = cv.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, raf = 0, pulse = -9, t = 0
    let mouse: { x: number; y: number } | null = null

    const PAPER = '242,239,233', HOT = getComputedStyle(cv).getPropertyValue('--hot').trim() || '228,105,59'
    const ink = (a: number, c = PAPER) => `rgba(${c},${a})`
    const line = (d: string, color: string, w = 1) => {
      g.strokeStyle = color
      g.lineWidth = w
      g.stroke(new Path2D(d))
    }
    const dot = (x: number, y: number, r: number, color: string) => {
      g.fillStyle = color
      g.beginPath()
      g.arc(x, y, r, 0, 7)
      g.fill()
    }
    const text = (s: string, x: number, y: number, color = ink(0.8), size = 13) => {
      g.fillStyle = color
      g.font = `500 ${size}px 'IBM Plex Mono', monospace`
      g.textAlign = 'center'
      g.fillText(s, x, y)
    }

    const draw = () => {
      g.clearRect(0, 0, W, H)
      const wide = W > 500
      const x0 = 20, w = W - 40
      const cx = x0 + w / 2, cy = H / 2, h = H * 0.72, y0 = cy - h / 2
      const m = mouse ?? { x: cx + Math.cos(t * 0.6) * w * 0.3, y: cy + Math.sin(t * 0.9) * h * 0.3 }

      if (world === 'bayyina') {
        // A query searches page chunks; the three closest become citations.
        const chunks = Array.from({ length: 18 }, (_, i) => ({
          x: x0 + (w * ((i % 3) + 0.5)) / 3 + Math.sin(t + i) * 10,
          y: y0 + (h * (Math.floor(i / 3) + 0.5)) / 6 + Math.cos(t * 0.8 + i * 2) * 10,
          page: i + 1,
        }))
        const top = [...chunks].sort((a, b) => Math.hypot(a.x - m.x, a.y - m.y) - Math.hypot(b.x - m.x, b.y - m.y)).slice(0, 3)
        chunks.forEach((c) => {
          const on = top.includes(c)
          if (on) line(`M${m.x} ${m.y}L${c.x} ${c.y}`, ink(0.8, HOT), 1.5)
          g.strokeStyle = on ? ink(1, HOT) : ink(0.3)
          g.strokeRect(c.x - 32, c.y - 22, 64, 44)
          for (let k = 0; k < 3; k++) line(`M${c.x - 22} ${c.y - 10 + k * 10}h${44 - k * 9}`, on ? ink(0.9, HOT) : ink(0.25), 2)
          if (on) text(`p. ${c.page}`, c.x - 52, c.y + 4, ink(1, HOT))
        })
        dot(m.x, m.y, 7, ink(1, HOT))
        text('question', m.x, m.y - 16)
      }

      if (world === 'careely') {
        // CV skills flow to job requirements.
        const skills = ['Python', 'FastAPI', 'NLP', 'RAG', 'Docker', 'SQL']
        const pair = [1, 3, 0, 2, 5, 4]
        const y = (i: number) => y0 + (h * (i + 0.5)) / 6
        const a = x0 + 70, b = x0 + w - 70
        const hover = Math.max(0, Math.min(5, Math.floor((m.y - y0) / (h / 6))))
        skills.forEach((s, i) => {
          const j = pair[i], on = i === hover
          line(`M${a} ${y(i)}C${cx} ${y(i)} ${cx} ${y(j)} ${b} ${y(j)}`, on ? ink(1, HOT) : ink(0.22), on ? 2.5 : 1)
          const p = (t * 0.25 + i / 6) % 1, q = 1 - p, s3 = p * p * (3 - 2 * p)
          dot(q ** 3 * a + 3 * q * p * cx + p ** 3 * b, y(i) + (y(j) - y(i)) * s3, on ? 6 : 3.5, ink(1, HOT))
          dot(a, y(i), 5, on ? ink(1, HOT) : ink(0.7))
          dot(b, y(j), 5, on ? ink(1, HOT) : ink(0.7))
          text(s, a - 40, y(i) + 4, on ? ink(1, HOT) : ink(0.75))
          text(s, b + 40, y(j) + 4, on ? ink(1, HOT) : ink(0.75))
        })
        text('CV', a, y0 - 14, ink(1), 18)
        text('Job', b, y0 - 14, ink(1), 18)
      }

      if (world === 'sanad') {
        // A question becomes SQL, then a chart.
        const q = 'SELECT branch, SUM(amount) … GROUP BY branch'
        text(q.slice(0, Math.floor((t * 14) % (q.length + 20))) + '▍', cx, y0 + 10, ink(1, HOT), wide ? 15 : 12)
        const bars = [0.92, 0.84, 0.76, 0.5, 0.3, 0.62], bw = w / 6
        const hover = Math.floor((m.x - x0) / bw)
        bars.forEach((v, i) => {
          const bh = h * 0.45 * v * (0.93 + Math.sin(t * 2 + i) * 0.07), on = i === hover
          g.fillStyle = on ? ink(0.9, HOT) : ink(0.18)
          g.fillRect(x0 + i * bw + 10, y0 + h * 0.6 - bh, bw - 20, bh)
          if (on) text(`${Math.round(v * 448)}k`, x0 + i * bw + bw / 2, y0 + h * 0.6 - bh - 10)
        })
        const row = Math.floor((t * 1.5) % 4)
        for (let r = 0; r < 4; r++)
          for (let c = 0; c < 6; c++) {
            const yy = y0 + h * 0.68 + r * 34
            g.strokeStyle = r === row ? ink(0.9, HOT) : ink(0.22)
            g.strokeRect(x0 + c * bw + 4, yy, bw - 8, 26)
            line(`M${x0 + c * bw + 16} ${yy + 13}h${(bw - 40) * (0.4 + ((r + c) % 4) / 6)}`, ink(0.35), 3)
          }
      }


      if (world === 'sada') {
        // Two voices share one recording; the pointer picks a turn.
        const n = 30, bw = w / n
        const pick = Math.max(0, Math.min(n - 1, Math.floor((m.x - x0) / bw)))
        for (let i = 0; i < n; i++) {
          const second = i % 5 === 1 || i % 9 === 4
          const amp = 0.22 + Math.abs(Math.sin(i * 1.9 + t * 1.3)) * 0.62
          const bh = h * 0.5 * amp
          const on = i === pick
          g.fillStyle = on ? ink(0.95, HOT) : second ? ink(0.32) : ink(0.16)
          const top = second ? cy - bh : cy + 6
          g.fillRect(x0 + i * bw + 3, top, bw - 6, bh)
        }
        line(`M${x0} ${cy + 3}h${w}`, ink(0.45))
        text('Speaker 1', x0 + 44, y0 + 6, ink(0.7))
        text('Speaker 2', x0 + 44, y0 + h + 4, ink(0.9, HOT))
        dot(x0 + pick * bw + bw / 2, cy, 5, ink(1, HOT))
        text(`${Math.floor(pick / 3)}:${String((pick * 7) % 60).padStart(2, '0')}`, x0 + pick * bw + bw / 2, y0 - 12, ink(0.9), 12)
      }

      if (world === 'medical') {
        // Two rotating molecules and the interaction between them.
        const R = Math.min(w * 0.13, 70)
        const mol = (mx: number, dir: number, name: string) => {
          const atoms = Array.from({ length: 6 }, (_, i) => {
            const an = t * 0.35 * dir + (i * Math.PI) / 3
            return { x: mx + Math.cos(an) * R, y: cy + Math.sin(an) * R, ox: mx + Math.cos(an) * R * 1.6, oy: cy + Math.sin(an) * R * 1.6 }
          })
          atoms.forEach((p, i) => {
            const n = atoms[(i + 1) % 6]
            line(`M${p.x} ${p.y}L${n.x} ${n.y}`, ink(0.6), 2)
            if (i % 2 === 0) {
              line(`M${p.x} ${p.y}L${p.ox} ${p.oy}`, ink(0.4), 1.5)
              dot(p.ox, p.oy, Math.hypot(p.ox - m.x, p.oy - m.y) < 60 ? 13 : 7, ink(0.9, HOT))
            }
            dot(p.x, p.y, Math.hypot(p.x - m.x, p.y - m.y) < 60 ? 14 : 8, ink(0.85))
          })
          text(name, mx, cy + R * 2.3, ink(0.9), 16)
        }
        const a = x0 + w * 0.24, b = x0 + w * 0.76
        mol(a, 1, 'Warfarin')
        mol(b, -1, 'Amiodarone')
        for (let i = 0; i < 14; i++) {
          const p = (i / 14 + t * 0.2) % 1
          dot(a + (b - a) * p, cy + Math.sin(p * Math.PI * 3 + t * 2) * 30, 3, ink(Math.sin(p * Math.PI), HOT))
        }
        text('interaction', cx, cy - R * 1.9, ink(1, HOT))
      }

      const age = t - pulse
      if (age < 1.2) {
        g.strokeStyle = ink(1 - age / 1.2, HOT)
        g.lineWidth = 2
        g.beginPath()
        g.arc(m.x, m.y, age * 220, 0, 7)
        g.stroke()
      }
    }

    const size = () => {
      const d = Math.min(devicePixelRatio, 2)
      W = cv.clientWidth
      H = cv.clientHeight
      cv.width = W * d
      cv.height = H * d
      g.setTransform(d, 0, 0, d, 0, 0)
      draw()
    }
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top }
      if (still) draw()
    }
    const down = (e: PointerEvent) => {
      move(e)
      pulse = t
    }
    const loop = () => {
      t += 0.016
      draw()
      raf = requestAnimationFrame(loop)
    }

    size()
    if (!still) loop()
    addEventListener('resize', size)
    cv.addEventListener('pointermove', move)
    cv.addEventListener('pointerdown', down)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', size)
      cv.removeEventListener('pointermove', move)
      cv.removeEventListener('pointerdown', down)
    }
  }, [world])

  return <canvas ref={ref} />
}
