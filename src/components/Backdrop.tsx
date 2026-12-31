import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const POINTS = 900
const RADIUS = 21

function fibonacciSphere(n: number, r: number) {
  const out: number[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const radius = Math.sqrt(1 - y * y)
    const theta = golden * i
    out.push(Math.cos(theta) * radius * r, y * r, Math.sin(theta) * radius * r)
  }
  return out
}

function ring(r: number, segments: number, axis: 'x' | 'y' | 'z') {
  const pts: number[] = []
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2
    const c = Math.cos(a) * r
    const s = Math.sin(a) * r
    if (axis === 'y') pts.push(c, 0, s)
    else if (axis === 'x') pts.push(c, s, 0)
    else pts.push(0, c, s)
  }
  return pts
}

export function Backdrop() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200)
    camera.position.set(0, 0, 34)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.domElement.style.display = 'block'
    host.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    const shellGeo = new THREE.BufferGeometry()
    shellGeo.setAttribute('position', new THREE.Float32BufferAttribute(fibonacciSphere(POINTS, RADIUS), 3))
    const shellMat = new THREE.PointsMaterial({
      color: 0xf2efe9,
      size: 0.052,
      transparent: true,
      opacity: 0.42,
      sizeAttenuation: true,
      depthWrite: false,
    })
    group.add(new THREE.Points(shellGeo, shellMat))

    const accentGeo = new THREE.BufferGeometry()
    accentGeo.setAttribute('position', new THREE.Float32BufferAttribute(fibonacciSphere(26, RADIUS * 0.86), 3))
    const accentMat = new THREE.PointsMaterial({
      color: 0xe4693b,
      size: 0.07,
      transparent: true,
      opacity: 0.42,
      sizeAttenuation: true,
      depthWrite: false,
    })
    group.add(new THREE.Points(accentGeo, accentMat))

    // a wireframe solid at the centre gives the field an object to read against
    const solidGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(5.2, 1))
    const solidMat = new THREE.LineBasicMaterial({ color: 0xe4693b, transparent: true, opacity: 0.12 })
    const solid = new THREE.LineSegments(solidGeo, solidMat)
    group.add(solid)

    const ringMat = new THREE.LineBasicMaterial({ color: 0xf2efe9, transparent: true, opacity: 0.055 })
    const ringGeos: THREE.BufferGeometry[] = []
    ;(['y', 'x', 'z'] as const).forEach((axis) => {
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(ring(RADIUS * 0.99, 180, axis), 3))
      ringGeos.push(g)
      group.add(new THREE.LineLoop(g, ringMat))
    })

    let scroll = 0
    let current = 0
    let raf = 0
    let t = 0

    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight
      scroll = max > 0 ? window.scrollY / max : 0
      host.style.opacity = String(Math.max(0.35, 1 - window.scrollY / window.innerHeight))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const render = () => {
      t += 0.0022
      current += (scroll - current) * 0.05
      group.rotation.y = t + current * 2.4
      group.rotation.x = -0.28 + current * 0.9
      group.rotation.z = Math.sin(t * 0.6) * 0.08
      solid.rotation.y = -t * 1.6
      solid.rotation.x = t * 0.7
      camera.position.z = 34 - current * 10
      camera.position.y = current * 3
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
      raf = requestAnimationFrame(render)
    }
    render()

    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    onResize()
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      shellGeo.dispose()
      shellMat.dispose()
      accentGeo.dispose()
      accentMat.dispose()
      solidGeo.dispose()
      solidMat.dispose()
      ringGeos.forEach((g) => g.dispose())
      ringMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={hostRef} aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }} />
}
