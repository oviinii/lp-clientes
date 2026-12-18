import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import type { MotionValue } from 'motion/react'

/**
 * Flor de lótus 3D que desabrocha com o scroll.
 * Pétalas em anéis com geometria própria (extrudada e curvada), materiais
 * físicos e iluminação de estúdio via environment map.
 */

type LotusCanvasProps = {
  progress: MotionValue<number>
}

export default function LotusCanvas({ progress }: LotusCanvasProps) {
  return (
    <div className="mx-auto h-[320px] w-full max-w-[560px] sm:h-[400px]">
      <Canvas
        dpr={[1, 1.75]}
        frameloop="demand"
        camera={{ position: [0, 0.55, 9], fov: 32 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <Studio />
          <Lotus progress={progress} />
        </Suspense>
      </Canvas>
    </div>
  )
}

function Studio() {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const envScene = new RoomEnvironment()
    const target = pmrem.fromScene(envScene, 0.04)
    // oxlint-disable-next-line react/immutability
    scene.environment = target.texture
    return () => {
      scene.environment = null
      target.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 8, 8]} intensity={1.1} />
      <directionalLight position={[-7, -4, -5]} intensity={0.4} color="#e6e5dd" />
      <pointLight position={[0, 4, 6]} intensity={5} distance={24} />
    </>
  )
}

const RINGS = [
  {
    count: 8,
    scale: 1,
    radius: 0.5,
    y: 0,
    tiltClosed: 0.14,
    tiltOpen: 1.02,
    offset: 0,
    inner: false,
  },
  {
    count: 8,
    scale: 0.74,
    radius: 0.34,
    y: 0.1,
    tiltClosed: 0.1,
    tiltOpen: 0.72,
    offset: Math.PI / 8,
    inner: false,
  },
  {
    count: 6,
    scale: 0.48,
    radius: 0.18,
    y: 0.2,
    tiltClosed: 0.06,
    tiltOpen: 0.46,
    offset: Math.PI / 6,
    inner: true,
  },
]

function Lotus({ progress }: LotusCanvasProps) {
  const group = useRef<THREE.Group>(null)
  const pivots = useRef(new Map<string, THREE.Group>())
  const viewport = useThree((state) => state.viewport)
  const invalidate = useThree((state) => state.invalidate)

  const petal = useMemo(() => createPetalGeometry(), [])
  const materials = useMemo(
    () => ({
      outer: new THREE.MeshPhysicalMaterial({
        color: '#f2ecdc',
        roughness: 0.36,
        clearcoat: 0.6,
        clearcoatRoughness: 0.3,
        side: THREE.DoubleSide,
        sheen: 0.4,
        sheenColor: new THREE.Color('#ffffff'),
      }),
      inner: new THREE.MeshPhysicalMaterial({
        color: '#d9d8d0',
        roughness: 0.3,
        clearcoat: 0.8,
        side: THREE.DoubleSide,
      }),
      core: new THREE.MeshStandardMaterial({
        color: '#cfcec6',
        metalness: 0.85,
        roughness: 0.28,
      }),
    }),
    [],
  )

  useEffect(() => {
    const apply = () => {
      const p = progress.get()
      if (group.current) {
        group.current.rotation.set(0.34, -0.4 + p * 0.9, 0)
      }
      pivots.current.forEach((node, key) => {
        const ring = RINGS[Number(key.split('-')[0])]
        node.rotation.x =
          ring.tiltClosed + p * (ring.tiltOpen - ring.tiltClosed)
      })
      invalidate()
    }
    apply()
    return progress.on('change', apply)
  }, [progress, invalidate])

  const fit = Math.min(1.8, viewport.width / 4.6)

  return (
    <group ref={group} scale={fit}>
      {RINGS.map((ring, ringIndex) => (
        <group key={ringIndex} position={[0, ring.y, 0]}>
          {Array.from({ length: ring.count }, (_, petalIndex) => (
            <group
              key={petalIndex}
              rotation={[
                0,
                (petalIndex / ring.count) * Math.PI * 2 + ring.offset,
                0,
              ]}
            >
              <group
                ref={(el) => {
                  const key = `${ringIndex}-${petalIndex}`
                  if (el) pivots.current.set(key, el)
                  else pivots.current.delete(key)
                }}
                position={[0, 0, ring.radius]}
              >
                <mesh
                  geometry={petal}
                  material={ring.inner ? materials.inner : materials.outer}
                  scale={ring.scale}
                />
              </group>
            </group>
          ))}
        </group>
      ))}

      <mesh material={materials.core} position={[0, 0.3, 0]}>
        <sphereGeometry args={[0.12, 24, 16]} />
      </mesh>
      {Array.from({ length: 5 }, (_, index) => (
        <mesh
          key={index}
          material={materials.core}
          position={[
            Math.cos((index / 5) * Math.PI * 2) * 0.09,
            0.37,
            Math.sin((index / 5) * Math.PI * 2) * 0.09,
          ]}
        >
          <sphereGeometry args={[0.035, 12, 8]} />
        </mesh>
      ))}
    </group>
  )
}

function createPetalGeometry() {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0)
  shape.bezierCurveTo(0.34, 0.22, 0.5, 0.74, 0, 1.18)
  shape.bezierCurveTo(-0.5, 0.74, -0.34, 0.22, 0, 0)

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 24,
  })

  const position = geometry.attributes.position
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i)
    position.setZ(i, position.getZ(i) + 0.16 * y * y)
  }
  position.needsUpdate = true
  geometry.computeVertexNormals()
  return geometry
}
