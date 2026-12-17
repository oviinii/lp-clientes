import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import type { MotionValue } from 'motion/react'

/**
 * Modelo 3D real da armação, construído em geometria Three.js:
 * aro extrudado, lentes com material de vidro, ponte, dobradiças e hastes no eixo Z.
 * A rotação acompanha o scroll da seção (MotionValue) com render sob demanda.
 */

const LENS_W = 4.9
const LENS_H = 3.4
const BRIDGE_GAP = 1.35
const RIM = 0.21
const LENS_CENTER_X = LENS_W / 2 + BRIDGE_GAP / 2
const OUTER_X = LENS_W + BRIDGE_GAP / 2

type GlassesCanvasProps = {
  progress: MotionValue<number>
}

export default function GlassesCanvas({ progress }: GlassesCanvasProps) {
  return (
    <div className="mx-auto h-[300px] w-full max-w-[680px] sm:h-[360px]">
      <Canvas
        dpr={[1, 1.75]}
        frameloop="demand"
        camera={{ position: [0, 0, 15], fov: 30 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <Studio />
          <GlassesModel progress={progress} />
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
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 8, 10]} intensity={0.9} />
      <directionalLight
        position={[-8, -3, -6]}
        intensity={0.35}
        color="#a7e05b"
      />
      <pointLight position={[0, 2, 8]} intensity={6} distance={30} />
    </>
  )
}

function GlassesModel({ progress }: GlassesCanvasProps) {
  const group = useRef<THREE.Group>(null)
  const viewport = useThree((state) => state.viewport)
  const invalidate = useThree((state) => state.invalidate)
  const parts = useMemo(() => buildGlasses(), [])

  useEffect(() => {
    const apply = () => {
      const node = group.current
      if (!node) return
      const p = progress.get()
      node.rotation.set(
        0.12 + Math.sin(p * Math.PI) * 0.1,
        -0.5 + p * Math.PI * 2,
        0,
      )
      invalidate()
    }
    apply()
    return progress.on('change', apply)
  }, [progress, invalidate])

  const fit = Math.min(1, viewport.width / 12.4)

  return (
    <group ref={group} scale={fit}>
      <mesh
        geometry={parts.rim}
        material={parts.frameMaterial}
        position={[-LENS_CENTER_X, 0, 0]}
      />
      <mesh
        geometry={parts.rim}
        material={parts.frameMaterial}
        position={[LENS_CENTER_X, 0, 0]}
      />
      <mesh
        geometry={parts.lens}
        material={parts.lensMaterial}
        position={[-LENS_CENTER_X, 0, 0.03]}
      />
      <mesh
        geometry={parts.lens}
        material={parts.lensMaterial}
        position={[LENS_CENTER_X, 0, 0.03]}
      />
      <mesh geometry={parts.bridge} material={parts.frameMaterial} />
      <mesh geometry={parts.templeRight} material={parts.frameMaterial} />
      <mesh geometry={parts.templeLeft} material={parts.frameMaterial} />
      <mesh geometry={parts.tipRight} material={parts.tipMaterial} />
      <mesh geometry={parts.tipLeft} material={parts.tipMaterial} />
      <mesh
        geometry={parts.hinge}
        material={parts.frameMaterial}
        position={[OUTER_X - 0.04, 0.16, 0]}
      />
      <mesh
        geometry={parts.hinge}
        material={parts.frameMaterial}
        position={[-OUTER_X + 0.04, 0.16, 0]}
      />
      <mesh
        geometry={parts.pad}
        material={parts.padMaterial}
        position={[-0.44, -0.42, 0.32]}
        rotation={[0.2, 0, 0.35]}
      />
      <mesh
        geometry={parts.pad}
        material={parts.padMaterial}
        position={[0.44, -0.42, 0.32]}
        rotation={[0.2, 0, -0.35]}
      />
      <mesh
        geometry={parts.screw}
        material={parts.metalMaterial}
        position={[OUTER_X - 0.02, 0.16, 0.18]}
      />
      <mesh
        geometry={parts.screw}
        material={parts.metalMaterial}
        position={[-OUTER_X + 0.02, 0.16, 0.18]}
      />
    </group>
  )
}

function superellipse(a: number, b: number, exponent = 3.2, segments = 72) {
  const points: THREE.Vector2[] = []
  for (let i = 0; i < segments; i++) {
    const t = (i / segments) * Math.PI * 2
    const cos = Math.cos(t)
    const sin = Math.sin(t)
    const x = Math.sign(cos) * Math.pow(Math.abs(cos), 2 / exponent) * a
    const y = Math.sign(sin) * Math.pow(Math.abs(sin), 2 / exponent) * b
    // base levemente mais estreita, estilo panto
    points.push(new THREE.Vector2(x, y * (y < 0 ? 0.94 : 1)))
  }
  return points
}

function shapeFrom(points: THREE.Vector2[]) {
  const shape = new THREE.Shape()
  shape.moveTo(points[0].x, points[0].y)
  shape.splineThru(points.slice(1))
  shape.closePath()
  return shape
}

function pathFrom(points: THREE.Vector2[]) {
  const path = new THREE.Path()
  path.moveTo(points[0].x, points[0].y)
  path.splineThru(points.slice(1))
  path.closePath()
  return path
}

function templeCurve(side: 1 | -1) {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * (OUTER_X + 0.02), 0.16, 0),
    new THREE.Vector3(side * (OUTER_X + 0.22), 0.12, -1.6),
    new THREE.Vector3(side * (OUTER_X + 0.34), -0.02, -5),
    new THREE.Vector3(side * (OUTER_X + 0.38), -0.28, -8.6),
    new THREE.Vector3(side * (OUTER_X + 0.3), -0.72, -11),
  ])
}

function buildGlasses() {
  const innerPoints = superellipse(LENS_W / 2, LENS_H / 2)
  const outerPoints = superellipse(LENS_W / 2 + RIM, LENS_H / 2 + RIM)

  const rimShape = shapeFrom(outerPoints)
  rimShape.holes.push(pathFrom(innerPoints))

  const rim = new THREE.ExtrudeGeometry(rimShape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 2,
    curveSegments: 16,
  })
  rim.center()

  const lens = new THREE.ExtrudeGeometry(shapeFrom(innerPoints), {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.03,
    bevelSegments: 1,
    curveSegments: 16,
  })
  lens.center()

  const frameMaterial = new THREE.MeshPhysicalMaterial({
    color: '#63c414',
    roughness: 0.3,
    metalness: 0,
    clearcoat: 0.9,
    clearcoatRoughness: 0.2,
    envMapIntensity: 0.6,
  })

  const lensMaterial = new THREE.MeshPhysicalMaterial({
    color: '#eaffdc',
    transparent: true,
    opacity: 0.16,
    roughness: 0.04,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    iridescence: 0.7,
    iridescenceIOR: 1.32,
    iridescenceThicknessRange: [120, 380],
    envMapIntensity: 0.5,
    side: THREE.DoubleSide,
    depthWrite: false,
  })

  const tipMaterial = new THREE.MeshPhysicalMaterial({
    color: '#3f6b22',
    roughness: 0.5,
    transparent: true,
    opacity: 0.92,
  })

  const padMaterial = new THREE.MeshPhysicalMaterial({
    color: '#dff7c9',
    roughness: 0.25,
    transparent: true,
    opacity: 0.55,
  })

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: '#cfd6c2',
    metalness: 1,
    roughness: 0.25,
  })

  const bridge = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-BRIDGE_GAP / 2 + 0.02, 0.42, 0),
      new THREE.Vector3(0, 0.72, 0),
      new THREE.Vector3(BRIDGE_GAP / 2 - 0.02, 0.42, 0),
    ]),
    32,
    0.1,
    12,
    false,
  )

  const rightCurve = templeCurve(1)
  const leftCurve = templeCurve(-1)
  const templeRight = new THREE.TubeGeometry(rightCurve, 80, 0.085, 12, false)
  const templeLeft = new THREE.TubeGeometry(leftCurve, 80, 0.085, 12, false)

  const tipRight = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      ...rightCurve.points.slice(3),
      new THREE.Vector3(OUTER_X + 0.24, -1.05, -11.9),
    ]),
    40,
    0.12,
    12,
    false,
  )
  const tipLeft = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      ...leftCurve.points.slice(3),
      new THREE.Vector3(-OUTER_X - 0.24, -1.05, -11.9),
    ]),
    40,
    0.12,
    12,
    false,
  )

  const hinge = new THREE.CylinderGeometry(0.1, 0.1, 0.26, 12)
  const pad = new THREE.SphereGeometry(0.16, 16, 12)
  pad.scale(0.55, 1, 0.45)
  const screw = new THREE.SphereGeometry(0.05, 12, 8)

  return {
    rim,
    lens,
    bridge,
    templeRight,
    templeLeft,
    tipRight,
    tipLeft,
    hinge,
    pad,
    screw,
    frameMaterial,
    lensMaterial,
    tipMaterial,
    padMaterial,
    metalMaterial,
  }
}
