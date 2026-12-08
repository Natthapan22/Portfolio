import * as THREE from 'three'

/**
 * Procedural round-brilliant-style gem with 8-fold symmetry:
 * table, 8 star facets, 8 bezel (kite) facets, 16 upper-girdle facets,
 * girdle band, 16 lower-girdle facets, 8 pavilion mains and a culet point.
 * Proportions follow a classic ideal cut (table ≈ 55 %, crown ≈ 16 %, pavilion ≈ 43 % of the diameter).
 * Flat-shaded, so every facet is a crisp plane for the refraction shader.
 */
export function createDiamondGeometry(): THREE.BufferGeometry {
  const R = 1
  const tableR = 0.56 * R
  const crownH = 0.32 * R
  const girdleT = 0.03 * R
  const pavilionD = 0.86 * R
  const starR = 0.8 * R
  const starY = crownH * 0.42
  const pavR = 0.5 * R
  const pavY = -(girdleT + pavilionD * 0.5)

  const pt = (r: number, a: number, y: number) => new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)
  const step = Math.PI / 4
  const T = Array.from({ length: 8 }, (_, i) => pt(tableR, i * step, crownH))
  const S = Array.from({ length: 8 }, (_, i) => pt(starR, (i + 0.5) * step, starY))
  const G = Array.from({ length: 16 }, (_, j) => pt(R, j * (step / 2), girdleT / 2))
  const Gb = Array.from({ length: 16 }, (_, j) => pt(R, j * (step / 2), -girdleT / 2))
  const P = Array.from({ length: 8 }, (_, i) => pt(pavR, (i + 0.5) * step, pavY))
  const culet = new THREE.Vector3(0, -(girdleT / 2 + pavilionD), 0)
  const top = new THREE.Vector3(0, crownH, 0)
  const inside = new THREE.Vector3(0, -0.2, 0)

  const tris: THREE.Vector3[][] = []
  const m = (i: number, n: number) => ((i % n) + n) % n
  const add = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => tris.push([a, b, c])

  for (let i = 0; i < 8; i++) {
    const i1 = m(i + 1, 8), i0 = m(i - 1, 8)
    add(top, T[i], T[i1])                                   // table
    add(T[i], T[i1], S[i])                                  // star facet
    add(T[i], S[i], G[m(2 * i, 16)]); add(T[i], G[m(2 * i, 16)], S[i0]) // bezel kite
    add(S[i], G[m(2 * i, 16)], G[m(2 * i + 1, 16)])         // upper girdle
    add(S[i], G[m(2 * i + 1, 16)], G[m(2 * i + 2, 16)])
    add(P[i], Gb[m(2 * i, 16)], Gb[m(2 * i + 1, 16)])       // lower girdle
    add(P[i], Gb[m(2 * i + 1, 16)], Gb[m(2 * i + 2, 16)])
    add(culet, P[i0], Gb[m(2 * i, 16)]); add(culet, Gb[m(2 * i, 16)], P[i]) // pavilion main
  }
  for (let j = 0; j < 16; j++) {                           // girdle band
    const j1 = m(j + 1, 16)
    add(G[j], Gb[j], Gb[j1]); add(G[j], Gb[j1], G[j1])
  }

  const pos: number[] = []
  const a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3(), c = new THREE.Vector3()
  for (const [p0, p1, p2] of tris) {
    a.subVectors(p1, p0); b.subVectors(p2, p0); n.crossVectors(a, b)
    c.copy(p0).add(p1).add(p2).divideScalar(3).sub(inside)
    const flip = n.dot(c) < 0                               // ensure outward-facing winding
    const v = flip ? [p0, p2, p1] : [p0, p1, p2]
    for (const q of v) pos.push(q.x, q.y, q.z)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(Array.from({ length: pos.length / 3 }, (_, i) => i)) // sequential index (keeps flat shading, avoids toNonIndexed warning)
  g.computeVertexNormals()
  g.computeBoundingSphere()
  return g
}
