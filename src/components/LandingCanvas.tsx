import { Component, useEffect, useRef, useState, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { AtlasScene } from '@/components/canvas/AtlasScene'
import { CanvasFallback } from '@/components/CanvasFallback'
import { useLanguage } from '@/lang/LanguageProvider'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { useTheme } from '@/theme/ThemeProvider'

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
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/** Render only while the canvas is on screen and the tab is focused. */
function useAwake(ref: React.RefObject<HTMLElement | null>): boolean {
  const [visible, setVisible] = useState(true)
  const [focused, setFocused] = useState(
    () => typeof document === 'undefined' || !document.hidden,
  )

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.01 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref])

  useEffect(() => {
    const onVisibility = () => setFocused(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  return visible && focused
}

export function LandingCanvas() {
  const host = useRef<HTMLDivElement>(null)
  const [supported, setSupported] = useState<boolean | null>(null)
  const reduced = useReducedMotion()
  const { theme } = useTheme()
  const { pack } = useLanguage()
  const awake = useAwake(host)

  useEffect(() => {
    setSupported(isWebGLAvailable())
  }, [])

  if (supported === false) return <CanvasFallback />

  return (
    <div className="canvas-slot" ref={host} aria-hidden="true">
      {supported === null ? null : (
        <WebGLErrorBoundary fallback={<CanvasFallback />}>
          <Canvas
            dpr={[1, 1.6]}
            frameloop={reduced ? 'demand' : awake ? 'always' : 'never'}
            gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
            camera={{ position: [0, 0.92, 4.3], fov: 38 }}
            style={{ pointerEvents: 'none' }}
          >
            <AtlasScene
              theme={theme}
              highlightPeriodId={pack?.primaryPeriod ?? null}
              reduced={reduced}
            />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  )
}
