import { useEffect, useRef } from 'react'
import * as THREE from 'three'

type Props = { size?: number }

/**
 * The portfolio assistant's figure: a wireframe head, one orbit ring, two lit eyes.
 * Small, self-contained, and it bobs rather than spins so it reads as a presence.
 */
export function AssistantOrb({ size = 56 }: Props) {
  const hostRef = useRef<HTMLSpanElement>(null)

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
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50)
    camera.position.set(0, 0, 6.2)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(size, size)
    renderer.domElement.style.display = 'block'
    host.appendChild(renderer.domElement)

    const head = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.65, 1)),
      new THREE.LineBasicMaterial({ color: new THREE.Color('#F2EFE9'), transparent: true, opacity: 0.46 }),
    )
    scene.add(head)

    const ringPts: THREE.Vector3[] = []
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2
      ringPts.push(new THREE.Vector3(Math.cos(a) * 2.35, 0, Math.sin(a) * 2.35))
    }
    const ring = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(ringPts),
      new THREE.LineBasicMaterial({ color: new THREE.Color('#E4693B'), transparent: true, opacity: 0.85 }),
    )
    ring.rotation.x = 1.15
    scene.add(ring)

    const eyeGeo = new THREE.SphereGeometry(0.19, 12, 12)
    const eyeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#E4693B') })
    const eyes = new THREE.Group()
    const left = new THREE.Mesh(eyeGeo, eyeMat)
    const right = new THREE.Mesh(eyeGeo, eyeMat)
    left.position.set(-0.42, 0.22, 1.42)
    right.position.set(0.42, 0.22, 1.42)
    eyes.add(left, right)
    scene.add(eyes)

    let raf = 0
    const t0 = performance.now()
    const loop = () => {
      const t = (performance.now() - t0) / 1000
      head.rotation.y = t * 0.5
      head.rotation.x = Math.sin(t * 0.6) * 0.2
      head.position.y = Math.sin(t * 1.1) * 0.07
      eyes.position.y = head.position.y
      ring.rotation.z = t * 1.1
      ring.rotation.x = 1.15 + Math.sin(t * 0.7) * 0.3
      ring.rotation.y = Math.sin(t * 0.5) * 0.35
      renderer.render(scene, camera)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      renderer.dispose()
      head.geometry.dispose()
      ;(head.material as THREE.Material).dispose()
      ring.geometry.dispose()
      ;(ring.material as THREE.Material).dispose()
      eyeGeo.dispose()
      eyeMat.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [size])

  return <span ref={hostRef} className="orb-host" style={{ width: size, height: size }} />
}
