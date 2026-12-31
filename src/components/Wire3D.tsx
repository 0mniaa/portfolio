import { useEffect, useRef } from 'react'
import * as THREE from 'three'

type Props = {
  size?: number
  color?: string
  detail?: number
  speed?: number
  opacity?: number
}

/** A small, self-contained wireframe icosahedron. Used as the assistant's mark. */
export function Wire3D({ size = 24, color = '#E4693B', detail = 0, speed = 0.006, opacity = 0.95 }: Props) {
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
    camera.position.set(0, 0, 5.2)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(size, size)
    renderer.domElement.style.display = 'block'
    host.appendChild(renderer.domElement)

    const geo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.55, detail))
    const mat = new THREE.LineBasicMaterial({ color: new THREE.Color(color), transparent: true, opacity })
    const mesh = new THREE.LineSegments(geo, mat)
    scene.add(mesh)

    let raf = 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const render = () => {
      if (!reduce) {
        mesh.rotation.y += speed
        mesh.rotation.x += speed * 0.45
      }
      renderer.render(scene, camera)
      raf = requestAnimationFrame(render)
    }
    render()

    return () => {
      cancelAnimationFrame(raf)
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [size, color, detail, speed, opacity])

  return (
    <span
      ref={hostRef}
      aria-hidden="true"
      style={{ width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', lineHeight: 0 }}
    />
  )
}
