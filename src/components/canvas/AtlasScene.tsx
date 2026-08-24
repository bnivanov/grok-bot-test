import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import type { Group, Mesh, MeshStandardMaterial, Points } from 'three'
import { MathUtils } from 'three'
import { periods } from '@/data/catalog'
import { SPINE_END, SPINE_START, eraAccent } from '@/data/eras'
import { THEME_GROUND, type ThemeName } from '@/theme/themes'

/**
 * The landing canvas is a spatial reading of the same ten-period spine the
 * Human view lists: one slab per period, length proportional to its span,
 * placed on a shared year axis and receding into depth. Overlapping eras
 * overlap in space. Nothing here is decorative geometry.
 */

const SPAN_X = 5.6
const DEPTH_STEP = 0.46
const SLAB_HEIGHT = 0.08
const SLAB_DEPTH = 0.34

interface SceneProps {
  theme: ThemeName
  highlightPeriodId: string | null
  reduced: boolean
}

interface SlabSpec {
  id: string
  x: number
  z: number
  y: number
  width: number
  color: string
}

function useSlabs(theme: ThemeName): SlabSpec[] {
  return useMemo(() => {
    const span = SPINE_END - SPINE_START
    return periods.map((period, index) => {
      const end = period.yearEnd ?? SPINE_END
      const start = (period.yearStart - SPINE_START) / span
      const finish = (end - SPINE_START) / span
      const width = Math.max((finish - start) * SPAN_X, 0.35)
      const center = ((start + finish) / 2 - 0.5) * SPAN_X
      return {
        id: period.id,
        x: center,
        z: -index * DEPTH_STEP,
        y: index * 0.018,
        width,
        color: eraAccent(period.id, theme),
      }
    })
  }, [theme])
}

function Slab({
  spec,
  highlighted,
  baseGlow,
}: {
  spec: SlabSpec
  highlighted: boolean
  baseGlow: number
}) {
  const mesh = useRef<Mesh>(null)
  const lift = highlighted ? 0.16 : 0

  useFrame((_, delta) => {
    const node = mesh.current
    if (!node) return
    node.position.y = MathUtils.damp(node.position.y, spec.y + lift, 5, delta)
    const material = node.material as MeshStandardMaterial
    material.emissiveIntensity = MathUtils.damp(
      material.emissiveIntensity,
      highlighted ? baseGlow + 0.5 : baseGlow,
      5,
      delta,
    )
  })

  return (
    <mesh ref={mesh} position={[spec.x, spec.y, spec.z]}>
      <boxGeometry args={[spec.width, SLAB_HEIGHT, SLAB_DEPTH]} />
      <meshStandardMaterial
        color={spec.color}
        emissive={spec.color}
        emissiveIntensity={baseGlow}
        roughness={0.62}
        metalness={0}
        toneMapped={false}
      />
    </mesh>
  )
}

/** Drop lines from each slab to the floor, plus the year graticule.
 *  One merged geometry so the whole chart costs a single draw call. */
function Graticule({ slabs, color }: { slabs: SlabSpec[]; color: string }) {
  const positions = useMemo(() => {
    const points: number[] = []
    const floorY = -0.62
    const backDepth = (periods.length - 1) * DEPTH_STEP

    for (let tick = 0; tick <= 8; tick += 1) {
      const x = (tick / 8 - 0.5) * SPAN_X
      points.push(x, floorY, 0.4, x, floorY, -backDepth - 0.4)
    }
    for (let row = 0; row <= periods.length; row += 1) {
      const z = 0.2 - row * DEPTH_STEP
      points.push(-SPAN_X / 2, floorY, z, SPAN_X / 2, floorY, z)
    }
    for (const slab of slabs) {
      const left = slab.x - slab.width / 2
      const right = slab.x + slab.width / 2
      points.push(left, slab.y, slab.z, left, floorY, slab.z)
      points.push(right, slab.y, slab.z, right, floorY, slab.z)
    }

    return new Float32Array(points)
  }, [slabs])

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color={color} transparent opacity={0.7} />
    </lineSegments>
  )
}

function Dust({ color, reduced }: { color: string; reduced: boolean }) {
  const ref = useRef<Points>(null)
  const positions = useMemo(() => {
    const count = 520
    const array = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      array[i * 3] = (Math.random() - 0.5) * 9
      array[i * 3 + 1] = (Math.random() - 0.5) * 3.6
      array[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1.6
    }
    return array
  }, [])

  useFrame((state) => {
    if (reduced || !ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.012
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.012}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  )
}

export function AtlasScene({ theme, highlightPeriodId, reduced }: SceneProps) {
  const group = useRef<Group>(null)
  const slabs = useSlabs(theme)
  const { camera } = useThree()
  const gallery = theme === 'gallery'
  const ground = THEME_GROUND[theme]
  const lineColor = gallery ? '#5a4f40' : '#9c8f79'
  const dustColor = gallery ? '#c8bda8' : '#8b8172'

  useFrame((state, delta) => {
    if (reduced) return
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.07) * 0.11
      group.current.rotation.x = -0.02 + Math.sin(t * 0.05) * 0.012
    }
    // Pointer parallax, damped so it reads as a slow head-turn, not a cursor toy.
    camera.position.x = MathUtils.damp(camera.position.x, state.pointer.x * 0.5, 2.4, delta)
    camera.position.y = MathUtils.damp(
      camera.position.y,
      0.92 + state.pointer.y * 0.22,
      2.4,
      delta,
    )
    camera.lookAt(0, -0.12, -1.3)
  })

  return (
    <>
      <fog attach="fog" args={[ground, 6, 13]} />
      <ambientLight intensity={gallery ? 0.5 : 0.42} />
      <directionalLight position={[2.5, 4, 3]} intensity={gallery ? 1.35 : 0.85} />
      <group ref={group} position={[0.7, -0.14, 0]} rotation={[-0.02, 0, 0]}>
        <Graticule slabs={slabs} color={lineColor} />
        {slabs.map((slab) => (
          <Slab
            key={slab.id}
            spec={slab}
            highlighted={slab.id === highlightPeriodId}
            baseGlow={gallery ? 0.22 : 0.05}
          />
        ))}
        <Dust color={dustColor} reduced={reduced} />
      </group>
    </>
  )
}
