import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import claudeLogo from '../assets/claude_6073.svg'
import codexLogo from '../assets/codex_4264.svg'
import cursorLogo from '../assets/cursor_d58d.svg'
import grokLogo from '../assets/grokbot_4134.svg'
import dotImage from '../assets/dot.png'

/* ------------------------------------------------------------------ */
/*  AI Office – a fully coded SVG office with 5 walking AI agents.      */
/*  Scene is 800 x 500 units; everything is animated from one rAF loop  */
/*  that writes transforms straight to the DOM (no React re-renders).   */
/* ------------------------------------------------------------------ */

const W = 800
const H = 520
const LOOP = 70 // seconds for one full office "day"

type Pt = { x: number; y: number }
type AgentId = 'cursor' | 'claude' | 'codex' | 'grok' | 'dot'

type AgentDef = {
  id: AgentId
  name: string
  role: string
  color: string // brand colour (ring + shirt)
  dark: string // darker shade (sleeves)
  logo: string
  desk: number // index into DESKS
}

const agents: AgentDef[] = [
  { id: 'cursor', name: 'Cursor', role: 'Code editor agent', color: '#2b2b2f', dark: '#17171a', logo: cursorLogo, desk: 0 },
  { id: 'claude', name: 'Claude', role: 'Reasoning & refactor', color: '#D97757', dark: '#b85f40', logo: claudeLogo, desk: 1 },
  { id: 'codex', name: 'Codex', role: 'Code generation', color: '#7A9DFF', dark: '#5d7fe0', logo: codexLogo, desk: 2 },
  { id: 'grok', name: 'Grok Bot', role: 'Team lead / DevOps', color: '#111111', dark: '#000000', logo: grokLogo, desk: 3 },
  { id: 'dot', name: 'Dot', role: 'Ship-it mascot', color: '#86DC3D', dark: '#62b81f', logo: dotImage, desk: 4 },
]

/* Desks: x = centre, y = front edge (base). Back row along the wall + one in front for Dot. */
const DESKS: Pt[] = [
  { x: 95, y: 262 },
  { x: 225, y: 262 },
  { x: 355, y: 262 },
  { x: 485, y: 262 },
  { x: 110, y: 430 },
]
const seatOf = (i: number): Pt => ({ x: DESKS[i].x + 16, y: DESKS[i].y - 4 })
const exitOf = (i: number): Pt => ({ x: DESKS[i].x + 64, y: DESKS[i].y + (i === 4 ? 12 : 30) })

/* Standing spots */
const SPOTS: Record<string, Pt> = {
  D0: seatOf(0), D1: seatOf(1), D2: seatOf(2), D3: seatOf(3), D4: seatOf(4),
  M0: { x: 352, y: 388 }, // meeting table: back-left
  M1: { x: 488, y: 388 }, // back-right
  M2: { x: 288, y: 438 }, // left
  M3: { x: 552, y: 438 }, // right
  M4: { x: 420, y: 488 }, // front
  C0: { x: 714, y: 282 }, // coffee
  C1: { x: 764, y: 286 },
  P1: { x: 304, y: 304 }, // visiting Codex's desk
}
/* Extra way-points when leaving / entering a spot so nobody walks through furniture */
const VIA: Record<string, Pt[]> = {
  M2: [{ x: 262, y: 448 }],
  M3: [{ x: 578, y: 448 }],
  M4: [{ x: 596, y: 490 }],
}
const deskIndex = (s: string) => (s[0] === 'D' ? Number(s[1]) : -1)

/* Stays: each agent sits / stands somewhere from t0 to t1. In between they walk. */
type Stay = { a: number; b: number; spot: string }
const STAYS: Record<AgentId, Stay[]> = {
  cursor: [
    { a: 0, b: 12.5, spot: 'D0' },
    { a: 18, b: 35, spot: 'M0' },
    { a: 40.5, b: LOOP, spot: 'D0' },
  ],
  claude: [
    { a: 0, b: 10.5, spot: 'D1' },
    { a: 18, b: 35, spot: 'M1' },
    { a: 40, b: 53, spot: 'D1' },
    { a: 57, b: 65.5, spot: 'P1' },
    { a: 69.5, b: LOOP, spot: 'D1' },
  ],
  codex: [
    { a: 0, b: 13.5, spot: 'D2' },
    { a: 19, b: 35.5, spot: 'M2' },
    { a: 42, b: LOOP, spot: 'D2' },
  ],
  grok: [
    { a: 0, b: 11, spot: 'D3' },
    { a: 17.5, b: 34.5, spot: 'M3' },
    { a: 41, b: 52, spot: 'C0' },
    { a: 58, b: LOOP, spot: 'D3' },
  ],
  dot: [
    { a: 0, b: 11.5, spot: 'D4' },
    { a: 17.5, b: 34.5, spot: 'M4' },
    { a: 41, b: 52, spot: 'C1' },
    { a: 59.5, b: LOOP, spot: 'D4' },
  ],
}

/* Speech bubbles: [start, duration, text] */
const SAY: Record<AgentId, [number, number, string][]> = {
  cursor: [
    [2.5, 3, 'กำลัง commit…'],
    [21.2, 2.5, 'PR พร้อมรีวิว'],
    [44, 3, 'แก้ syntax แล้ว ✓'],
    [66, 2.5, 'Code looks good!'],
  ],
  claude: [
    [5.5, 3, 'เขียน test เพิ่ม'],
    [23.8, 2.5, 'Refactored!'],
    [49, 2.8, 'ขอ review ก่อนนะ'],
    [57.8, 2.8, 'ช่วยดู API หน่อย?'],
    [63, 2.2, 'ขอบคุณ 🙏'],
  ],
  codex: [
    [8, 3, 'Generating…'],
    [26.4, 2.5, 'API ready ⚡'],
    [47, 3, 'optimize แล้ว'],
    [60.6, 2.5, 'ได้เลย! ส่งมา'],
  ],
  grok: [
    [9, 2.4, 'CI passed ✓'],
    [18.6, 2.5, 'Stand-up! ประชุมเช้า'],
    [31.6, 2.5, 'Ship it! 🚀'],
    [42.5, 3, '☕ กาแฟก่อน'],
    [48.5, 3, 'rollback ได้ทุกเมื่อ'],
  ],
  dot: [
    [4, 3, 'Ship it! 🎉'],
    [29, 2.5, 'High five! 🙌'],
    [45.5, 3, 'ขอ latte ด้วย!'],
    [62, 3, 'ทำได้ดีมาก 👍'],
  ],
}

const PHASES: [number, string][] = [
  [0, 'กำลังเขียนโค้ด · Coding at desks'],
  [12, 'เดินไปประชุม · Heading to stand-up'],
  [18, 'ประชุมเช้า · Stand-up meeting'],
  [35, 'กลับไปทำงาน · Back to work'],
  [41, 'พักกาแฟ · Coffee break'],
  [57, 'ช่วยกันรีวิว · Pair review'],
  [65.5, 'ปิดงาน · Wrapping up'],
]

/* ---------------------------- path helpers ----------------------------- */

const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y)

function routeBetween(from: string, to: string): Pt[] {
  const pts: Pt[] = [SPOTS[from]]
  const fi = deskIndex(from)
  if (fi >= 0) pts.push(exitOf(fi))
  else if (VIA[from]) pts.push(...VIA[from])
  const ti = deskIndex(to)
  const tail: Pt[] = []
  if (ti >= 0) tail.push(exitOf(ti))
  else if (VIA[to]) tail.push(...[...VIA[to]].reverse())
  pts.push(...tail, SPOTS[to])
  return pts
}

function pointOnRoute(route: Pt[], p: number): { pt: Pt; len: number; at: number } {
  const segs: number[] = []
  let total = 0
  for (let i = 1; i < route.length; i++) {
    const d = dist(route[i - 1], route[i])
    segs.push(d)
    total += d
  }
  let target = p * total
  for (let i = 0; i < segs.length; i++) {
    if (target <= segs[i] || i === segs.length - 1) {
      const u = segs[i] === 0 ? 0 : Math.min(1, target / segs[i])
      return {
        pt: { x: route[i].x + (route[i + 1].x - route[i].x) * u, y: route[i].y + (route[i + 1].y - route[i].y) * u },
        len: total,
        at: p * total,
      }
    }
    target -= segs[i]
  }
  return { pt: route[route.length - 1], len: total, at: total }
}

const ease = (p: number) => {
  const s = p * p * (3 - 2 * p)
  return 0.45 * p + 0.55 * s
}

type Pose = {
  x: number
  y: number
  walking: boolean
  stride: number // distance travelled while walking (for the leg cycle)
  heading: number // -1 left, 1 right
  spot: string
  carry: boolean
}

function poseOf(id: AgentId, tIn: number): Pose {
  const t = ((tIn % LOOP) + LOOP) % LOOP
  const stays = STAYS[id]
  for (let i = 0; i < stays.length; i++) {
    const s = stays[i]
    if (t >= s.a && t <= s.b) {
      const p = SPOTS[s.spot]
      return { x: p.x, y: p.y, walking: false, stride: 0, heading: 0, spot: s.spot, carry: s.spot[0] === 'C' }
    }
  }
  // between two stays
  let prev = stays[stays.length - 1]
  let next = stays[0]
  for (let i = 0; i < stays.length - 1; i++) {
    if (t > stays[i].b && t < stays[i + 1].a) {
      prev = stays[i]
      next = stays[i + 1]
    }
  }
  const route = routeBetween(prev.spot, next.spot)
  const p = Math.max(0, Math.min(1, (t - prev.b) / (next.a - prev.b)))
  const r = pointOnRoute(route, ease(p))
  const ahead = pointOnRoute(route, Math.min(1, ease(p) + 0.01)).pt
  return {
    x: r.pt.x,
    y: r.pt.y,
    walking: p > 0 && p < 1,
    stride: r.at,
    heading: Math.sign(ahead.x - r.pt.x),
    spot: prev.spot,
    carry: prev.spot[0] === 'C',
  }
}

/* ------------------------------ scene art ------------------------------ */

const fill = (v: string) => ({ fill: `var(--o-${v})` })
const stroke = (v: string) => ({ stroke: `var(--o-${v})` })

function CodeLines({ id }: { id: string }) {
  const G = '#4ade80', P = '#c084fc', C = '#22d3ee', K = '#f472b6'
  const rows = [
    [10, C], [22, G], [16, P], [28, G], [12, K],
    [20, P], [26, G], [14, C], [24, G], [18, P],
    [10, C], [22, G], [16, P], [28, G], [12, K],
    [20, P], [26, G], [14, C], [24, G], [18, P],
  ] as [number, string][]
  return (
    <g clipPath={`url(#screen-${id})`}>
      <rect x={-1} y={-1} width={40} height={32} fill="#050814" />
      <g className="o-scroll">
        {rows.map(([w, c], i) => (
          <rect key={i} x={(i % 3) * 2 + 3} y={3 + i * 5} width={w} height={2.4} rx={1.2} fill={c} opacity={0.9} />
        ))}
      </g>
    </g>
  )
}

function Chair({ i }: { i: number }) {
  const s = seatOf(i)
  return (
    <g data-y={s.y - 6} data-kind="item">
      <rect x={s.x - 21} y={s.y - 62} width={42} height={50} rx={14} style={fill('chair')} />
      <rect x={s.x - 17} y={s.y - 58} width={34} height={40} rx={11} style={fill('chair2')} />
      <rect x={s.x - 3} y={s.y - 14} width={6} height={16} style={fill('chair')} />
      <ellipse cx={s.x} cy={s.y + 2} rx={22} ry={5} style={fill('chair')} />
    </g>
  )
}

function Desk({ i }: { i: number }) {
  const d = DESKS[i]
  const id = `d${i}`
  const label = agents.find((a) => a.desk === i)?.name ?? ''
  return (
    <g data-y={d.y} data-kind="item" transform={`translate(${d.x} ${d.y})`}>
      <ellipse cx={0} cy={4} rx={60} ry={7} fill="rgba(0,0,0,.12)" />
      {/* top surface */}
      <path d="M-54,-30 L54,-30 L58,-21 L-58,-21 Z" style={fill('deskTop')} />
      {/* screen light falling on the desk */}
      <ellipse cx={-26} cy={-25} rx={26} ry={6} fill="url(#g-cyan)" opacity={0.55} />
      {/* RGB strip along the front edge */}
      <rect x={-56} y={-21.5} width={112} height={1.6} rx={0.8} fill="url(#rgb)" opacity={0.9} filter="url(#soft)" />
      {/* front panel */}
      <rect x={-56} y={-21} width={112} height={21} rx={3} style={fill('desk')} />
      <rect x={-50} y={-17} width={44} height={13} rx={2} style={fill('deskLine')} />
      <rect x={10} y={-17} width={40} height={13} rx={2} style={fill('deskLine')} />
      <circle cx={-28} cy={-10.5} r={1.8} style={fill('deskTop')} />
      <circle cx={30} cy={-10.5} r={1.8} style={fill('deskTop')} />
      {/* monitor (left of the agent) */}
      <g transform="translate(-47 -30)">
        <rect x={15} y={-10} width={8} height={10} style={fill('mon')} />
        <rect x={7} y={-3} width={24} height={4} rx={1.5} style={fill('mon')} />
        {/* monitor glow halo */}
        <ellipse cx={19} cy={-26} rx={46} ry={34} fill="url(#g-cyan)" opacity={0.55} />
        <rect x={-6} y={-44} width={50} height={36} rx={4} style={fill('mon')} />
        <rect x={-6} y={-44} width={50} height={36} rx={4} fill="none" stroke="#22d3ee" strokeOpacity={0.35} strokeWidth={1} />
        <defs>
          <clipPath id={`screen-${id}`}><rect x={0} y={0} width={38} height={28} rx={2} /></clipPath>
        </defs>
        <g transform="translate(0 -40)"><CodeLines id={id} /></g>
        <circle cx={19} cy={-6} r={1.2} fill="#4ade80" filter="url(#soft)" />
      </g>
      {/* desk lamp: warm pool on the right */}
      <ellipse cx={44} cy={-25} rx={26} ry={7} fill="url(#g-warm)" opacity={0.75} />
      <g transform="translate(52 -30)">
        <ellipse cx={0} cy={0} rx={6} ry={2} fill="#1f2438" />
        <path d="M0,-1 L3,-17 L-4,-22" stroke="#2b3048" strokeWidth={2} fill="none" strokeLinecap="round" />
        <circle cx={-5} cy={-22} r={14} fill="url(#g-warm)" opacity={0.55} />
        <path d="M-12,-19 L-2,-27 L2,-17 Z" fill="#f59e0b" stroke="#fbbf24" strokeWidth={0.6} />
        <ellipse cx={-5.5} cy={-18} rx={5.5} ry={2} fill="#fef3c7" className="o-led" />
        <path d="M-11,-17 L0,-17 L12,1 L-22,1 Z" fill="url(#g-warm)" opacity={0.8} />
      </g>
      {/* keyboard + mug + tiny plant */}
      <rect x={4} y={-31} width={30} height={4} rx={1.5} style={fill('kb')} />
      <rect x={38} y={-40} width={9} height={10} rx={2} style={fill('mug')} />
      <path d="M47,-37 q5,0 0,6" stroke="#fff" strokeWidth={1.6} fill="none" opacity={0.8} />
      {/* name plate */}
      <rect x={-22} y={-8} width={44} height={0} />
      <text x={0} y={16} textAnchor="middle" fontSize={8.5} style={{ ...fill('plate'), fontWeight: 600, letterSpacing: 0.6, textTransform: 'uppercase' }}>
        {label}
      </text>
    </g>
  )
}

function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g data-y={y} data-kind="item" transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={20} ry={5} fill="rgba(0,0,0,.12)" />
      <path d="M-14,-26 L14,-26 L10,0 L-10,0 Z" style={fill('pot')} />
      <g className="o-sway">
        <path d="M0,-26 C-26,-40 -30,-70 -12,-84 C-6,-62 -2,-46 0,-26Z" style={fill('leaf')} />
        <path d="M0,-26 C26,-42 32,-72 14,-88 C6,-64 2,-46 0,-26Z" style={fill('leaf2')} />
        <path d="M0,-26 C-6,-50 -2,-80 6,-100 C14,-78 8,-48 0,-26Z" style={fill('leaf')} />
        <path d="M0,-26 C-18,-34 -38,-40 -42,-56 C-24,-54 -8,-44 0,-26Z" style={fill('leaf2')} />
        <path d="M0,-26 C18,-34 36,-38 42,-54 C24,-54 8,-42 0,-26Z" style={fill('leaf')} />
      </g>
    </g>
  )
}

function MeetingTable() {
  const laptops = [-66, -22, 24, 66]
  return (
    <g data-y={428} data-kind="item" transform="translate(420 410)">
      <ellipse cx={0} cy={26} rx={118} ry={22} fill="rgba(0,0,0,.14)" />
      <path d="M-112,0 L-112,10 A112,30 0 0 0 112,10 L112,0 Z" style={fill('desk')} />
      <ellipse cx={0} cy={0} rx={112} ry={30} style={fill('deskTop')} />
      <ellipse cx={0} cy={0} rx={96} ry={23} fill="rgba(255,255,255,.12)" />
      {laptops.map((x, i) => (
        <g key={i} transform={`translate(${x} ${i % 2 ? 6 : -6})`}>
          <rect x={-9} y={-9} width={18} height={11} rx={1.5} style={fill('mon')} />
          <ellipse cx={0} cy={-4} rx={20} ry={13} fill="url(#g-purple)" opacity={0.35} />
          <rect x={-7.5} y={-7.5} width={15} height={8} rx={1} fill={['#22d3ee', '#4ade80', '#f472b6', '#c084fc'][i]} opacity={0.95} />
          <path d="M-11,3 L11,3 L8,6 L-8,6 Z" style={fill('kb')} />
        </g>
      ))}
      <rect x={-4} y={-6} width={8} height={9} rx={2} style={fill('mug')} />
    </g>
  )
}

function CoffeeCounter() {
  return (
    <g data-y={238} data-kind="item" transform="translate(716 238)">
      <ellipse cx={0} cy={3} rx={70} ry={6} fill="rgba(0,0,0,.12)" />
      <rect x={-64} y={-34} width={128} height={34} rx={3} style={fill('desk')} />
      <rect x={-68} y={-40} width={136} height={9} rx={3} style={fill('deskTop')} />
      <rect x={-58} y={-26} width={52} height={20} rx={2} style={fill('deskLine')} />
      <rect x={2} y={-26} width={52} height={20} rx={2} style={fill('deskLine')} />
      {/* coffee machine */}
      <g transform="translate(-46 -40)">
        <rect x={-16} y={-46} width={32} height={46} rx={5} style={fill('machine')} />
        <ellipse cx={0} cy={-24} rx={34} ry={40} fill="url(#g-cyan)" opacity={0.3} />
        <rect x={-11} y={-40} width={22} height={9} rx={2} fill="#22d3ee" opacity={0.95} filter="url(#soft)" />
        <circle cx={-6} cy={-24} r={2.4} fill="#f87171" className="o-led" filter="url(#soft)" />
        <circle cx={1} cy={-24} r={2.4} fill="#4ade80" filter="url(#soft)" />
        <rect x={-9} y={-16} width={18} height={4} rx={1} fill="#111" opacity={0.5} />
        <rect x={-7} y={-10} width={14} height={10} rx={2} style={fill('mug')} />
        <g className="o-steam">
          <path d="M-3,-14 q-4,-5 0,-9 q4,-4 0,-9" stroke="#fff" strokeWidth={1.6} fill="none" strokeLinecap="round" />
        </g>
      </g>
      {/* cups + jar */}
      <rect x={14} y={-52} width={9} height={12} rx={2} style={fill('mug')} />
      <rect x={28} y={-50} width={9} height={10} rx={2} fill="#f87171" />
      <rect x={42} y={-58} width={14} height={18} rx={4} fill="#fde68a" opacity={0.9} />
      <text x={0} y={16} textAnchor="middle" fontSize={8.5} fill="#fbbf24" style={{ fontWeight: 700, letterSpacing: 0.8 }} filter="url(#neon)" opacity={0.95}>
        COFFEE ☕
      </text>
    </g>
  )
}

function Wall() {
  return (
    <g>
      {/* wall + baseboard */}
      <rect x={0} y={0} width={W} height={215} style={fill('wall')} />
      <rect x={0} y={150} width={W} height={65} style={fill('wall2')} />
      <rect x={0} y={206} width={W} height={9} style={fill('base')} />
      {/* floor */}
      <rect x={0} y={215} width={W} height={H - 215} style={fill('floor')} />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={0} y={238 + i * 31} width={W} height={1.4} style={fill('floorLine')} />
      ))}
      {Array.from({ length: 16 }).map((_, i) =>
        Array.from({ length: 9 }).map((__, j) => (
          <rect key={`${i}-${j}`} x={((i * 97 + j * 53) % 800) } y={239 + j * 31} width={1.4} height={30} style={fill('floorLine')} opacity={0.6} />
        )),
      )}
      {/* windows: night city */}
      {[40, 232].map((x, k) => (
        <g key={x} transform={`translate(${x} 32)`}>
          <rect x={-5} y={-5} width={160} height={110} rx={6} style={fill('frame')} />
          <rect x={0} y={0} width={150} height={100} rx={3} fill="url(#nightsky)" />
          {/* stars */}
          {(k === 0
            ? [[12, 14, 1], [30, 8, 0.8], [48, 22, 0.7], [62, 10, 1.1], [20, 36, 0.7], [44, 42, 0.9]]
            : [[14, 10, 0.8], [34, 24, 0.7], [52, 40, 0.9], [10, 40, 0.8], [92, 12, 0.7], [126, 36, 0.8]]
          ).map(([sx, sy, sr], i) => (
            <circle key={i} cx={sx} cy={sy} r={sr} fill="#fff" className={`o-tw${(i % 3) + 1}`} />
          ))}
          {/* moon (right window) */}
          {k === 1 && (
            <g transform="translate(112 26)">
              <circle r={20} fill="url(#moonhalo)" />
              <circle r={11} fill="#f8f1d0" />
              <circle cx={-4} cy={-3} r={2.2} fill="#e6dcb0" opacity={0.7} />
              <circle cx={3} cy={4} r={1.6} fill="#e6dcb0" opacity={0.6} />
            </g>
          )}
          {/* skyline */}
          {k === 0 ? (
            <g>
              <rect x={4} y={62} width={20} height={38} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={26} y={48} width={16} height={52} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={44} y={70} width={22} height={30} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={68} y={40} width={14} height={60} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={74} y={30} width={2} height={10} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={84} y={58} width={24} height={42} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={110} y={66} width={16} height={34} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={128} y={52} width={20} height={48} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              {[[8, 68], [16, 76], [8, 84], [30, 54], [30, 66], [36, 78], [48, 76], [58, 84], [72, 46], [72, 58], [72, 70], [72, 82],
                [88, 64], [98, 72], [88, 82], [114, 72], [114, 84], [132, 58], [140, 66], [132, 78], [140, 90]].map(([wx, wy], i) => (
                <rect key={i} x={wx} y={wy} width={3} height={4} fill={i % 4 === 0 ? '#f9a8d4' : i % 3 === 0 ? '#a5f3fc' : '#fde68a'} opacity={0.9} />
              ))}
            </g>
          ) : (
            <g>
              <rect x={2} y={56} width={18} height={44} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={22} y={44} width={22} height={56} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={46} y={66} width={14} height={34} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={62} y={36} width={18} height={64} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={70} y={26} width={2} height={10} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <circle cx={71} cy={25} r={1.4} fill="#ef4444" className="o-fleet" />
              <rect x={82} y={58} width={20} height={42} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={104} y={70} width={18} height={30} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              <rect x={124} y={50} width={24} height={50} fill="#0a0d26" stroke="#2c3570" strokeWidth="0.8" />
              {[[6, 62], [14, 70], [6, 80], [26, 50], [36, 58], [26, 66], [36, 78], [26, 88], [50, 72], [50, 84], [66, 42], [74, 50],
                [66, 58], [74, 70], [66, 82], [86, 64], [94, 74], [86, 84], [108, 76], [116, 84], [128, 56], [138, 64], [128, 76], [140, 84]].map(([wx, wy], i) => (
                <rect key={i} x={wx} y={wy} width={3} height={4} fill={i % 5 === 0 ? '#f9a8d4' : i % 3 === 0 ? '#a5f3fc' : '#fde68a'} opacity={0.9} />
              ))}
            </g>
          )}
          <rect x={73} y={0} width={4} height={100} style={fill('frame')} />
          <rect x={0} y={48} width={150} height={4} style={fill('frame')} />
        </g>
      ))}
      {/* wall clock ~02:07 */}
      <g transform="translate(468 66)">
        <circle r={30} fill="url(#g-warm)" opacity={0.22} />
        <circle r={24} style={fill('frame')} />
        <circle r={20} fill="#e8e6f5" />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={-0.8} y={-18} width={1.6} height={i % 3 === 0 ? 5 : 3} fill="#475569" transform={`rotate(${i * 30})`} />
        ))}
        <g transform="rotate(0)"><rect x={-1} y={-15} width={2} height={15} rx={1} fill="#1e293b" /></g>
        <g transform="rotate(60)"><rect x={-1.4} y={-10} width={2.8} height={10} rx={1.4} fill="#1e293b" /></g>
        <circle r={2} fill="#ef4444" />
      </g>
      {/* kanban whiteboard, softly lit */}
      <g transform="translate(520 28)">
        <ellipse cx={70} cy={44} rx={110} ry={75} fill="url(#g-cyan)" opacity={0.18} />
        <rect x={-4} y={-4} width={148} height={96} rx={5} style={fill('frame')} />
        <rect width={140} height={88} rx={3} fill="#dfe3f2" />
        <rect x={40} y={-7} width={60} height={4} rx={2} fill="#e0f2fe" filter="url(#soft)" />
        {['TODO', 'DOING', 'DONE'].map((c, i) => (
          <g key={c} transform={`translate(${6 + i * 45} 6)`}>
            <text x={20} y={8} fontSize={7} fontWeight={700} textAnchor="middle" fill="#334155">{c}</text>
            <line x1={0} y1={12} x2={40} y2={12} stroke="#94a3b8" strokeWidth={1} />
            {Array.from({ length: i === 1 ? 2 : i === 0 ? 3 : 2 }).map((_, k) => (
              <g key={k} className={i === 1 && k === 1 ? 'o-note' : undefined}>
                <rect x={2} y={16 + k * 22} width={36} height={18} rx={2} fill={['#fde68a', '#bbf7d0', '#fbcfe8', '#bae6fd'][(i + k) % 4]} />
                <rect x={6} y={21 + k * 22} width={20} height={2.2} rx={1} fill="#64748b" opacity={0.6} />
                <rect x={6} y={26 + k * 22} width={26} height={2.2} rx={1} fill="#64748b" opacity={0.4} />
              </g>
            ))}
          </g>
        ))}
      </g>
      {/* AGENT neon sign */}
      <g transform="translate(652 34)">
        <rect x={-22} y={-20} width={176} height={74} rx={20} fill="url(#g-pink)" opacity={0.45} />
        <g className="o-neon">
          <rect width={132} height={34} rx={6} fill="#0a0c1e" stroke="#22d3ee" strokeWidth={1.4} />
          <rect x={3} y={3} width={126} height={28} rx={4} fill="none" stroke="#22d3ee" strokeWidth={0.6} opacity={0.5} />
        </g>
        <text x={66} y={16} textAnchor="middle" fontSize={13} fontWeight={800} letterSpacing={2.6} fill="#f472b6" filter="url(#neon)" className="o-neon">AGENT</text>
        <text x={66} y={16} textAnchor="middle" fontSize={13} fontWeight={800} letterSpacing={2.6} fill="#ffe4f6">AGENT</text>
        <text x={66} y={28} textAnchor="middle" fontSize={8} fontWeight={700} letterSpacing={2.6} fill="#a5f3fc" filter="url(#soft)">AI OFFICE</text>
        <text x={66} y={28} textAnchor="middle" fontSize={8} fontWeight={700} letterSpacing={2.6} fill="#e0fbff">AI OFFICE</text>
      </g>
      {/* neon strip along the baseboard */}
      <rect x={0} y={204.5} width={W} height={2.2} fill="url(#rgb)" filter="url(#soft)" opacity={0.85} />
      {/* meeting rug */}
      <ellipse cx={420} cy={428} rx={190} ry={62} style={fill('rug')} />
      <ellipse cx={420} cy={428} rx={176} ry={54} fill="none" strokeWidth={2} strokeDasharray="6 5" style={stroke('rugLine')} />
    </g>
  )
}

/* ------------------------------ characters ----------------------------- */

function Character({ a }: { a: AgentDef }) {
  const skin = a.id === 'dot' ? a.color : '#f1c7a1'
  return (
    <g data-part="root" data-kind="char" data-id={a.id}>
      <ellipse data-part="shadow" cx={0} cy={2} rx={17} ry={5} fill="rgba(0,0,0,.2)" />
      {/* legs */}
      <g data-part="legL">
        <rect x={-5} y={0} width={10} height={26} rx={4.5} fill="#4a5375" />
        <rect x={-7} y={22} width={14} height={8} rx={4} fill="#f8fafc" />
      </g>
      <g data-part="legR">
        <rect x={-5} y={0} width={10} height={26} rx={4.5} fill="#4a5375" />
        <rect x={-7} y={22} width={14} height={8} rx={4} fill="#f8fafc" />
      </g>
      <g data-part="body">
        {/* arms behind torso */}
        <g data-part="armL">
          <rect x={-4.5} y={-1} width={9} height={26} rx={4.5} fill={a.dark} />
          <circle cx={0} cy={25} r={5} fill={skin} />
        </g>
        <rect x={-15} y={-57} width={30} height={36} rx={11} fill={a.color} stroke={a.id === 'grok' || a.id === 'cursor' ? '#6b7cb8' : 'none'} strokeWidth={1.2} />
        <rect x={-15} y={-31} width={30} height={5} fill="rgba(0,0,0,.18)" />
        <path d="M-6,-57 L0,-49 L6,-57 Z" fill="#fff" opacity={0.85} />
        <g data-part="armR">
          <rect x={-4.5} y={-1} width={9} height={26} rx={4.5} fill={a.dark} />
          <circle cx={0} cy={25} r={5} fill={skin} />
          <g data-part="mug" opacity={0}>
            <rect x={2} y={17} width={11} height={13} rx={2.5} fill="#fff" stroke="#cbd5e1" />
            <path d="M13,20 q6,0 0,8" stroke="#cbd5e1" strokeWidth={2} fill="none" />
            <rect x={4} y={19} width={7} height={3} rx={1} fill="#92400e" />
          </g>
        </g>
        {/* head / logo badge */}
        <g data-part="head" transform="translate(0 -80)">
          {a.id === 'dot' ? (
            <image href={a.logo} x={-33} y={-35} width={66} height={66} />
          ) : (
            <>
              <circle r={30} fill="url(#g-cyan)" opacity={a.id === 'grok' || a.id === 'cursor' ? 0.55 : 0.3} />
              <circle r={27} fill="#fff" stroke={a.id === 'grok' || a.id === 'cursor' ? '#7dd3fc' : a.color} strokeWidth={4} />
              <circle r={22.5} fill="#fff" />
              <image
                href={a.logo}
                x={-18}
                y={-18}
                width={36}
                height={36}
                preserveAspectRatio="xMidYMid meet"
              />
            </>
          )}
        </g>
      </g>
    </g>
  )
}

/* ------------------------------- page ---------------------------------- */

const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v))

function useOfficeLoop(root: React.RefObject<SVGSVGElement | null>, caption: React.RefObject<HTMLSpanElement | null>, reduce: boolean) {
  useEffect(() => {
    const svg = root.current
    if (!svg) return
    const q = <T extends Element>(sel: string, from: ParentNode = svg) => from.querySelector(sel) as T | null

    const items = Array.from(svg.querySelectorAll<SVGGElement>('[data-kind="item"], [data-kind="char"]'))
    const layer = q<SVGGElement>('[data-part="sort"]')!
    const bubbles = new Map<AgentId, { g: SVGGElement; rect: SVGRectElement; text: SVGTextElement; tail: SVGPathElement; shown: string }>()
    const chars = new Map<AgentId, { root: SVGGElement; parts: Record<string, SVGGElement | SVGElement | null>; y: number }>()
    const tags = new Map<AgentId, SVGGElement>()

    for (const a of agents) {
      const r = q<SVGGElement>(`[data-kind="char"][data-id="${a.id}"]`)!
      const parts: Record<string, SVGGElement | SVGElement | null> = {}
      for (const n of ['shadow', 'legL', 'legR', 'body', 'armL', 'armR', 'head', 'mug']) parts[n] = q(`[data-part="${n}"]`, r)
      chars.set(a.id, { root: r, parts, y: 0 })
      const b = q<SVGGElement>(`[data-bubble="${a.id}"]`)!
      bubbles.set(a.id, {
        g: b,
        rect: q<SVGRectElement>('rect', b)!,
        text: q<SVGTextElement>('text', b)!,
        tail: q<SVGPathElement>('path', b)!,
        shown: '',
      })
      tags.set(a.id, q<SVGGElement>(`[data-tag="${a.id}"]`)!)
    }

    let order = ''
    let lastPhase = -1

    const setT = (el: Element | null | undefined, x: number, y: number, rot = 0) =>
      el?.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(2)})`)

    const frame = (time: number) => {
      const t = ((time % LOOP) + LOOP) % LOOP

      // caption
      let ph = 0
      PHASES.forEach(([s], i) => { if (t >= s) ph = i })
      if (ph !== lastPhase) {
        lastPhase = ph
        if (caption.current) caption.current.textContent = PHASES[ph][1]
      }

      for (const a of agents) {
        const c = chars.get(a.id)!
        const p = poseOf(a.id, time)
        const seat = seatOf(a.desk)
        const sit = clamp(1 - dist(p, seat) / 26)
        const seated = sit > 0.98 && !p.walking
        const talkingNow = SAY[a.id].find(([s, d]) => t >= s && t < s + d)

        const cyc = (p.stride / 17) * Math.PI // one step every ~17 units
        const sw = p.walking ? Math.sin(cyc) : 0
        const bob = p.walking ? -Math.abs(Math.cos(cyc)) * 3.4 : Math.sin(time * 2 + a.desk) * 0.8
        const lean = p.walking ? p.heading * 4 : 0
        const sitDrop = 15 * sit

        c.y = p.y
        c.root.setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`)

        // legs: swing while walking, tucked forward when sitting
        const legAmp = 30 * (1 - sit)
        setT(c.parts.legL, -6, -27 + sitDrop * 0.3, sw * legAmp)
        setT(c.parts.legR, 6, -27 + sitDrop * 0.3, -sw * legAmp)
        // lift feet on each step
        if (c.parts.legL && p.walking) c.parts.legL.setAttribute('transform', `translate(-6 ${(-27 - Math.max(0, sw) * 3).toFixed(2)}) rotate(${(sw * legAmp).toFixed(2)})`)
        if (c.parts.legR && p.walking) c.parts.legR.setAttribute('transform', `translate(6 ${(-27 - Math.max(0, -sw) * 3).toFixed(2)}) rotate(${(-sw * legAmp).toFixed(2)})`)

        // body
        setT(c.parts.body, 0, bob + sitDrop, lean)

        // arms
        let aL = 0
        let aR = 0
        if (p.walking) {
          aL = -sw * 34
          aR = sw * 34
        } else if (seated) {
          const k = Math.sin(time * 14)
          const k2 = Math.sin(time * 11 + 1)
          aL = 18 + k * 7
          aR = -18 + k2 * 7
        } else if (p.carry) {
          aR = -128 + Math.sin(time * 1.4) * 4
          aL = Math.sin(time * 1.2) * 4
        } else if (talkingNow) {
          aR = -70 + Math.sin(time * 6) * 22
          aL = 6
        } else {
          aL = Math.sin(time * 1.3 + a.desk) * 3
          aR = -Math.sin(time * 1.3 + a.desk) * 3
        }
        if (p.walking && p.carry) aR = -128
        setT(c.parts.armL, -18, -51, aL)
        setT(c.parts.armR, 18, -51, aR)
        c.parts.mug?.setAttribute('opacity', p.carry ? '1' : '0')

        // head tilt: looks at monitor when typing, nods while talking
        let tilt = 0
        if (seated) tilt = -6
        else if (talkingNow) tilt = Math.sin(time * 5) * 4
        else if (p.walking) tilt = lean * 0.6
        setT(c.parts.head, 0, -80 + (seated ? Math.sin(time * 14) * 0.5 : 0), tilt)
        c.parts.shadow?.setAttribute('opacity', sit > 0.5 ? '0' : '1')

        // name tag + bubble follow the character
        const tag = tags.get(a.id)!
        tag.setAttribute('transform', `translate(${p.x.toFixed(1)} ${(p.y + 15).toFixed(1)})`)
        tag.setAttribute('opacity', sit > 0.5 ? '0' : '1')

        const bb = bubbles.get(a.id)!
        if (talkingNow) {
          const text = talkingNow[2]
          if (bb.shown !== text) {
            bb.text.textContent = text
            let w = 70
            try { w = bb.text.getComputedTextLength() } catch { /* not laid out yet */ }
            const bw = w + 22
            bb.rect.setAttribute('x', String(-bw / 2))
            bb.rect.setAttribute('width', String(bw))
            bb.shown = text
          }
          const bw = Number(bb.rect.getAttribute('width'))
          const headTop = p.y - 80 - 38 + sitDrop
          const bx = clamp(p.x, bw / 2 + 4, W - bw / 2 - 4)
          bb.g.setAttribute('transform', `translate(${bx.toFixed(1)} ${(headTop - 8).toFixed(1)})`)
          bb.tail.setAttribute('transform', `translate(${(p.x - bx).toFixed(1)} 0)`)
          const k = clamp((t - talkingNow[0]) / 0.25) * clamp((talkingNow[0] + talkingNow[1] - t) / 0.25)
          bb.g.setAttribute('opacity', k.toFixed(2))
        } else {
          bb.g.setAttribute('opacity', '0')
        }
      }

      // depth sort: lower on screen = in front
      const sorted = items
        .map((el) => {
          const kind = el.getAttribute('data-kind')
          const y = kind === 'char' ? chars.get(el.getAttribute('data-id') as AgentId)!.y : Number(el.getAttribute('data-y'))
          return { el, y }
        })
        .sort((u, v) => u.y - v.y)
      const sig = sorted.map((s) => items.indexOf(s.el)).join(',')
      if (sig !== order) {
        order = sig
        for (const s of sorted) layer.appendChild(s.el)
      }
    }

    if (reduce) {
      frame(22.2) // a calm, static stand-up frame
      const d = bubbles.get('cursor')!
      d.g.setAttribute('opacity', '1')
      return
    }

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
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [root, caption, reduce])
}

const PALETTE_CSS = `
.office-scene,.dark .office-scene{
  --o-wall:#262d58;--o-wall2:#1f2650;--o-base:#2c3568;--o-floor:#1a2046;--o-floorLine:#272e5c;
  --o-frame:#3a4578;--o-desk:#4f3a2b;--o-deskTop:#6b4c36;--o-deskLine:#3d2c20;--o-mon:#0b0e1a;--o-kb:#232a40;
  --o-mug:#f1f5f9;--o-plate:#d7defa;--o-chair:#262d4d;--o-chair2:#333c66;--o-pot:#6e4634;--o-leaf:#2a7a55;--o-leaf2:#1f5d40;
  --o-machine:#262c44;--o-rug:rgba(129,110,220,.2);--o-rugLine:rgba(120,220,255,.4);
}
.office-scene .o-scroll{animation:o-scroll 6s linear infinite}
@keyframes o-scroll{from{transform:translateY(0)}to{transform:translateY(-50px)}}
.office-scene .o-sway{transform-box:fill-box;transform-origin:50% 100%;animation:o-sway 5s ease-in-out infinite}
@keyframes o-sway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
.office-scene .o-steam{animation:o-steam 2.4s ease-in-out infinite}
@keyframes o-steam{0%{opacity:0;transform:translateY(4px)}40%{opacity:.9}100%{opacity:0;transform:translateY(-6px)}}
.office-scene .o-cloud{animation:o-cloud 40s ease-in-out infinite alternate}
@keyframes o-cloud{from{transform:translateX(-14px)}to{transform:translateX(70px)}}
.office-scene .o-min{animation:o-rot 60s linear infinite}
.office-scene .o-hour{animation:o-rot 720s linear infinite}
@keyframes o-rot{to{transform:rotate(360deg)}}
.office-scene .o-min,.office-scene .o-hour{transform-box:view-box;transform-origin:0 0}
.office-scene .o-note{animation:o-note 7s ease-in-out infinite}
.office-scene .o-tw1{animation:o-tw 3.1s ease-in-out infinite}
.office-scene .o-tw2{animation:o-tw 4.3s ease-in-out -1.4s infinite}
.office-scene .o-tw3{animation:o-tw 2.6s ease-in-out -.7s infinite}
@keyframes o-tw{0%,100%{opacity:.95}50%{opacity:.2}}
.office-scene .o-neon{animation:o-neon 6s ease-in-out infinite}
@keyframes o-neon{0%,100%{opacity:1}46%{opacity:.95}48%{opacity:.55}50%{opacity:.95}52%{opacity:.7}54%{opacity:1}}
.office-scene .o-led{animation:o-led 2s ease-in-out infinite}
@keyframes o-led{0%,100%{opacity:1}50%{opacity:.45}}
.office-scene .o-fleet{animation:o-fleet 9s ease-in-out infinite}
@keyframes o-fleet{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes o-note{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}
@media (prefers-reduced-motion: reduce){
  .office-scene *{animation:none !important}
}
`

export default function Agents() {
  const reduce = !!useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const capRef = useRef<HTMLSpanElement>(null)
  useOfficeLoop(svgRef, capRef, reduce)

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-16 px-4">
      <style>{PALETTE_CSS}</style>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">AI Office Team</h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Watch our AI agents walk around, collaborate, code, and ship features together!
            <br />
            <span className="text-sm">ชมทีม AI เดินไปมา ทำงานร่วมกัน เขียนโค้ด และ deploy feature!</span>
          </p>
        </div>

        {/* Office scene */}
        <div className="max-w-5xl mx-auto rounded-2xl shadow-2xl border-4 border-indigo-300/60 dark:border-indigo-500/30 overflow-hidden bg-[#10142a]">
          <div className="overflow-x-auto">
            <svg
              ref={svgRef}
              className="office-scene block w-full min-w-[640px] h-auto"
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label="Animated office: Cursor, Grok Bot, Claude, Codex and Dot walking between desks, a meeting table and the coffee corner"
              fontFamily="'Sarabun','Inter Variable',system-ui,sans-serif"
            >
              <defs>
                <linearGradient id="nightsky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#070a22" />
                  <stop offset="0.55" stopColor="#161b4a" />
                  <stop offset="1" stopColor="#2d2a66" />
                </linearGradient>
                <radialGradient id="moonhalo">
                  <stop offset="0" stopColor="#fef9c3" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#fef9c3" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="g-cyan">
                  <stop offset="0" stopColor="#22d3ee" stopOpacity="0.55" />
                  <stop offset="0.6" stopColor="#38bdf8" stopOpacity="0.18" />
                  <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="g-warm">
                  <stop offset="0" stopColor="#fcd34d" stopOpacity="0.7" />
                  <stop offset="0.55" stopColor="#f59e0b" stopOpacity="0.25" />
                  <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="g-pink">
                  <stop offset="0" stopColor="#f472b6" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="g-purple">
                  <stop offset="0" stopColor="#a855f7" stopOpacity="0.6" />
                  <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="rgb" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#22d3ee" />
                  <stop offset="0.35" stopColor="#a855f7" />
                  <stop offset="0.65" stopColor="#f472b6" />
                  <stop offset="1" stopColor="#22d3ee" />
                </linearGradient>
                <linearGradient id="vig" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#03040f" stopOpacity="0.18" />
                  <stop offset="0.4" stopColor="#03040f" stopOpacity="0" />
                  <stop offset="0.75" stopColor="#03040f" stopOpacity="0.05" />
                  <stop offset="1" stopColor="#03040f" stopOpacity="0.22" />
                </linearGradient>
                <radialGradient id="vig-r">
                  <stop offset="0.6" stopColor="#03040f" stopOpacity="0" />
                  <stop offset="1" stopColor="#03040f" stopOpacity="0.3" />
                </radialGradient>
                <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="neon" x="-40%" y="-60%" width="180%" height="220%">
                  <feGaussianBlur stdDeviation="1.8" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              <Wall />
              {/* depth-sorted furniture + characters */}
              <g data-part="sort">
                {DESKS.map((_, i) => (
                  <Chair key={`c${i}`} i={i} />
                ))}
                {DESKS.map((_, i) => (
                  <Desk key={`d${i}`} i={i} />
                ))}
                <MeetingTable />
                <CoffeeCounter />
                <Plant x={14} y={336} s={0.85} />
                <Plant x={772} y={496} s={1.15} />
                <Plant x={606} y={250} s={0.8} />
                {agents.map((a) => (
                  <Character key={a.id} a={a} />
                ))}
              </g>
              {/* name tags */}
              {agents.map((a) => (
                <g key={`t${a.id}`} data-tag={a.id}>
                  <rect x={-27} y={-8} width={54} height={14} rx={7} fill="rgba(15,23,42,.72)" />
                  <text y={2.5} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#fff">{a.name}</text>
                </g>
              ))}
              {/* night vignette */}
              <g style={{ pointerEvents: 'none' }}>
                <rect x={0} y={0} width={W} height={H} fill="url(#vig)" />
                <rect x={0} y={0} width={W} height={H} fill="url(#vig-r)" />
              </g>
              {/* speech bubbles (always on top) */}
              {agents.map((a) => (
                <g key={`b${a.id}`} data-bubble={a.id} opacity={0}>
                  <rect x={-45} y={-26} width={90} height={26} rx={12} fill="#fff" stroke="#cbd5e1" strokeWidth={1.2} />
                  <path d="M-5,-0.5 L0,8 L5,-0.5 Z" fill="#fff" stroke="#cbd5e1" strokeWidth={1.2} />
                  <path d="M-4,-1.5 L4,-1.5" stroke="#fff" strokeWidth={3} />
                  <text y={-8.5} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="#1e293b" />
                </g>
              ))}
            </svg>
          </div>
          <div className="px-4 py-2 text-center text-sm font-medium text-indigo-100 bg-[#0b0e22] border-t border-indigo-500/30">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-2 align-middle" />
            <span ref={capRef}>กำลังเขียนโค้ด · Coding at desks</span>
            {reduce && <span className="ml-2 text-xs text-neutral-500">(reduced motion: static)</span>}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-12 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-6 text-center">Meet the Team / พบกับทีม</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {agents.map((a) => (
              <div
                key={a.id}
                className="flex flex-col items-center gap-3 p-4 bg-white dark:bg-neutral-800 rounded-xl shadow-lg border border-neutral-200 dark:border-neutral-700"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center shadow-md"
                  style={{
                    backgroundColor: a.id === 'dot' ? 'transparent' : '#fff',
                    border: a.id === 'dot' ? 'none' : `3px solid ${a.id === 'grok' ? '#555' : a.color}`,
                  }}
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

        {/* Info */}
        <div className="mt-10 max-w-3xl mx-auto bg-white/50 dark:bg-neutral-800/50 backdrop-blur rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
          <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-3">🎬 Watch them:</h3>
          <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
            <li>• <strong>Walk</strong> between desks, the meeting table and the coffee corner</li>
            <li>• <strong>Type code</strong> at their desks while the monitors scroll</li>
            <li>• <strong>Chat</strong> in a stand-up with speech bubbles (Thai / English)</li>
            <li>• <strong>Pair-review</strong> at a colleague's desk</li>
            <li>• <strong>Grab coffee</strong> and take a break</li>
          </ul>
        </div>

        <div className="mt-8 text-center text-sm text-neutral-500">
          <p>Built with React, TypeScript and SVG • Respects prefers-reduced-motion</p>
        </div>
      </div>
    </div>
  )
}
