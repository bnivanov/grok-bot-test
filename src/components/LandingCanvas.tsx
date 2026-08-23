import { Component, type ReactNode, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')
    )
  } catch {
    return false
  }
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

function AtlasForm() {
  const mesh = useRef<Mesh>(null)
  useFrame((_, delta) => {
    if (!mesh.current) return
    mesh.current.rotation.y += delta * 0.22
    mesh.current.rotation.x += delta * 0.05
  })
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.15, 0]} />
      <meshStandardMaterial color="#e8e0d0" wireframe transparent opacity={0.85} />
    </mesh>
  )
}

function Fallback() {
  return (
    <div className="canvas-fallback" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="canvas-fallback-mark">
        <polygon points="100,12 188,100 100,188 12,100" fill="none" stroke="currentColor" />
        <circle cx="100" cy="100" r="10" fill="currentColor" />
      </svg>
    </div>
  )
}

export function LandingCanvas() {
  const [ok, setOk] = useState<boolean | null>(null)

  useEffect(() => {
    setOk(isWebGLAvailable())
  }, [])

  if (ok === null) return <div className="canvas-slot" aria-hidden="true" />
  if (!ok) return <Fallback />

  return (
    <div className="canvas-slot">
      <WebGLErrorBoundary fallback={<Fallback />}>
        <Canvas
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          camera={{ position: [0, 0, 3.4], fov: 42 }}
          style={{ pointerEvents: 'none' }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[3, 2, 4]} intensity={1.05} />
          <AtlasForm />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  )
}
