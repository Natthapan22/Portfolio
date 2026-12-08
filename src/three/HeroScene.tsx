import { Float, MeshDistortMaterial, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

/** Pointer position normalised to -1..1, tracked on window so overlaid text never blocks it. */
const pointer = { x: 0, y: 0 }

function Core() {
  const group = useRef<THREE.Group>(null)
  const shell = useRef<THREE.Mesh>(null)
  const ring = useRef<THREE.Group>(null)
  const { viewport } = useThree()
  const wide = viewport.width > 7
  const scale = wide ? 0.8 : 0.62

  // Small "containers" orbiting the core: a quiet nod to infrastructure.
  const boxes = useMemo(
    () => Array.from({ length: 7 }, (_, i) => {
      const a = (i / 7) * Math.PI * 2
      return { a, r: 2.35 + (i % 2) * 0.25, y: Math.sin(i * 1.7) * 0.35, s: 0.16 + (i % 3) * 0.05 }
    }),
    [],
  )

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    const tx = pointer.y * 0.35
    const ty = pointer.x * 0.5
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tx, 3, dt)
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ty, 3, dt)
    g.position.x = THREE.MathUtils.damp(g.position.x, (wide ? viewport.width * 0.25 : 0) + pointer.x * 0.15, 3, dt)
    g.position.y = THREE.MathUtils.damp(g.position.y, (wide ? 0.15 : viewport.height * 0.27) + pointer.y * 0.1, 3, dt)
    if (shell.current) shell.current.rotation.y += dt * 0.08
    if (ring.current) ring.current.rotation.y = state.clock.elapsedTime * 0.18
  })

  return (
    <group ref={group} scale={scale}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[1.25, 32]} />
          <MeshDistortMaterial color="#A99BCB" roughness={0.18} metalness={0.15} distort={0.32} speed={1.4} />
        </mesh>
        <mesh ref={shell}>
          <icosahedronGeometry args={[1.75, 1]} />
          <meshBasicMaterial color="#F1EFEA" wireframe transparent opacity={0.1} />
        </mesh>
      </Float>
      <group ref={ring} rotation={[0.35, 0, -0.18]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.45, 0.006, 8, 180]} />
          <meshBasicMaterial color="#F1EFEA" transparent opacity={0.25} />
        </mesh>
        {boxes.map((b, i) => (
          <RoundedBox key={i} args={[b.s, b.s, b.s]} radius={b.s * 0.22} position={[Math.cos(b.a) * b.r, b.y, Math.sin(b.a) * b.r]} rotation={[b.a, b.a * 0.5, 0]}>
            <meshStandardMaterial color={i % 3 === 0 ? '#A99BCB' : '#E8E5DE'} roughness={0.35} metalness={0.2} />
          </RoundedBox>
        ))}
      </group>
    </group>
  )
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting))
    if (wrap.current) io.observe(wrap.current)
    return () => { window.removeEventListener('pointermove', move); io.disconnect() }
  }, [])

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 5, 3]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-5, -2, -2]} intensity={1.2} color="#A99BCB" />
        <pointLight position={[0, 0, 4]} intensity={6} distance={10} color="#E9E3F7" />
        <Core />
      </Canvas>
    </div>
  )
}
