import { MeshRefractionMaterial, Sparkles } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { createDiamondGeometry } from './diamondGeometry'

/** Pointer position normalised to -1..1, tracked on window so overlaid text never blocks it. */
const pointer = { x: 0, y: 0 }

/**
 * A small studio-style cube environment built in code (no HDR download, works offline on GitHub Pages):
 * a dark room with bright softbox strips and a lilac and a warm accent panel.
 * It is rendered once into a cube map for the refraction shader.
 */
function useStudioEnv() {
  const gl = useThree((s) => s.gl)
  const tex = useMemo(() => {
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#403b58')
    const panel = (color: string, intensity: number, w: number, h: number, pos: [number, number, number]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide }))
      m.position.set(...pos); m.lookAt(0, 0, 0); scene.add(m)
    }
    // A ring of softboxes at different heights gives the facets plenty of bright/dark contrast to refract.
    const ring = 9
    for (let i = 0; i < ring; i++) {
      const a = (i / ring) * Math.PI * 2
      const el = [0.9, -0.2, 0.45][i % 3] * 6
      const col = i % 3 === 1 ? '#A99BCB' : i % 3 === 2 ? '#fff1dc' : '#ffffff'
      panel(col, i % 3 === 0 ? 3.6 : 2.6, 2.4, 2.4 + (i % 2), [Math.cos(a) * 9, el, Math.sin(a) * 9])
    }
    panel('#ffffff', 3.2, 9, 1.6, [0, 10, 1])      // top strip
    panel('#A99BCB', 2.4, 7, 7, [0, -10, 0])       // lilac floor bounce
    // Cube map (not PMREM): the refraction material samples a plain cube texture.
    const rt = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })
    new THREE.CubeCamera(0.1, 100, rt).update(gl, scene)
    const t = rt.texture
    scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) { (o as THREE.Mesh).geometry.dispose(); ((o as THREE.Mesh).material as THREE.Material).dispose() } })
    return t
  }, [gl])
  useEffect(() => () => tex.dispose(), [tex])
  return tex
}

function Diamond() {
  const outer = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const { viewport, size } = useThree()
  const env = useStudioEnv()
  const geometry = useMemo(() => createDiamondGeometry(), [])
  useEffect(() => () => geometry.dispose(), [geometry])
  const wide = viewport.width > 7
  const scale = wide ? 1.3 : Math.min(0.82, viewport.width * 0.34)
  const bounces = size.width < 700 ? 2 : 3

  useFrame((_, dt) => {
    const g = outer.current
    if (!g) return
    // tilt toward the pointer
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.2 + pointer.y * 0.3, 3.2, dt)
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -pointer.x * 0.28, 3.2, dt)
    g.position.x = THREE.MathUtils.damp(g.position.x, (wide ? viewport.width * 0.24 : 0) + pointer.x * 0.18, 3, dt)
    g.position.y = THREE.MathUtils.damp(g.position.y, (wide ? 0.3 : viewport.height * 0.3) - pointer.y * 0.1, 3, dt)
    if (spin.current) spin.current.rotation.y += dt * 0.28   // slow rotation
  })

  return (
    <group ref={outer} scale={scale}>
      <group ref={spin}>
        <mesh geometry={geometry}>
          <MeshRefractionMaterial
            envMap={env}
            bounces={bounces}
            ior={2.4}
            fresnel={1}
            aberrationStrength={0.008}
            color="#ece6fa"
            toneMapped={false}
          />
        </mesh>
      </group>
      <Sparkles count={36} scale={[3.4, 3, 3.4]} size={5} speed={0.35} opacity={0.9} color="#E9E3F7" />
      <Sparkles count={14} scale={[2.6, 2.2, 2.6]} size={9} speed={0.2} opacity={0.7} color="#A99BCB" />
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
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.6, 7], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Diamond />
      </Canvas>
    </div>
  )
}
