import { useReducedMotion } from 'framer-motion'
import { memo, useEffect, useRef, useState } from 'react'
import claudeLogo from '../assets/claude_6073.svg'
import codexLogo from '../assets/codex_4264.svg'
import cursorLogo from '../assets/cursor_d58d.svg'
import grokLogo from '../assets/grokbot_4134.svg'
import dotImage from '../assets/dot.png'

/* ------------------------------------------------------------------ */
/*  AGENT · AI OFFICE                                                  */
/*  An isometric pixel-art night office inside a dark app window.      */
/*  One rAF loop moves the agents (direct DOM writes); the side panel  */
/*  re-renders ~4x per second from the same timeline.                  */
/* ------------------------------------------------------------------ */

type AgentId = 'cursor' | 'claude' | 'codex' | 'grok' | 'dot'
type Who = AgentId | 'boss'
type G = { i: number; j: number }

type AgentDef = { id: AgentId; name: string; role: string; color: string; dark: string; logo: string }

const agents: AgentDef[] = [
  { id: 'cursor', name: 'Cursor', role: 'Code editor agent', color: '#3a3f52', dark: '#262a38', logo: cursorLogo },
  { id: 'claude', name: 'Claude', role: 'Reasoning & refactor', color: '#D97757', dark: '#b45f40', logo: claudeLogo },
  { id: 'codex', name: 'Codex', role: 'Code generation', color: '#7A9DFF', dark: '#5b7be0', logo: codexLogo },
  { id: 'grok', name: 'Grok Bot', role: 'Team lead / DevOps', color: '#20232e', dark: '#111318', logo: grokLogo },
  { id: 'dot', name: 'Dot', role: 'Ship-it mascot', color: '#86DC3D', dark: '#5fae22', logo: dotImage },
]
const byId = Object.fromEntries(agents.map((a) => [a.id, a])) as Record<AgentId, AgentDef>

/* ----------------------------- iso helpers ----------------------------- */

const VW = 545
const VH = 404
const N = 14 // tiles along i (to the lower right)
const M = 12 // tiles along j (to the lower left)
const HW = 20 // half tile width
const HH = 10 // half tile height
const OX = 250
const OY = 120
const WH = 100 // wall height

const P = (i: number, j: number, z = 0): [number, number] => [OX + (i - j) * HW, OY + (i + j) * HH - z]
const pts = (a: [number, number][]) => a.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
const wallL = (j0: number, j1: number, z0: number, z1: number) => pts([P(0, j0, z0), P(0, j1, z0), P(0, j1, z1), P(0, j0, z1)])
const wallR = (i0: number, i1: number, z0: number, z1: number) => pts([P(i0, 0, z0), P(i1, 0, z0), P(i1, 0, z1), P(i0, 0, z1)])

type BoxProps = { i: number; j: number; w: number; d: number; h: number; z?: number; top: string; left: string; right: string; line?: boolean }
function Box({ i, j, w, d, h, z = 0, top, left, right, line = true }: BoxProps) {
  const s = line ? { stroke: '#0a0c16', strokeOpacity: 0.55, strokeWidth: 0.6 } : {}
  return (
    <g>
      <polygon points={pts([P(i, j + d, z + h), P(i + w, j + d, z + h), P(i + w, j + d, z), P(i, j + d, z)])} fill={left} {...s} />
      <polygon points={pts([P(i + w, j, z + h), P(i + w, j + d, z + h), P(i + w, j + d, z), P(i + w, j, z)])} fill={right} {...s} />
      <polygon points={pts([P(i, j, z + h), P(i + w, j, z + h), P(i + w, j + d, z + h), P(i, j + d, z + h)])} fill={top} {...s} />
    </g>
  )
}

/* ------------------------------ timeline ------------------------------ */

const LOOP = 64
const SEATS: Record<AgentId, G> = {
  cursor: { i: 4, j: 3.4 },
  claude: { i: 6, j: 3.4 },
  codex: { i: 5, j: 6.6 },
  grok: { i: 9, j: 6.4 },
  dot: { i: 11, j: 9.6 },
}
const SPOTS: Record<string, G> = {
  ...Object.fromEntries(Object.entries(SEATS).map(([k, v]) => [`S_${k}`, v])),
  W0: { i: 4.3, j: 1.5 },
  W1: { i: 5.5, j: 1.3 },
  W2: { i: 6.7, j: 1.5 },
  K0: { i: 11.3, j: 1.7 },
  K1: { i: 12.3, j: 1.5 },
  PR: { i: 1.5, j: 9.9 },
}
/* Path from each spot to the main aisle (j = 2.4); routes are joined along the aisle. */
const TO_AISLE: Record<string, G[]> = {
  S_cursor: [{ i: 4, j: 3.4 }, { i: 4, j: 2.4 }],
  S_claude: [{ i: 6, j: 3.4 }, { i: 6, j: 2.4 }],
  S_codex: [{ i: 5, j: 6.6 }, { i: 7.6, j: 6.6 }, { i: 7.6, j: 2.4 }],
  S_grok: [{ i: 9, j: 6.4 }, { i: 7.6, j: 6.4 }, { i: 7.6, j: 2.4 }],
  S_dot: [{ i: 11, j: 9.6 }, { i: 7.6, j: 9.6 }, { i: 7.6, j: 2.4 }],
  W0: [{ i: 4.3, j: 1.5 }, { i: 4.3, j: 2.4 }],
  W1: [{ i: 5.5, j: 1.3 }, { i: 5.5, j: 2.4 }],
  W2: [{ i: 6.7, j: 1.5 }, { i: 6.7, j: 2.4 }],
  K0: [{ i: 11.3, j: 1.7 }, { i: 11.3, j: 2.4 }],
  K1: [{ i: 12.3, j: 1.5 }, { i: 12.3, j: 2.4 }],
  PR: [{ i: 1.5, j: 9.9 }, { i: 1.5, j: 9.6 }, { i: 7.6, j: 9.6 }, { i: 7.6, j: 2.4 }],
}

type Stay = { a: number; b: number; spot: string }
const STAYS: Record<AgentId, Stay[]> = {
  cursor: [{ a: 0, b: 14, spot: 'S_cursor' }, { a: 18.5, b: 30, spot: 'W0' }, { a: 33.5, b: LOOP, spot: 'S_cursor' }],
  claude: [{ a: 0, b: 14.5, spot: 'S_claude' }, { a: 18, b: 30.5, spot: 'W1' }, { a: 34, b: LOOP, spot: 'S_claude' }],
  codex: [{ a: 0, b: 15, spot: 'S_codex' }, { a: 19.5, b: 27, spot: 'K1' }, { a: 31, b: LOOP, spot: 'S_codex' }],
  grok: [
    { a: 0, b: 13.5, spot: 'S_grok' },
    { a: 18, b: 30, spot: 'W2' },
    { a: 34.5, b: 56, spot: 'S_grok' },
    { a: 59.5, b: 60.5, spot: 'K0' },
    { a: 63.8, b: LOOP, spot: 'S_grok' },
  ],
  dot: [{ a: 0, b: 17, spot: 'S_dot' }, { a: 22, b: 28, spot: 'PR' }, { a: 33, b: LOOP, spot: 'S_dot' }],
}

type Kind = 'tool' | 'fail' | 'ok' | 'chat' | 'user' | 'ask' | 'approve'
type FeedEv = { t: number; who: Who; text: string; kind: Kind }
const FEED: FeedEv[] = [
  { t: 0.6, who: 'claude', text: '⚡ reading officeReducer.ts', kind: 'tool' },
  { t: 2.4, who: 'codex', text: "⚡ searching for 'Date.now()'", kind: 'tool' },
  { t: 4.2, who: 'cursor', text: '⚡ editing src/office/officeReducer.ts', kind: 'tool' },
  { t: 6.0, who: 'grok', text: '⚡ running: npx vitest run tests/officeReducer.test.ts', kind: 'tool' },
  { t: 8.6, who: 'grok', text: '❌ failed: Bash — Exit code 1', kind: 'fail' },
  { t: 10.2, who: 'dot', text: 'who broke the build? 🐸', kind: 'chat' },
  { t: 12.0, who: 'boss', text: 'Ship the invoice rounding fix to production', kind: 'user' },
  { t: 14.2, who: 'grok', text: 'stand-up at the whiteboard, 2 min', kind: 'chat' },
  { t: 21.4, who: 'claude', text: 'rounding bug is in toFixed() — on it', kind: 'chat' },
  { t: 22.5, who: 'dot', text: '🖨 printing release checklist', kind: 'tool' },
  { t: 24.0, who: 'codex', text: '☕ refill at the water cooler', kind: 'chat' },
  { t: 24.2, who: 'cursor', text: "I'll pair on the reducer test", kind: 'chat' },
  { t: 28.0, who: 'grok', text: '⚡ reading tests/officeReducer.test.ts', kind: 'tool' },
  { t: 34.5, who: 'claude', text: '⚡ editing src/billing/invoice.ts', kind: 'tool' },
  { t: 36.5, who: 'codex', text: '⚡ running: npx vitest run', kind: 'tool' },
  { t: 39.0, who: 'codex', text: '✅ passed: 42/42 tests', kind: 'ok' },
  { t: 40.0, who: 'claude', text: '✋ needs approval: git push origin fix/invoice-rounding', kind: 'ask' },
  { t: 45.5, who: 'boss', text: 'approved ✅', kind: 'approve' },
  { t: 46.5, who: 'claude', text: '⚡ running: bun run deploy:prod', kind: 'tool' },
  { t: 49.5, who: 'claude', text: '🚀 deployed fix/invoice-rounding', kind: 'ok' },
  { t: 51.0, who: 'dot', text: '✋ needs approval: post release note to #office-general', kind: 'ask' },
  { t: 55.0, who: 'boss', text: 'approved ✅', kind: 'approve' },
  { t: 56.0, who: 'dot', text: '🎉 shipped! release note posted', kind: 'ok' },
  { t: 57.0, who: 'grok', text: '☕ coffee break', kind: 'chat' },
  { t: 61.0, who: 'cursor', text: '⚡ reading next ticket', kind: 'tool' },
]

type Approval = { who: AgentId; a: number; b: number; cmd: string }
const APPROVALS: Approval[] = [
  { who: 'claude', a: 40, b: 45.5, cmd: 'git push origin fix/invoice-rounding' },
  { who: 'dot', a: 51, b: 55, cmd: 'post release note → #office-general' },
]

const SAY: Record<AgentId, [number, number, string][]> = {
  cursor: [[4.4, 2.4, 'editing…'], [24.2, 2.6, "I'll pair 👍"], [61, 2.4, 'next ticket']],
  claude: [[0.8, 2.4, 'reading…'], [21.4, 2.6, 'toFixed() bug'], [49.6, 2.6, 'deployed 🚀']],
  codex: [[2.6, 2.4, 'grep Date.now()'], [24, 2.4, '☕ refill'], [39, 2.6, '42/42 ✓']],
  grok: [[8.8, 2.4, 'exit code 1 😩'], [18.6, 2.6, 'stand-up!'], [27, 2.6, 'ship today'], [59.6, 1.6, '☕']],
  dot: [[10.2, 2.6, 'who broke it?'], [22.6, 2.5, 'printing…'], [56, 2.6, 'shipped! 🎉']],
}

const PHASES: [number, string][] = [
  [0, '02:00 — heads-down coding, the reducer test just failed'],
  [14, 'Stand-up at the whiteboard'],
  [31, 'Back at the desks, fixing the rounding bug'],
  [45.5, 'Approved — deploying the fix'],
  [55, 'Shipped. Coffee break.'],
]

/* ---------------------------- motion helpers ---------------------------- */

const gd = (a: G, b: G) => Math.hypot(a.i - b.i, a.j - b.j)
const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v))
const mod = (t: number) => ((t % LOOP) + LOOP) % LOOP

function route(from: string, to: string): G[] {
  const r = [...TO_AISLE[from], ...[...TO_AISLE[to]].reverse()]
  // drop duplicates and back-and-forth spikes
  let changed = true
  while (changed) {
    changed = false
    for (let k = 1; k < r.length; k++) {
      if (gd(r[k], r[k - 1]) < 1e-6) { r.splice(k, 1); changed = true; break }
      if (k < r.length - 1 && gd(r[k - 1], r[k + 1]) < 1e-6) { r.splice(k, 2); changed = true; break }
    }
  }
  return r
}

function along(r: G[], p: number) {
  const seg: number[] = []
  let tot = 0
  for (let k = 1; k < r.length; k++) { const d = gd(r[k - 1], r[k]); seg.push(d); tot += d }
  let left = p * tot
  for (let k = 0; k < seg.length; k++) {
    if (left <= seg[k] || k === seg.length - 1) {
      const u = seg[k] ? clamp(left / seg[k]) : 0
      return { g: { i: r[k].i + (r[k + 1].i - r[k].i) * u, j: r[k].j + (r[k + 1].j - r[k].j) * u }, at: p * tot }
    }
    left -= seg[k]
  }
  return { g: r[r.length - 1], at: tot }
}

type Pose = { g: G; walking: boolean; stride: number; spot: string }
function poseOf(id: AgentId, tIn: number): Pose {
  const t = mod(tIn)
  const st = STAYS[id]
  for (const s of st) if (t >= s.a && t <= s.b) return { g: SPOTS[s.spot], walking: false, stride: 0, spot: s.spot }
  let prev = st[st.length - 1]
  let next = st[0]
  for (let k = 0; k < st.length - 1; k++) if (t > st[k].b && t < st[k + 1].a) { prev = st[k]; next = st[k + 1] }
  const p = clamp((t - prev.b) / (next.a - prev.b))
  const e = 0.5 * p + 0.5 * p * p * (3 - 2 * p)
  const r = along(route(prev.spot, next.spot), e)
  return { g: r.g, walking: p > 0 && p < 1, stride: r.at, spot: prev.spot }
}

const approvalAt = (t: number) => APPROVALS.find((a) => t >= a.a && t < a.b)
const approvedAt = (t: number) => APPROVALS.find((a) => t >= a.b && t < a.b + 1.6)

/* ------------------------------- the room ------------------------------- */

function rand(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

function Windows() {
  const panes: [number, number][] = [[0.7, 3.5], [3.9, 6.7], [7.1, 9.9]]
  const z0 = 18
  const z1 = 88
  return (
    <g>
      {panes.map(([a, b], p) => {
        const ga = a + 0.12
        const gb = b - 0.12
        const blds: React.ReactElement[] = []
        let j = ga
        let k = 0
        while (j < gb - 0.05) {
          const w = Math.min(gb - j, 0.28 + rand(p * 31 + k) * 0.4)
          const top = z0 + 10 + rand(p * 17 + k * 3) * 38
          blds.push(<polygon key={`b${k}`} points={wallL(j, j + w, z0 + 3, top)} fill={k % 2 ? '#141a3e' : '#10153a'} />)
          for (let zz = z0 + 7; zz < top - 4; zz += 6) {
            for (let jj = j + 0.06; jj < j + w - 0.08; jj += 0.12) {
              const r = rand(p * 1000 + k * 100 + zz + jj * 10)
              if (r > 0.55) {
                const c = r > 0.93 ? '#f9a8d4' : r > 0.85 ? '#a5f3fc' : '#fde68a'
                blds.push(<polygon key={`w${k}-${zz}-${jj.toFixed(2)}`} points={wallL(jj, jj + 0.05, zz, zz + 2.6)} fill={c} opacity={0.85} />)
              }
            }
          }
          j += w + 0.02
          k++
        }
        const stars = Array.from({ length: 7 }).map((_, s) => {
          const sj = ga + rand(p * 50 + s) * (gb - ga)
          const sz = z0 + 52 + rand(p * 70 + s) * 14
          const [x, y] = P(0, sj, sz)
          return <rect key={s} x={x} y={y} width={1.4} height={1.4} fill="#fff" className={`iso-tw${(s % 3) + 1}`} />
        })
        const mid = (a + b) / 2
        return (
          <g key={p}>
            <polygon points={wallL(a, b, z0 - 4, z1 + 4)} fill="#3a4470" />
            <polygon points={wallL(ga, gb, z0, z1)} fill="url(#iso-sky)" />
            {stars}
            {p === 1 && (() => { const [mx, my] = P(0, 5.8, 76); return (<g><circle cx={mx} cy={my} r={11} fill="url(#iso-moon)" /><circle cx={mx} cy={my} r={5} fill="#fbf3cf" /></g>) })()}
            {blds}
            <polygon points={wallL(mid - 0.04, mid + 0.04, z0, z1)} fill="#3a4470" />
            <polygon points={wallL(ga, gb, z0 + 40, z0 + 42.5)} fill="#3a4470" />
            <polygon points={wallL(ga, gb, z0, z1)} fill="url(#iso-glass)" opacity={0.35} />
          </g>
        )
      })}
    </g>
  )
}

function BackWall() {
  const skew = (i: number, z: number) => { const [x, y] = P(i, 0, z); return `matrix(1,0.5,0,1,${x.toFixed(1)},${y.toFixed(1)})` }
  const notes: [number, number, string][] = [
    [3.95, 66, '#fde68a'], [4.45, 66, '#bbf7d0'], [4.95, 66, '#fbcfe8'], [5.75, 66, '#bae6fd'], [6.25, 66, '#fde68a'], [6.9, 66, '#bbf7d0'],
    [3.95, 54, '#fbcfe8'], [4.45, 54, '#fde68a'], [5.75, 54, '#bbf7d0'], [6.9, 54, '#fbcfe8'], [3.95, 42, '#bae6fd'], [6.25, 42, '#fde68a'],
  ]
  return (
    <g>
      {/* AGENT neon sign */}
      <polygon points={wallR(0.5, 3.1, 64, 88)} fill="url(#iso-pink)" opacity={0.5} />
      <polygon points={wallR(0.7, 2.9, 68, 84)} fill="#0b0d1f" stroke="#22d3ee" strokeWidth={1.1} className="iso-neon" />
      <g transform={skew(1.8, 74)}>
        <text x={0} y={0} textAnchor="middle" fontSize={9} fontWeight={800} letterSpacing={2} fill="#f472b6" filter="url(#iso-glow)" className="iso-neon">AGENT</text>
        <text x={0} y={0} textAnchor="middle" fontSize={9} fontWeight={800} letterSpacing={2} fill="#ffe4f6">AGENT</text>
        <text x={0} y={7.5} textAnchor="middle" fontSize={4.6} fontWeight={700} letterSpacing={1.6} fill="#a5f3fc">AI OFFICE</text>
      </g>
      {/* whiteboard */}
      <polygon points={wallR(3.6, 7.6, 30, 80)} fill="#56607f" />
      <polygon points={wallR(3.7, 7.5, 32.5, 77.5)} fill="#dfe4f1" />
      <polygon points={wallR(3.6, 7.6, 28, 30)} fill="#8a93ad" />
      <g transform={skew(5.6, 71.5)}>
        <text x={0} y={0} textAnchor="middle" fontSize={4.8} fontWeight={700} fill="#334155" fontFamily="ui-monospace,monospace">SPRINT 14 · TODO → DONE</text>
      </g>
      {notes.map(([i, z, c], k) => (
        <polygon key={k} points={wallR(i, i + 0.38, z - 9, z)} fill={c} className={k === 4 ? 'iso-note' : undefined} />
      ))}
      <polygon points={wallR(5.45, 5.5, 34, 70)} fill="#94a3b8" />
      <polygon points={wallR(6.65, 6.7, 34, 70)} fill="#94a3b8" />
      {/* door + exit sign + clock */}
      <polygon points={wallR(8.6, 10.2, 0, 68)} fill="#3a3044" />
      <polygon points={wallR(8.72, 10.08, 0, 64)} fill="#6b4f3a" />
      <polygon points={wallR(8.85, 9.95, 40, 58)} fill="#7d5f47" />
      <polygon points={wallR(8.85, 9.95, 10, 34)} fill="#7d5f47" />
      <polygon points={wallR(9.8, 9.9, 32, 35)} fill="#fbbf24" />
      <polygon points={wallR(9.0, 9.8, 71, 77)} fill="#052e16" />
      <g transform={skew(9.4, 75.6)}><text x={0} y={0} textAnchor="middle" fontSize={4.4} fontWeight={800} fill="#4ade80" filter="url(#iso-soft)">EXIT</text><text x={0} y={0} textAnchor="middle" fontSize={4.4} fontWeight={800} fill="#bbf7d0">EXIT</text></g>
      <polygon points={wallR(10.7, 12.1, 72, 84)} fill="#0b0d1f" stroke="#334155" strokeWidth={0.6} />
      <g transform={skew(11.4, 81)}><text x={0} y={0} textAnchor="middle" fontSize={7} fontWeight={700} fill="#f87171" fontFamily="ui-monospace,monospace" filter="url(#iso-soft)">02:14</text><text x={0} y={0} textAnchor="middle" fontSize={7} fontWeight={700} fill="#fecaca" fontFamily="ui-monospace,monospace">02:14</text></g>
      {/* framed poster */}
      <polygon points={wallR(11.0, 12.8, 28, 64)} fill="#c9a66b" />
      <polygon points={wallR(11.12, 12.68, 30.5, 61.5)} fill="#1e1b4b" />
      <polygon points={wallR(11.12, 12.68, 30.5, 42)} fill="#4c1d95" />
      <polygon points={pts([P(11.3, 0, 42), P(11.9, 0, 56), P(12.5, 0, 42)])} fill="#f472b6" />
      <polygon points={pts([P(11.7, 0, 42), P(12.1, 0, 50), P(12.6, 0, 42)])} fill="#a855f7" />
      <g transform={skew(11.9, 36.5)}><text x={0} y={0} textAnchor="middle" fontSize={4.4} fontWeight={800} fill="#fde68a" letterSpacing={0.8}>SHIP IT</text></g>
      {/* extinguisher sign */}
      <polygon points={wallR(8.05, 8.4, 30, 38)} fill="#dc2626" />
    </g>
  )
}

function Room() {
  const floor = pts([P(0, 0), P(N, 0), P(N, M), P(0, M)])
  return (
    <g>
      {/* walls */}
      <polygon points={pts([P(0, 0, 0), P(0, M, 0), P(0, M, WH), P(0, 0, WH)])} fill="#2a3256" />
      <polygon points={pts([P(0, 0, 0), P(N, 0, 0), P(N, 0, WH), P(0, 0, WH)])} fill="#222a4a" />
      <polygon points={wallL(0, M, 0, 6)} fill="#1a2040" />
      <polygon points={wallR(0, N, 0, 6)} fill="#171c38" />
      <polygon points={pts([P(0, 0, WH), P(0, M, WH), P(-0.3, M, WH), P(-0.3, -0.3, WH)])} fill="#4a5584" />
      <polygon points={pts([P(0, 0, WH), P(N, 0, WH), P(N, -0.3, WH), P(-0.3, -0.3, WH)])} fill="#4a5584" />
      <polygon points={pts([P(0, M, 0), P(0, M, WH), P(-0.3, M, WH), P(-0.3, M, 0)])} fill="#1a1f3a" />
      <polygon points={pts([P(N, 0, 0), P(N, 0, WH), P(N, -0.3, WH), P(N, -0.3, 0)])} fill="#151a33" />
      {/* RGB strip along the top of the walls */}
      <polyline points={pts([P(0, M, WH - 3), P(0, 0, WH - 3), P(N, 0, WH - 3)])} fill="none" stroke="url(#iso-rgb)" strokeWidth={1.6} filter="url(#iso-soft)" opacity={0.85} />
      <Windows />
      <BackWall />
      {/* wooden floor */}
      <polygon points={floor} fill="#b98a57" />
      {Array.from({ length: M * 2 }).map((_, k) => {
        const j = (k + 1) * 0.5
        return <line key={`p${k}`} x1={P(0, j)[0]} y1={P(0, j)[1]} x2={P(N, j)[0]} y2={P(N, j)[1]} stroke="#a3784a" strokeWidth={0.7} />
      })}
      {Array.from({ length: 60 }).map((_, k) => {
        const j = Math.floor(rand(k) * M * 2) * 0.5
        const i = rand(k + 99) * (N - 1)
        const [x1, y1] = P(i, j)
        const [x2, y2] = P(i, j + 0.5)
        return <line key={`s${k}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#a3784a" strokeWidth={0.7} />
      })}
      {/* light pools: ceiling lamps, window moonlight */}
      {[[5, 5], [10, 8], [5.5, 1.6], [11.6, 2]].map(([i, j], k) => {
        const [x, y] = P(i, j)
        return <ellipse key={k} cx={x} cy={y} rx={80} ry={40} fill="url(#iso-warm)" opacity={0.5} />
      })}
      <polygon points={pts([P(0, 0.7), P(0, 9.9), P(2.4, 9.9), P(2.4, 0.7)])} fill="url(#iso-moonfloor)" opacity={0.35} />
      {/* night tint over the whole floor */}
      <polygon points={floor} fill="#0b1030" opacity={0.32} />
    </g>
  )
}

/* ---------------------------- floor furniture ---------------------------- */

const MON_COLORS = ['#22d3ee', '#4ade80', '#c084fc', '#f472b6']

function Monitor({ i, j, c }: { i: number; j: number; c: number }) {
  const z = 15
  const col = MON_COLORS[c % 4]
  const [gx, gy] = P(i + 0.3, j + 0.12, z + 6)
  return (
    <g>
      <ellipse cx={gx} cy={gy} rx={22} ry={15} fill={col} opacity={0.13} />
      <Box i={i + 0.25} j={j} w={0.1} d={0.1} h={3} z={z} top="#1b1f2e" left="#141826" right="#0e111c" line={false} />
      <Box i={i} j={j} w={0.6} d={0.12} h={12} z={z + 3} top="#2a3046" left="#161a28" right="#0f121d" />
      <polygon points={pts([P(i + 0.05, j + 0.12, z + 4.5), P(i + 0.55, j + 0.12, z + 4.5), P(i + 0.55, j + 0.12, z + 13.5), P(i + 0.05, j + 0.12, z + 13.5)])} fill="#060914" />
      {[0, 1, 2, 3].map((k) => {
        const len = 0.12 + rand(i * 10 + j + k) * 0.3
        const zz = z + 12 - k * 2.1
        return <polygon key={k} points={pts([P(i + 0.09, j + 0.12, zz), P(i + 0.09 + len, j + 0.12, zz), P(i + 0.09 + len, j + 0.12, zz - 1), P(i + 0.09, j + 0.12, zz - 1)])} fill={k === 1 ? '#c084fc' : k === 3 ? '#22d3ee' : col} className="iso-screen" />
      })}
      <Box i={i + 0.05} j={j + 0.3} w={0.5} d={0.18} h={0.8} z={z} top="#cbd2e0" left="#9aa3b8" right="#8a93a8" line={false} />
    </g>
  )
}

function DeskRow({ i, j, w, monitors, mugs = [] }: { i: number; j: number; w: number; monitors: [number, number][]; mugs?: number[] }) {
  return (
    <g data-k={i + w / 2 + j + 0.5} data-kind="item">
      <Box i={i} j={j} w={0.1} d={1} h={12} top="#c9cfdc" left="#a9b0c2" right="#8e96ab" />
      <Box i={i + w - 0.1} j={j} w={0.1} d={1} h={12} top="#c9cfdc" left="#a9b0c2" right="#8e96ab" />
      <Box i={i + 0.1} j={j + 0.45} w={w - 0.2} d={0.06} h={9} z={3} top="#b8bfcf" left="#a2a9bb" right="#8e96ab" line={false} />
      <Box i={i} j={j} w={w} d={1} h={3} z={12} top="#eef1f6" left="#c6ccda" right="#aab2c4" />
      {monitors.map(([mi, mj], k) => <Monitor key={k} i={mi} j={mj} c={k + Math.round(i)} />)}
      {mugs.map((mi, k) => <Box key={`m${k}`} i={mi} j={j + 0.55} w={0.14} d={0.14} h={4} z={15} top="#7c2d12" left="#f1f5f9" right="#cbd5e1" line={false} />)}
    </g>
  )
}

function Chair({ g, back }: { g: G; back: 'n' | 's' }) {
  const bj = back === 'n' ? g.j - 0.3 : g.j + 0.22
  return (
    <g data-k={g.i + g.j - 0.08} data-kind="item">
      <Box i={g.i - 0.05} j={g.j - 0.05} w={0.1} d={0.1} h={7} top="#111" left="#1f2333" right="#151826" line={false} />
      <Box i={g.i - 0.25} j={g.j - 0.25} w={0.5} d={0.5} h={2.5} z={7} top="#3b4266" left="#2a3050" right="#21263f" />
      <Box i={g.i - 0.25} j={bj} w={0.5} d={0.08} h={11} z={9} top="#3b4266" left="#2f3658" right="#262c48" />
    </g>
  )
}

function Plant({ i, j, s = 1 }: { i: number; j: number; s?: number }) {
  const [x, y] = P(i + 0.25, j + 0.25, 10 * s)
  const leaves = [[-7, -4, '#2f9e5b'], [6, -6, '#268a4e'], [0, -12, '#34b36a'], [-4, -16, '#268a4e'], [5, -18, '#2f9e5b'], [0, -23, '#3cc977'], [-9, -11, '#1f7a43'], [9, -12, '#1f7a43']] as [number, number, string][]
  return (
    <g data-k={i + j + 0.5} data-kind="item">
      <Box i={i} j={j} w={0.5} d={0.5} h={10 * s} top="#5a3b2a" left="#a0603e" right="#80492e" />
      <g className="iso-sway" style={{ transformOrigin: `${x}px ${y}px` }}>
        {leaves.map(([dx, dy, c], k) => (
          <rect key={k} x={x + dx * s - 4 * s} y={y + dy * s - 3 * s} width={8 * s} height={6 * s} fill={c} transform={`rotate(45 ${x + dx * s} ${y + dy * s})`} shapeRendering="crispEdges" />
        ))}
      </g>
    </g>
  )
}

function WaterCooler() {
  const [x, y] = P(11.3, 0.6, 38)
  return (
    <g data-k={11.3 + 0.6} data-kind="item">
      <Box i={11} j={0.3} w={0.6} d={0.6} h={24} top="#e5eaf2" left="#cfd6e2" right="#b4bdcc" />
      <Box i={11.08} j={0.38} w={0.44} d={0.44} h={14} z={24} top="#bae6fd" left="#7dd3fc" right="#38bdf8" />
      <ellipse cx={x} cy={y + 8} rx={10} ry={7} fill="#7dd3fc" opacity={0.18} />
      <Box i={11.2} j={0.9} w={0.12} d={0.06} h={3} z={14} top="#ef4444" left="#dc2626" right="#b91c1c" line={false} />
      <Box i={11.38} j={0.9} w={0.12} d={0.06} h={3} z={14} top="#60a5fa" left="#3b82f6" right="#2563eb" line={false} />
      <circle cx={P(11.3, 0.9, 20)[0]} cy={P(11.3, 0.9, 20)[1]} r={1} fill="#4ade80" className="iso-led" />
    </g>
  )
}

function Printer() {
  return (
    <g data-k={0.55 + 10} data-kind="item">
      <Box i={0.1} j={9.0} w={0.9} d={2} h={18} top="#8d6a4c" left="#6f523a" right="#5d4430" />
      <polygon points={pts([P(1.0, 9.4, 12), P(1.0, 10.6, 12), P(1.0, 10.6, 6), P(1.0, 9.4, 6)])} fill="#5d4430" opacity={0} />
      <Box i={0.2} j={9.35} w={0.7} d={1.2} h={9} z={18} top="#e2e6ee" left="#c3c9d6" right="#a7afc0" />
      <Box i={0.32} j={9.5} w={0.45} d={0.9} h={1} z={27} top="#2b3042" left="#2b3042" right="#2b3042" line={false} />
      <Box i={0.85} j={9.55} w={0.25} d={0.8} h={0.6} z={20} top="#ffffff" left="#f1f5f9" right="#e2e8f0" line={false} />
      <circle cx={P(0.9, 10.5, 25)[0]} cy={P(0.9, 10.5, 25)[1]} r={1.1} fill="#4ade80" className="iso-led" />
    </g>
  )
}

function Extinguisher() {
  return (
    <g data-k={8.2 + 0.2} data-kind="item">
      <Box i={8.1} j={0.1} w={0.22} d={0.22} h={15} top="#ef4444" left="#dc2626" right="#b91c1c" />
      <Box i={8.15} j={0.15} w={0.12} d={0.12} h={3} z={15} top="#1f2937" left="#111827" right="#0b0f19" line={false} />
    </g>
  )
}

/* ------------------------------ characters ------------------------------ */

function Character({ a }: { a: AgentDef }) {
  const skin = a.id === 'dot' ? a.color : '#f1c7a1'
  return (
    <g data-kind="char" data-id={a.id}>
      <ellipse data-part="halo" cx={0} cy={0} rx={13} ry={6.5} fill="none" stroke="#fbbf24" strokeWidth={1.6} opacity={0} />
      <ellipse data-part="shadow" cx={0} cy={0} rx={7.5} ry={3.4} fill="rgba(0,0,0,.35)" />
      <g shapeRendering="crispEdges">
        <g data-part="legL"><rect x={-1.5} y={0} width={3.4} height={8} fill="#2d3350" /><rect x={-1.8} y={7} width={4} height={2} fill="#e5e7eb" /></g>
        <g data-part="legR"><rect x={-1.9} y={0} width={3.4} height={8} fill="#2d3350" /><rect x={-2.2} y={7} width={4} height={2} fill="#e5e7eb" /></g>
        <g data-part="body">
          <g data-part="armL"><rect x={-1.6} y={0} width={3.2} height={9} fill={a.dark} /><rect x={-1.6} y={8} width={3.2} height={2.4} fill={skin} /></g>
          <rect x={-6} y={-21} width={12} height={13} fill={a.color} stroke="#0a0c16" strokeWidth={0.6} />
          <rect x={-6} y={-11} width={12} height={2} fill="rgba(0,0,0,.25)" />
          <g data-part="armR"><rect x={-1.6} y={0} width={3.2} height={9} fill={a.dark} /><rect x={-1.6} y={8} width={3.2} height={2.4} fill={skin} /></g>
          <g data-part="head">
            {a.id === 'dot' ? (
              <image href={a.logo} x={-13} y={-45} width={26} height={26} />
            ) : (
              <>
                <rect x={-11} y={-43} width={22} height={22} fill="#fff" stroke={a.id === 'grok' || a.id === 'cursor' ? '#7dd3fc' : a.color} strokeWidth={1.6} />
                <image href={a.logo} x={-8.5} y={-40.5} width={17} height={17} preserveAspectRatio="xMidYMid meet" />
              </>
            )}
          </g>
        </g>
      </g>
    </g>
  )
}

/* --------------------------------- scene --------------------------------- */

const Scene = memo(function Scene({ svgRef }: { svgRef: React.RefObject<SVGSVGElement | null> }) {
  return (
    <svg
      ref={svgRef}
      className="iso-scene block w-full h-auto"
      viewBox={`0 0 ${VW} ${VH}`}
      role="img"
      aria-label="Isometric pixel-art night office where Cursor, Claude, Codex, Grok Bot and Dot walk between desks, the whiteboard, the water cooler and the printer"
      fontFamily="'Sarabun','Inter Variable',system-ui,sans-serif"
    >
      <defs>
        <linearGradient id="iso-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060820" />
          <stop offset="0.6" stopColor="#151a4a" />
          <stop offset="1" stopColor="#2e2a6a" />
        </linearGradient>
        <linearGradient id="iso-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.25" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="iso-moon"><stop offset="0" stopColor="#fef9c3" stopOpacity="0.6" /><stop offset="1" stopColor="#fef9c3" stopOpacity="0" /></radialGradient>
        <radialGradient id="iso-warm"><stop offset="0" stopColor="#fde68a" stopOpacity="0.55" /><stop offset="1" stopColor="#f59e0b" stopOpacity="0" /></radialGradient>
        <radialGradient id="iso-pink"><stop offset="0" stopColor="#f472b6" stopOpacity="0.6" /><stop offset="1" stopColor="#a855f7" stopOpacity="0" /></radialGradient>
        <linearGradient id="iso-moonfloor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#93c5fd" stopOpacity="0.6" /><stop offset="1" stopColor="#93c5fd" stopOpacity="0" /></linearGradient>
        <linearGradient id="iso-rgb" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22d3ee" /><stop offset="0.35" stopColor="#a855f7" /><stop offset="0.65" stopColor="#f472b6" /><stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <filter id="iso-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.1" /></filter>
        <filter id="iso-glow" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="1.4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <rect width={VW} height={VH} fill="#0b0d18" />
      <Room />
      <g data-part="sort">
        <DeskRow i={3} j={4} w={4} monitors={[[3.2, 4.3], [5.2, 4.3]]} mugs={[4.6]} />
        <DeskRow i={3} j={5} w={4} monitors={[[4.4, 5.3], [6.3, 5.3], [3.3, 5.3]]} />
        <DeskRow i={8} j={7} w={4} monitors={[[8.2, 7.3], [10.6, 7.3]]} mugs={[9.6]} />
        <DeskRow i={8} j={8} w={4} monitors={[[10.2, 8.4], [8.6, 8.4]]} mugs={[11.4]} />
        <Chair g={SEATS.cursor} back="n" />
        <Chair g={SEATS.claude} back="n" />
        <Chair g={SEATS.codex} back="s" />
        <Chair g={SEATS.grok} back="n" />
        <Chair g={SEATS.dot} back="s" />
        <Chair g={{ i: 3.6, j: 6.6 }} back="s" />
        <Chair g={{ i: 11, j: 6.4 }} back="n" />
        <WaterCooler />
        <Printer />
        <Extinguisher />
        <Plant i={0.2} j={0.2} s={1.3} />
        <Plant i={13.2} j={0.3} s={1.1} />
        <Plant i={13.1} j={11.1} s={1.2} />
        <Plant i={0.3} j={11.3} s={1} />
        {agents.map((a) => <Character key={a.id} a={a} />)}
      </g>
      {agents.map((a) => (
        <g key={`t${a.id}`} data-tag={a.id}>
          <rect x={-17} y={-4.5} width={34} height={9} fill="rgba(8,10,22,.82)" stroke="rgba(255,255,255,.18)" strokeWidth={0.5} shapeRendering="crispEdges" />
          <text y={2.3} textAnchor="middle" fontSize={6.2} fontWeight={700} fill="#e2e8f0" fontFamily="ui-monospace,SFMono-Regular,Menlo,monospace">{a.name}</text>
        </g>
      ))}
      {agents.map((a) => (
        <g key={`b${a.id}`} data-bubble={a.id} opacity={0}>
          <rect x={-30} y={-15} width={60} height={15} fill="#fff" stroke="#0a0c16" strokeWidth={1} shapeRendering="crispEdges" />
          <rect data-part="tail" x={-2} y={-0.5} width={4} height={3} fill="#fff" stroke="#0a0c16" strokeWidth={1} shapeRendering="crispEdges" />
          <rect data-part="tailcover" x={-1.5} y={-1.5} width={3} height={2} fill="#fff" shapeRendering="crispEdges" />
          <text y={-4.5} textAnchor="middle" fontSize={7.6} fontWeight={700} fill="#0f172a" fontFamily="ui-monospace,SFMono-Regular,Menlo,monospace" />
        </g>
      ))}
    </svg>
  )
})

/* ------------------------------ the rAF loop ------------------------------ */

function useOffice(svgRef: React.RefObject<SVGSVGElement | null>, reduce: boolean, onTick: (sim: number) => void) {
  const tickRef = useRef(onTick)
  tickRef.current = onTick
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const q = <T extends Element>(sel: string, from: ParentNode = svg) => from.querySelector(sel) as T | null
    const layer = q<SVGGElement>('[data-part="sort"]')!
    const items = Array.from(layer.querySelectorAll<SVGGElement>(':scope > [data-kind]'))
    const chars = new Map<AgentId, { el: SVGGElement; parts: Record<string, Element | null>; k: number }>()
    const tags = new Map<AgentId, SVGGElement>()
    const bubbles = new Map<AgentId, { g: SVGGElement; rect: SVGRectElement; text: SVGTextElement; tail: Element; cover: Element; shown: string }>()
    for (const a of agents) {
      const el = q<SVGGElement>(`[data-kind="char"][data-id="${a.id}"]`)!
      const parts: Record<string, Element | null> = {}
      for (const n of ['halo', 'shadow', 'legL', 'legR', 'body', 'armL', 'armR', 'head']) parts[n] = q(`[data-part="${n}"]`, el)
      chars.set(a.id, { el, parts, k: 0 })
      tags.set(a.id, q<SVGGElement>(`[data-tag="${a.id}"]`)!)
      const b = q<SVGGElement>(`[data-bubble="${a.id}"]`)!
      bubbles.set(a.id, { g: b, rect: q<SVGRectElement>('rect', b)!, text: q<SVGTextElement>('text', b)!, tail: q('[data-part="tail"]', b)!, cover: q('[data-part="tailcover"]', b)!, shown: '' })
    }
    const setT = (el: Element | null | undefined, x: number, y: number, r = 0) => el?.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(1)})`)
    let order = ''

    const frame = (sim: number) => {
      const t = mod(sim)
      const ask = approvalAt(t)
      for (const a of agents) {
        const c = chars.get(a.id)!
        const p = poseOf(a.id, sim)
        const [x, y] = P(p.g.i, p.g.j)
        const sit = clamp(1 - gd(p.g, SEATS[a.id]) / 0.35)
        const seated = sit > 0.98 && !p.walking
        const handUp = ask?.who === a.id
        const talking = SAY[a.id].find(([s, d]) => t >= s && t < s + d)
        const cyc = (p.stride / 0.42) * Math.PI
        const sw = p.walking ? Math.sin(cyc) : 0
        const bob = p.walking ? -Math.round(Math.abs(Math.cos(cyc)) * 2) : 0
        const drop = Math.round(5 * sit)
        c.k = p.g.i + p.g.j
        c.el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`)
        const lift = (v: number) => -Math.round(Math.max(0, v) * 2)
        setT(c.parts.legL, -2.6, -9 + lift(sw) + drop * 0.6, sw * 22 * (1 - sit))
        setT(c.parts.legR, 2.6, -9 + lift(-sw) + drop * 0.6, -sw * 22 * (1 - sit))
        setT(c.parts.body, 0, bob + drop)
        let aL = 0
        let aR = 0
        if (p.walking) { aL = -sw * 32; aR = sw * 32 }
        else if (handUp) { aR = 180 + Math.sin(sim * 9) * 12; aL = 8 }
        else if (seated) { aL = 28 + Math.sin(sim * 16) * 8; aR = -28 + Math.sin(sim * 13 + 1) * 8 }
        else if (talking) { aR = -70 + Math.sin(sim * 7) * 20 }
        setT(c.parts.armL, -7.6, -20, aL)
        setT(c.parts.armR, 7.6, -20, aR)
        c.parts.halo?.setAttribute('opacity', handUp ? (0.55 + Math.sin(sim * 6) * 0.35).toFixed(2) : '0')
        c.parts.shadow?.setAttribute('opacity', sit > 0.5 ? '0' : '1')
        const tag = tags.get(a.id)!
        tag.setAttribute('transform', `translate(${x.toFixed(1)} ${(y + 8).toFixed(1)})`)
        tag.setAttribute('opacity', seated && !handUp ? '0.85' : '1')

        const bb = bubbles.get(a.id)!
        const text = handUp ? 'approve? ✋' : talking?.[2]
        if (text) {
          if (bb.shown !== text) {
            bb.text.textContent = text
            let w = 50
            try { w = bb.text.getComputedTextLength() } catch { /* not laid out */ }
            bb.rect.setAttribute('x', String(-(w + 12) / 2))
            bb.rect.setAttribute('width', String(w + 12))
            bb.rect.setAttribute('fill', handUp ? '#fef3c7' : '#fff')
            bb.shown = text
          }
          const bw = Number(bb.rect.getAttribute('width'))
          const bx = clamp(x, bw / 2 + 3, VW - bw / 2 - 3)
          bb.g.setAttribute('transform', `translate(${bx.toFixed(1)} ${(y - 50 + drop).toFixed(1)})`)
          bb.tail.setAttribute('transform', `translate(${(x - bx).toFixed(1)} 0)`)
          bb.cover.setAttribute('transform', `translate(${(x - bx).toFixed(1)} 0)`)
          const s0 = talking ? talking[0] : ask!.a
          const s1 = talking ? talking[0] + talking[1] : ask!.b
          bb.g.setAttribute('opacity', (clamp((t - s0) / 0.2) * clamp((s1 - t) / 0.2)).toFixed(2))
        } else bb.g.setAttribute('opacity', '0')
      }
      const sorted = items
        .map((el) => ({ el, k: el.dataset.kind === 'char' ? chars.get(el.dataset.id as AgentId)!.k : Number(el.dataset.k) }))
        .sort((u, v) => u.k - v.k)
      const sig = sorted.map((s) => items.indexOf(s.el)).join(',')
      if (sig !== order) { order = sig; for (const s of sorted) layer.appendChild(s.el) }
      tickRef.current(sim)
    }

    if (reduce) { frame(STATIC_T); return }
    let raf = 0
    let last = performance.now()
    let sim = 0
    let visible = true
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      if (!visible) return
      sim += dt
      frame(sim)
    }
    frame(0)
    raf = requestAnimationFrame(tick)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0.01 })
    io.observe(svg)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [svgRef, reduce])
}

const STATIC_T = 42

/* --------------------------------- panel --------------------------------- */

function Avatar({ who, size = 20 }: { who: Who; size?: number }) {
  if (who === 'boss') {
    return (
      <span className="inline-flex shrink-0 items-center justify-center bg-[#7E6DAA] text-white font-bold" style={{ width: size, height: size, fontSize: size * 0.5, imageRendering: 'pixelated' }}>
        B
      </span>
    )
  }
  const a = byId[who]
  return (
    <span className="inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size, background: who === 'dot' ? 'transparent' : '#fff', boxShadow: `inset 0 0 0 1.5px ${who === 'grok' || who === 'cursor' ? '#7dd3fc' : a.color}` }}>
      <img src={a.logo} alt="" className="object-contain" style={{ width: who === 'dot' ? size : size * 0.72, height: who === 'dot' ? size : size * 0.72 }} />
    </span>
  )
}

function statusOf(id: AgentId, t: number): { label: string; tone: 'amber' | 'green' | 'red' | 'blue' | 'gray' } {
  if (approvalAt(t)?.who === id) return { label: 'awaiting approval', tone: 'amber' }
  const p = poseOf(id, t)
  if (id === 'grok' && t >= 8.6 && t < 14) return { label: 'tests failed', tone: 'red' }
  if (p.walking) return { label: 'walking', tone: 'blue' }
  if (p.spot.startsWith('W')) return { label: 'stand-up', tone: 'blue' }
  if (p.spot.startsWith('K')) return { label: 'coffee', tone: 'gray' }
  if (p.spot === 'PR') return { label: 'printing', tone: 'gray' }
  return { label: 'working', tone: 'green' }
}
const TONE: Record<string, string> = { amber: '#f59e0b', green: '#22c55e', red: '#ef4444', blue: '#38bdf8', gray: '#94a3b8' }

function feedAt(t: number, loop: number, n = 7) {
  const older = FEED.filter((e) => e.t > t).map((e) => ({ ...e, key: `${loop - 1}-${e.t}`, abs: (loop - 1) * LOOP + e.t }))
  const now = FEED.filter((e) => e.t <= t).map((e) => ({ ...e, key: `${loop}-${e.t}`, abs: loop * LOOP + e.t }))
  return [...older, ...now].slice(-n)
}
const stamp = (abs: number) => {
  // 4 s of animation = 1 office minute, the night starts at 02:00
  const m = (((120 + Math.floor(abs * 0.25)) % 1440) + 1440) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}

function Panel({ sim }: { sim: number }) {
  const t = mod(sim)
  const loop = Math.floor(sim / LOOP)
  const ask = approvalAt(t)
  const done = approvedAt(t)
  const tasks = 17 + FEED.filter((e) => e.t <= t && e.kind === 'ok').length
  const tests = t < 8.6 ? 41 : t < 39 ? 41 : 42
  const testsLabel = t < 6 ? '41/42' : t < 8.6 ? 'running…' : t < 39 ? '41/42' : '42/42'
  const active = agents.filter((a) => !['coffee', 'printing'].includes(statusOf(a.id, t).label)).length
  const sessRows = [
    {
      name: 'fix/invoice-rounding',
      who: 'claude' as AgentId,
      st: t < 34 ? ['queued', 'gray'] : t < 40 ? ['editing', 'blue'] : t < 45.5 ? ['awaiting approval', 'amber'] : t < 49.5 ? ['deploying', 'blue'] : ['deployed ✓', 'green'],
    },
    {
      name: 'officeReducer tests',
      who: (t < 30 ? 'grok' : 'codex') as AgentId,
      st: t < 6 ? ['idle', 'gray'] : t < 8.6 ? ['running', 'blue'] : t < 36.5 ? ['failed ✗', 'red'] : t < 39 ? ['running', 'blue'] : ['passing ✓', 'green'],
    },
  ]
  const feed = feedAt(t, loop)
  const stats = [
    { label: 'Tasks done', value: String(tasks), bar: tasks / 24, color: '#a78bfa' },
    { label: 'Tests passing', value: testsLabel, bar: tests / 42, color: '#22c55e' },
    { label: 'Active agents', value: `${active}/5`, bar: active / 5, color: '#38bdf8' },
  ]
  return (
    <aside className="flex flex-col gap-3 p-3 text-[12px] text-slate-200 bg-[#11131c] font-mono min-h-0">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-slate-500">
        <span>overview</span>
        <span className="rounded border border-slate-700 px-1.5 py-px normal-case tracking-normal">demo data</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="rounded-md bg-[#181b27] border border-white/5 p-2">
            <div className="text-[9.5px] text-slate-400 leading-tight">{s.label}</div>
            <div className="mt-1 text-[15px] font-bold text-slate-100">{s.value}</div>
            <div className="mt-1.5 h-1 rounded bg-white/10 overflow-hidden">
              <div className="h-full rounded transition-[width] duration-500" style={{ width: `${Math.round(clamp(s.bar) * 100)}%`, background: s.color }} />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-1.5">
        {sessRows.map((r) => (
          <div key={r.name} className="flex items-center gap-2 rounded-md bg-[#181b27] border px-2 py-1.5" style={{ borderColor: r.st[1] === 'amber' ? '#f59e0b' : 'rgba(255,255,255,.05)' }}>
            <Avatar who={r.who} size={16} />
            <span className="truncate text-slate-200">{r.name}</span>
            <span className="ml-auto shrink-0 text-[10.5px]" style={{ color: TONE[r.st[1]] }}>● {r.st[0]}</span>
          </div>
        ))}
      </div>
      {(ask || done) && (
        <div className="iso-card rounded-md border p-2.5" style={{ borderColor: ask ? '#f59e0b' : '#22c55e', background: ask ? 'rgba(245,158,11,.08)' : 'rgba(34,197,94,.08)' }}>
          <div className="flex items-center gap-2">
            <Avatar who={(ask ?? done)!.who} size={18} />
            <span className="font-bold" style={{ color: ask ? '#fbbf24' : '#4ade80' }}>
              {ask ? `✋ ${byId[ask.who].name} is asking for approval` : `✓ Approved by Boss`}
            </span>
          </div>
          <div className="mt-1.5 rounded bg-black/40 px-2 py-1 text-[11px] text-slate-300 break-all">$ {(ask ?? done)!.cmd}</div>
          {ask && (
            <div className="mt-2 flex gap-2" aria-hidden="true">
              <span className="rounded bg-amber-500 px-2.5 py-0.5 text-[11px] font-bold text-black">Approve</span>
              <span className="rounded border border-slate-600 px-2.5 py-0.5 text-[11px] text-slate-300">Deny</span>
            </div>
          )}
        </div>
      )}
      <div className="flex min-h-0 flex-1 flex-col rounded-md bg-[#0d0f17] border border-white/5">
        <div className="border-b border-white/5 px-2.5 py-1.5 text-[11.5px] font-bold text-slate-300"># office-general</div>
        <ul className="flex flex-col gap-1.5 p-2.5 overflow-hidden" aria-live="off">
          {feed.map((e) => (
            <li key={e.key} className="iso-line flex items-start gap-2">
              <Avatar who={e.who} size={18} />
              <div className="min-w-0">
                <div className="text-[10px] text-slate-500">
                  <span className="font-bold" style={{ color: e.who === 'boss' ? '#c4b5fd' : e.who === 'grok' || e.who === 'cursor' ? '#93c5fd' : byId[e.who].color }}>
                    {e.who === 'boss' ? 'boss' : byId[e.who].name}
                  </span>{' '}
                  {stamp(e.abs)}
                </div>
                <div
                  className={`leading-snug break-words ${e.kind === 'user' ? 'text-white font-semibold' : ''}`}
                  style={{ color: e.kind === 'fail' ? '#fca5a5' : e.kind === 'ok' || e.kind === 'approve' ? '#86efac' : e.kind === 'ask' ? '#fcd34d' : undefined }}
                >
                  {e.text}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

function Pills({ sim }: { sim: number }) {
  const t = mod(sim)
  return (
    <div className="flex min-w-0 gap-1.5 overflow-x-auto">
      {agents.map((a) => {
        const s = statusOf(a.id, t)
        const amber = s.tone === 'amber'
        return (
          <span
            key={a.id}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10.5px] transition-colors duration-300"
            style={{ borderColor: amber ? '#f59e0b' : 'rgba(255,255,255,.1)', background: amber ? 'rgba(245,158,11,.22)' : 'rgba(255,255,255,.04)', color: amber ? '#fde68a' : '#cbd5e1' }}
            title={`${a.name}: ${s.label}`}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: TONE[s.tone] }} />
            {a.name.toLowerCase().replace(' ', '-')}
          </span>
        )
      })}
    </div>
  )
}

const CSS = `
.iso-scene .iso-tw1{animation:iso-tw 3.1s ease-in-out infinite}
.iso-scene .iso-tw2{animation:iso-tw 4.2s ease-in-out -1.3s infinite}
.iso-scene .iso-tw3{animation:iso-tw 2.5s ease-in-out -.6s infinite}
@keyframes iso-tw{0%,100%{opacity:.95}50%{opacity:.15}}
.iso-scene .iso-neon{animation:iso-neon 6s ease-in-out infinite}
@keyframes iso-neon{0%,100%{opacity:1}47%{opacity:1}48%{opacity:.5}50%{opacity:1}52%{opacity:.7}53%{opacity:1}}
.iso-scene .iso-led{animation:iso-led 1.8s steps(2) infinite}
@keyframes iso-led{50%{opacity:.25}}
.iso-scene .iso-screen{animation:iso-scr 2.4s steps(3) infinite}
@keyframes iso-scr{0%,100%{opacity:1}33%{opacity:.55}66%{opacity:.85}}
.iso-scene .iso-sway{animation:iso-sway 5s ease-in-out infinite}
@keyframes iso-sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
.iso-scene .iso-note{animation:iso-note 8s steps(1) infinite}
@keyframes iso-note{0%,49%{transform:translate(0,0)}50%,100%{transform:translate(9px,4.5px)}}
.iso-line{animation:iso-in .35s ease-out}
@keyframes iso-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.iso-card{animation:iso-in .3s ease-out}
@media (prefers-reduced-motion: reduce){
  .iso-scene *,.iso-line,.iso-card{animation:none !important}
}
`

export default function Agents() {
  const reduce = !!useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const [sim, setSim] = useState(reduce ? STATIC_T : 0)
  const lastQ = useRef(-1)
  useOffice(svgRef, reduce, (s) => {
    const qv = Math.floor(s * 4) / 4
    if (qv !== lastQ.current) { lastQ.current = qv; setSim(qv) }
  })
  const t = mod(sim)
  const ask = approvalAt(t)
  let phase = PHASES[0][1]
  for (const [s, l] of PHASES) if (t >= s) phase = l
  const caption = ask ? `${byId[ask.who].name}'s hand is up, the session pill is amber, and a card asks for approval.` : phase

  return (
    <section id="ai-team" className="bg-neutral-50 dark:bg-neutral-900 py-16 px-4">
      <style>{CSS}</style>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">AI Office Team</h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            A late-night isometric office where our AI agents code, stand up, ask for approval and ship.
            <br />
            <span className="text-sm">ออฟฟิศกลางคืนของทีม AI — เขียนโค้ด ประชุม ขออนุมัติ แล้ว deploy</span>
          </p>
        </div>

        {/* app window */}
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0e1018] shadow-2xl shadow-black/40">
          <div className="flex items-center gap-3 border-b border-white/5 bg-[#151822] px-3 py-2">
            <div className="flex shrink-0 gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <span className="shrink-0 font-mono text-[11px] font-semibold tracking-wider text-slate-400">AGENT · AI OFFICE</span>
            <div className="ml-auto min-w-0"><Pills sim={sim} /></div>
          </div>
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-[65%] flex flex-col bg-[#0b0d18] border-b lg:border-b-0 lg:border-r border-white/5">
              <div className="flex flex-1 items-center overflow-x-auto"><div className="w-full"><Scene svgRef={svgRef} /></div></div>
              <div className="border-t border-white/5 bg-[#0b0d16] px-3 py-2 font-mono text-[12px] text-slate-300">
                <span className="mr-2 inline-block h-2 w-2 align-middle" style={{ background: ask ? '#f59e0b' : '#22c55e' }} />
                {caption}
                {reduce && <span className="ml-2 text-[10px] text-slate-500">(reduced motion: static frame)</span>}
              </div>
            </div>
            <div className="lg:w-[35%] flex">
              <div className="w-full"><Panel sim={sim} /></div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-12 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-6 text-center">Meet the Team / พบกับทีม</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {agents.map((a) => (
              <div key={a.id} className="flex flex-col items-center gap-3 p-4 bg-white dark:bg-neutral-800 rounded-xl shadow-lg border border-neutral-200 dark:border-neutral-700">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center shadow-md"
                  style={{ backgroundColor: a.id === 'dot' ? 'transparent' : '#fff', border: a.id === 'dot' ? 'none' : `3px solid ${a.id === 'grok' ? '#555' : a.color}` }}
                >
                  <img src={a.logo} alt={a.name} className={a.id === 'dot' ? 'w-20 h-20 object-contain' : 'w-12 h-12 object-contain'} />
                </div>
                <div className="text-center">
                  <span className="block font-bold text-sm text-neutral-900 dark:text-neutral-100">{a.name}</span>
                  <span className="block text-xs text-neutral-500 dark:text-neutral-400">{a.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-neutral-500">
          <p>Built with React, TypeScript and SVG • Stats and feed are illustrative demo data • Respects prefers-reduced-motion</p>
        </div>
      </div>
    </section>
  )
}
