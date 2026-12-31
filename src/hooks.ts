import { useEffect, useSyncExternalStore } from 'react'

// Text and items slide in each time they enter the screen.
export function useScrollMotion(page: string) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = document.querySelectorAll<HTMLElement>(
      '.ptitle, .step, .case-block, .split article',
    )
    const io = new IntersectionObserver((list) => list.forEach((e) => e.target.classList.toggle('in', e.isIntersecting)), { rootMargin: '0px 0px -6% 0px' })
    els.forEach((el) => {
      el.classList.add('mv')
      el.style.setProperty('--d', `${Array.from(el.parentElement!.children).indexOf(el) * 60}ms`)
      io.observe(el)
    })
    return () => io.disconnect()
  }, [page])
}

export function useKeyboardPaging() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key
      const down = k === 'ArrowDown' || k === 'ArrowRight' || k === 'PageDown' || k === ' '
      const up = k === 'ArrowUp' || k === 'ArrowLeft' || k === 'PageUp'
      const home = k === 'Home'
      const end = k === 'End'
      if (!down && !up && !home && !end) return
      const t = e.target as HTMLElement | null
      if (t?.closest('.reel')) return
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return

            const vh = window.innerHeight
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - vh
      const raw: number[] = []
      document.querySelectorAll('.intro, #project, #process, #skills, #experience article, .case > *, .foot').forEach((el) => {
        const r = (el as HTMLElement).getBoundingClientRect()
        const top = r.top + y
        const h = r.height
        raw.push(top)
        if (h > vh * 1.1) {
          const last = top + h - vh * 0.92
          const n = Math.max(1, Math.ceil((last - top) / (vh * 0.85)))
          for (let i = 1; i <= n; i++) raw.push(top + ((last - top) * i) / n)
        }
      })
      raw.sort((a, b) => a - b)
      const tops = raw.filter((v, i) => v > -1 && (i === 0 || v - raw[i - 1] > 40))
      let dest = y
      if (home) dest = 0
      else if (end) dest = max
      else if (down) {
        const next = tops.find((v) => v > y + 8)
        dest = next !== undefined ? next : max
      } else {
        const prev = [...tops].reverse().find((v) => v < y - 8)
        dest = prev !== undefined ? prev : 0
      }
      if (Math.abs(dest - y) < 1) return
      e.preventDefault()
      window.scrollTo({ top: dest, behavior: 'smooth' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}


export function useHash() {
  return useSyncExternalStore(
    (change) => {
      addEventListener('hashchange', change)
      return () => removeEventListener('hashchange', change)
    },
    () => location.hash,
  )
}
