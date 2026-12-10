import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import dotImage from '../assets/dot.png'

// Waypoints for character movement (percentages of container width/height)
type Waypoint = { x: number; y: number; action?: string }

const waypoints: Record<string, Waypoint[]> = {
  cursor: [
    { x: 15, y: 70 }, // desk 1
    { x: 50, y: 40 }, // whiteboard
    { x: 35, y: 70 }, // desk 2
    { x: 15, y: 70 }  // back to desk 1
  ],
  grok: [
    { x: 35, y: 70 }, // desk 2
    { x: 80, y: 60 }, // coffee corner
    { x: 55, y: 70 }, // desk 3
    { x: 35, y: 70 }  // back to desk 2
  ],
  claude: [
    { x: 55, y: 70 }, // desk 3
    { x: 50, y: 40 }, // whiteboard
    { x: 55, y: 70 }  // back to desk 3
  ],
  codex: [
    { x: 75, y: 70 }, // near right
    { x: 50, y: 40 }, // whiteboard
    { x: 35, y: 70 }, // desk 2
    { x: 75, y: 70 }  // back
  ],
  dot: [
    { x: 25, y: 70 }, // between desks
    { x: 80, y: 60 }, // coffee corner
    { x: 50, y: 40 }, // whiteboard
    { x: 25, y: 70 }  // back
  ]
}

// Agent data with brand colors
const agents = [
  { 
    id: 'cursor', 
    name: 'Cursor', 
    color: '#000000',
    lightColor: '#555555',
    messages: ['PR พร้อมรีวิว', 'Code looks good!', 'แก้ไข syntax แล้ว']
  },
  { 
    id: 'grok', 
    name: 'Grok', 
    color: '#000000',
    lightColor: '#374151',
    messages: ['deploy แล้ว!', 'CI passed ✓', 'ทำ rollback ได้']
  },
  { 
    id: 'claude', 
    name: 'Claude', 
    color: '#D97757',
    lightColor: '#D97757',
    messages: ['fix bug ให้หน่อย', 'Refactored!', 'เขียน test เพิ่ม']
  },
  { 
    id: 'codex', 
    name: 'Codex', 
    color: '#7A9DFF',
    lightColor: '#6B8FEE',
    messages: ['Generate แล้ว', 'API ready', 'optimize performance']
  },
  { 
    id: 'dot', 
    name: 'Dot', 
    color: '#86DC3D',
    lightColor: '#86DC3D',
    messages: ['High five! 🎉', 'Ship it!', 'ทำได้ดีมาก']
  }
]

// Logo components - BIGGER and clearer
function CursorLogo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 466.73 533.32" xmlns="http://www.w3.org/2000/svg">
      <path d="M233.37,266.66l231.16,133.46c-1.42,2.46-3.48,4.56-6.03,6.03l-216.06,124.74c-5.61,3.24-12.53,3.24-18.14,0L8.24,406.15c-2.55-1.47-4.61-3.57-6.03-6.03l231.16-133.46h0Z" fill="#72716d"/>
      <path d="M233.37,0v266.66L2.21,400.12c-1.42-2.46-2.21-5.3-2.21-8.24v-250.44c0-5.89,3.14-11.32,8.24-14.27L224.29,2.43c2.81-1.62,5.94-2.43,9.07-2.43h.01Z" fill="#55544f"/>
      <path d="M464.52,133.2c-1.42-2.46-3.48-4.56-6.03-6.03L242.43,2.43c-2.8-1.62-5.93-2.43-9.06-2.43v266.66l231.16,133.46c1.42-2.46,2.21-5.3,2.21-8.24v-250.44c0-2.95-.78-5.77-2.21-8.24h-.01Z" fill="#43413c"/>
      <path d="M448.35,142.54c1.31,2.26,1.49,5.16,0,7.74l-209.83,363.42c-1.41,2.46-5.16,1.45-5.16-1.38v-239.48c0-1.91-.51-3.75-1.44-5.36l216.42-124.95h.01Z" fill="#d6d5d2"/>
      <path d="M448.35,142.54l-216.42,124.95c-.92-1.6-2.26-2.96-3.92-3.92L20.62,143.83c-2.46-1.41-1.45-5.16,1.38-5.16h419.65c2.98,0,5.4,1.61,6.7,3.87Z" fill="#fff"/>
    </svg>
  )
}

function GrokLogo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815" fill="#000000"/>
    </svg>
  )
}

function ClaudeLogo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="m19.6 66.5 19.7-11 .3-1-.3-.5h-1l-3.3-.2-11.2-.3L14 53l-9.5-.5-2.4-.5L0 49l.2-1.5 2-1.3 2.9.2 6.3.5 9.5.6 6.9.4L38 49.1h1.6l.2-.7-.5-.4-.4-.4L29 41l-10.6-7-5.6-4.1-3-2-1.5-2-.6-4.2 2.7-3 3.7.3.9.2 3.7 2.9 8 6.1L37 36l1.5 1.2.6-.4.1-.3-.7-1.1L33 25l-6-10.4-2.7-4.3-.7-2.6c-.3-1-.4-2-.4-3l3-4.2L28 0l4.2.6L33.8 2l2.6 6 4.1 9.3L47 29.9l2 3.8 1 3.4.3 1h.7v-.5l.5-7.2 1-8.7 1-11.2.3-3.2 1.6-3.8 3-2L61 2.6l2 2.9-.3 1.8-1.1 7.7L59 27.1l-1.5 8.2h.9l1-1.1 4.1-5.4 6.9-8.6 3-3.5L77 13l2.3-1.8h4.3l3.1 4.7-1.4 4.9-4.4 5.6-3.7 4.7-5.3 7.1-3.2 5.7.3.4h.7l12-2.6 6.4-1.1 7.6-1.3 3.5 1.6.4 1.6-1.4 3.4-8.2 2-9.6 2-14.3 3.3-.2.1.2.3 6.4.6 2.8.2h6.8l12.6 1 3.3 2 1.9 2.7-.3 2-5.1 2.6-6.8-1.6-16-3.8-5.4-1.3h-.8v.4l4.6 4.5 8.3 7.5L89 80.1l.5 2.4-1.3 2-1.4-.2-9.2-7-3.6-3-8-6.8h-.5v.7l1.8 2.7 9.8 14.7.5 4.5-.7 1.4-2.6 1-2.7-.6-5.8-8-6-9-4.7-8.2-.5.4-2.9 30.2-1.3 1.5-3 1.2-2.5-2-1.4-3 1.4-6.2 1.6-8 1.3-6.4 1.2-7.9.7-2.6v-.2H49L43 72l-9 12.3-7.2 7.6-1.7.7-3-1.5.3-2.8L24 86l10-12.8 6-7.9 4-4.6-.1-.5h-.3L17.2 77.4l-4.7.6-2-2 .2-3 1-1 8-5.5Z" fill="#D97757"/>
    </svg>
  )
}

function CodexLogo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="codex-grad" x1="12" y1="3" x2="12" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#B1A7FF"/>
          <stop offset="0.5" stopColor="#7A9DFF"/>
          <stop offset="1" stopColor="#3941FF"/>
        </linearGradient>
      </defs>
      <path d="M9.064 3.344a4.578 4.578 0 012.285-.312c1 .115 1.891.54 2.673 1.275.01.01.024.017.037.021a.09.09 0 00.043 0 4.55 4.55 0 013.046.275l.047.022.116.057a4.581 4.581 0 012.188 2.399c.209.51.313 1.041.315 1.595a4.24 4.24 0 01-.134 1.223.123.123 0 00.03.115c.594.607.988 1.33 1.183 2.17.289 1.425-.007 2.71-.887 3.854l-.136.166a4.548 4.548 0 01-2.201 1.388.123.123 0 00-.081.076c-.191.551-.383 1.023-.74 1.494-.9 1.187-2.222 1.846-3.711 1.838-1.187-.006-2.239-.44-3.157-1.302a.107.107 0 00-.105-.024c-.388.125-.78.143-1.204.138a4.441 4.441 0 01-1.945-.466 4.544 4.544 0 01-1.61-1.335c-.152-.202-.303-.392-.414-.617a5.81 5.81 0 01-.37-.961 4.582 4.582 0 01-.014-2.298.124.124 0 00.006-.056.085.085 0 00-.027-.048 4.467 4.467 0 01-1.034-1.651 3.896 3.896 0 01-.251-1.192 5.189 5.189 0 01.141-1.6c.337-1.112.982-1.985 1.933-2.618.212-.141.413-.251.601-.33.215-.089.43-.164.646-.227a.098.098 0 00.065-.066 4.51 4.51 0 01.829-1.615 4.535 4.535 0 011.837-1.388zm3.482 10.565a.637.637 0 000 1.272h3.636a.637.637 0 100-1.272h-3.636zM8.462 9.23a.637.637 0 00-1.106.631l1.272 2.224-1.266 2.136a.636.636 0 101.095.649l1.454-2.455a.636.636 0 00.005-.64L8.462 9.23z" fill="url(#codex-grad)"/>
    </svg>
  )
}

function DotLogo({ size = 48 }: { size?: number }) {
  return (
    <img src={dotImage} alt="Dot" style={{ width: size, height: size }} className="object-contain" />
  )
}

const logos: Record<string, React.FC<{ size?: number }>> = {
  cursor: CursorLogo,
  grok: GrokLogo,
  claude: ClaudeLogo,
  codex: CodexLogo,
  dot: DotLogo
}

// Walking Character Component
function WalkingCharacter({ agent, index }: { agent: typeof agents[0], index: number }) {
  const reduce = useReducedMotion()
  const [waypointIndex, setWaypointIndex] = useState(0)
  const [showMessage, setShowMessage] = useState(false)
  const [messageIndex, setMessageIndex] = useState(0)
  const [action, setAction] = useState<'walking' | 'typing' | 'talking' | 'idle'>('walking')
  
  const Logo = logos[agent.id]
  const points = waypoints[agent.id] || []
  const currentPoint = points[waypointIndex] || { x: 20 + index * 15, y: 70 }

  useEffect(() => {
    if (reduce) return

    // Movement cycle
    const moveInterval = setInterval(() => {
      setWaypointIndex((prev) => {
        const next = (prev + 1) % points.length
        // Set action based on location
        if (points[next].y < 50) {
          setAction('talking')
        } else if (points[next].x > 75) {
          setAction('idle')
        } else {
          setAction('typing')
        }
        return next
      })
    }, 4000 + index * 500)

    // Message cycle
    const msgInterval = setInterval(() => {
      if (action === 'talking' || Math.random() > 0.6) {
        setShowMessage(true)
        setMessageIndex((prev) => (prev + 1) % agent.messages.length)
        setTimeout(() => setShowMessage(false), 3000)
      }
    }, 8000 + index * 1200)

    return () => {
      clearInterval(moveInterval)
      clearInterval(msgInterval)
    }
  }, [reduce, agent.messages.length, index, points.length, action])

  if (reduce) {
    return (
      <div
        className="absolute"
        style={{ left: `${currentPoint.x}%`, top: `${currentPoint.y}%` }}
      >
        <CharacterBody agent={agent} action="idle" showMessage={false} message="" />
      </div>
    )
  }

  return (
    <motion.div
      className="absolute"
      animate={{
        left: `${currentPoint.x}%`,
        top: `${currentPoint.y}%`,
      }}
      transition={{
        duration: 3,
        ease: 'easeInOut'
      }}
    >
      <CharacterBody 
        agent={agent} 
        action={action}
        showMessage={showMessage}
        message={agent.messages[messageIndex]}
      />
    </motion.div>
  )
}

function CharacterBody({ 
  agent, 
  action,
  showMessage,
  message
}: { 
  agent: typeof agents[0]
  action: 'walking' | 'typing' | 'talking' | 'idle'
  showMessage: boolean
  message: string
}) {
  const Logo = logos[agent.id]
  const reduce = useReducedMotion()

  return (
    <div className="relative -translate-x-1/2 -translate-y-full">
      {/* Speech bubble */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 whitespace-nowrap z-10"
          >
            <div className="bg-white dark:bg-neutral-800 rounded-xl px-4 py-2 shadow-xl border-2 border-neutral-200 dark:border-neutral-700 text-sm font-semibold text-neutral-800 dark:text-neutral-200">
              {message}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-6 border-r-6 border-t-8 border-transparent border-t-white dark:border-t-neutral-800"></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Character */}
      <div className="flex flex-col items-center">
        {/* Head with LARGE logo */}
        <motion.div
          className="relative w-16 h-16 rounded-full flex items-center justify-center mb-1 shadow-lg border-4 border-white dark:border-neutral-700"
          style={{ 
            backgroundColor: agent.id === 'dot' ? 'transparent' : 'white'
          }}
          animate={reduce ? {} : {
            y: action === 'walking' ? [-2, 2, -2] : 0,
          }}
          transition={reduce ? {} : {
            duration: 0.5,
            repeat: action === 'walking' ? Infinity : 0,
            ease: 'easeInOut'
          }}
        >
          <Logo size={agent.id === 'dot' ? 64 : 48} />
        </motion.div>

        {/* Body */}
        <div 
          className="w-12 h-14 rounded-t-full relative"
          style={{ 
            backgroundColor: agent.color,
            opacity: 0.9
          }}
        >
          {/* Arms */}
          {action === 'typing' && (
            <motion.div
              className="absolute top-4 -left-3 w-6 h-2 rounded-full bg-current"
              style={{ color: agent.color, opacity: 0.7 }}
              animate={{ rotate: [-20, -10, -20] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
          )}
          {action === 'typing' && (
            <motion.div
              className="absolute top-4 -right-3 w-6 h-2 rounded-full bg-current"
              style={{ color: agent.color, opacity: 0.7 }}
              animate={{ rotate: [20, 10, 20] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
            />
          )}
        </div>

        {/* Legs - walking animation */}
        <div className="flex gap-1">
          <motion.div
            className="w-3 h-6 rounded-b-full"
            style={{ backgroundColor: agent.lightColor }}
            animate={reduce || action !== 'walking' ? {} : {
              rotate: [-15, 15, -15],
              y: [0, -2, 0]
            }}
            transition={reduce || action !== 'walking' ? {} : {
              duration: 0.6,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
          <motion.div
            className="w-3 h-6 rounded-b-full"
            style={{ backgroundColor: agent.lightColor }}
            animate={reduce || action !== 'walking' ? {} : {
              rotate: [15, -15, 15],
              y: [0, -2, 0]
            }}
            transition={reduce || action !== 'walking' ? {} : {
              duration: 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.3
            }}
          />
        </div>

        {/* Name tag */}
        <div className="mt-1 text-xs font-bold px-2 py-0.5 bg-white dark:bg-neutral-800 rounded-full shadow text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700">
          {agent.name}
        </div>
      </div>
    </div>
  )
}

// Rich Office Scene
function OfficeScene() {
  const reduce = useReducedMotion()
  
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Floor with tiles */}
      <div className="absolute bottom-0 left-0 right-0 h-2/5">
        <div className="w-full h-full bg-gradient-to-t from-neutral-300 dark:from-neutral-800 to-transparent opacity-80"></div>
        {/* Floor tiles */}
        <div className="absolute bottom-0 left-0 right-0 h-1 grid grid-cols-20 gap-px">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="bg-neutral-400/20 dark:bg-neutral-700/20"></div>
          ))}
        </div>
      </div>

      {/* Window */}
      <div className="absolute top-8 left-8 w-32 h-24 bg-sky-200 dark:bg-sky-900/30 rounded-lg border-4 border-neutral-700 dark:border-neutral-600 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-b from-sky-300 to-sky-100 dark:from-sky-800 dark:to-sky-900 opacity-60"></div>
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1 p-1">
          <div className="border-2 border-neutral-700/30 dark:border-neutral-500/30"></div>
          <div className="border-2 border-neutral-700/30 dark:border-neutral-500/30"></div>
          <div className="border-2 border-neutral-700/30 dark:border-neutral-500/30"></div>
          <div className="border-2 border-neutral-700/30 dark:border-neutral-500/30"></div>
        </div>
      </div>

      {/* Desks with monitors and chairs */}
      {[0, 1, 2].map((i) => (
        <div key={`desk-${i}`} className="absolute" style={{ left: `${15 + i * 20}%`, top: '75%' }}>
          {/* Chair */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-10 h-10">
            <div className="w-8 h-6 bg-neutral-600 dark:bg-neutral-500 rounded-t-lg mx-auto"></div>
            <div className="w-2 h-4 bg-neutral-700 dark:bg-neutral-600 mx-auto"></div>
          </div>
          
          {/* Desk */}
          <motion.div
            className="w-28 h-16 bg-amber-800/60 dark:bg-amber-900/50 rounded-lg border-2 border-amber-900/70 dark:border-amber-800/60 shadow-xl"
            animate={reduce ? {} : { y: [0, -1, 0] }}
            transition={reduce ? {} : { duration: 2, repeat: Infinity, delay: i * 0.3 }}
          >
            {/* Monitor */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-11 bg-neutral-800 dark:bg-neutral-700 rounded border-2 border-neutral-900 dark:border-neutral-800">
              {/* Screen with scrolling code */}
              <div className="w-full h-full bg-neutral-900 dark:bg-black rounded p-1 overflow-hidden">
                <motion.div
                  className="text-green-400 text-[6px] font-mono leading-tight"
                  animate={reduce ? {} : { y: [0, -20, 0] }}
                  transition={reduce ? {} : { duration: 3, repeat: Infinity, ease: 'linear' }}
                >
                  <div>{'function deploy() {'}</div>
                  <div>{'  const build = await'}</div>
                  <div>{'  compile(src);'}</div>
                  <div>{'  return build.push();'}</div>
                  <div>{'}'}</div>
                  <div>{''}</div>
                  <div>{'if (tests.pass) {'}</div>
                  <div>{'  deploy();'}</div>
                  <div>{'}'}</div>
                </motion.div>
              </div>
              {/* Monitor stand */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-neutral-700 dark:bg-neutral-600 rounded"></div>
            </div>
          </motion.div>
        </div>
      ))}

      {/* Whiteboard with Kanban */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 top-12 w-48 h-28 bg-white dark:bg-neutral-100 rounded-lg border-4 border-neutral-700 dark:border-neutral-600 shadow-2xl p-2"
        animate={reduce ? {} : { rotateY: [0, 3, 0, -3, 0] }}
        transition={reduce ? {} : { duration: 10, repeat: Infinity }}
      >
        <div className="text-center font-bold text-[10px] text-neutral-800 mb-1">Team Kanban</div>
        <div className="grid grid-cols-3 gap-1 h-[calc(100%-16px)]">
          {/* Backlog */}
          <div className="bg-red-100 dark:bg-red-200 rounded p-1">
            <div className="text-[6px] font-bold text-red-800 mb-1">Backlog</div>
            <div className="space-y-1">
              <div className="bg-yellow-200 rounded px-1 text-[5px] text-neutral-800">Bug fix</div>
              <div className="bg-yellow-200 rounded px-1 text-[5px] text-neutral-800">Tests</div>
            </div>
          </div>
          {/* Doing */}
          <div className="bg-yellow-100 dark:bg-yellow-200 rounded p-1">
            <div className="text-[6px] font-bold text-yellow-800 mb-1">Doing</div>
            <div className="space-y-1">
              <div className="bg-blue-200 rounded px-1 text-[5px] text-neutral-800">PR #42</div>
            </div>
          </div>
          {/* Done */}
          <div className="bg-green-100 dark:bg-green-200 rounded p-1">
            <div className="text-[6px] font-bold text-green-800 mb-1">Done</div>
            <div className="space-y-1">
              <div className="bg-green-300 rounded px-1 text-[5px] text-neutral-800">Deploy</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Coffee machine corner */}
      <div className="absolute right-16 top-1/2 flex flex-col items-center gap-2">
        {/* Coffee machine */}
        <div className="w-12 h-16 bg-neutral-700 dark:bg-neutral-600 rounded-lg border-2 border-neutral-800 dark:border-neutral-500 shadow-lg relative">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-sky-400 dark:bg-sky-500 rounded"></div>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-2 h-4 bg-amber-800 dark:bg-amber-700 rounded-b"></div>
          <motion.div
            className="absolute bottom-7 left-1/2 -translate-x-1/2 w-1 h-2 bg-amber-700"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
        {/* Coffee cup */}
        <div className="w-6 h-4 bg-white dark:bg-neutral-200 rounded-b border-2 border-neutral-300 relative">
          <div className="absolute right-0 top-0 w-2 h-3 border-2 border-neutral-300 rounded-r"></div>
        </div>
      </div>

      {/* Plants */}
      <div className="absolute left-8 bottom-24 w-14 h-20 opacity-70">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 bg-green-600/40 dark:bg-green-700/40 rounded-full blur-sm"></div>
        <div className="absolute top-2 left-4 w-4 h-12 bg-green-700 dark:bg-green-800 rounded-t-full"></div>
        <div className="absolute top-2 left-6 w-4 h-10 bg-green-700 dark:bg-green-800 rounded-t-full"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-6 bg-amber-900 dark:bg-amber-950 rounded-t-sm"></div>
      </div>

      <div className="absolute right-24 bottom-24 w-14 h-20 opacity-70">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 bg-green-600/40 dark:bg-green-700/40 rounded-full blur-sm"></div>
        <div className="absolute top-2 left-4 w-4 h-12 bg-green-700 dark:bg-green-800 rounded-t-full"></div>
        <div className="absolute top-2 left-6 w-4 h-10 bg-green-700 dark:bg-green-800 rounded-t-full"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-6 bg-amber-900 dark:bg-amber-950 rounded-t-sm"></div>
      </div>
    </div>
  )
}

export default function Agents() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
            AI Office Team
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Watch our AI agents walk around, collaborate, code, and ship features together! 
            <br />
            <span className="text-sm">ชมทีม AI เดินไปมา ทำงานร่วมกัน เขียนโค้ด และ deploy feature!</span>
          </p>
        </div>

        {/* Office Scene Container */}
        <div className="relative w-full aspect-[16/9] max-w-5xl mx-auto bg-gradient-to-b from-sky-100 via-sky-50 to-neutral-100 dark:from-neutral-800 dark:via-neutral-850 dark:to-neutral-900 rounded-2xl shadow-2xl border-4 border-neutral-300 dark:border-neutral-700 overflow-hidden">
          <OfficeScene />
          
          {/* Walking AI Agents */}
          {agents.map((agent, index) => (
            <WalkingCharacter key={agent.id} agent={agent} index={index} />
          ))}
        </div>

        {/* Legend */}
        <div className="mt-12 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-6 text-center">
            Meet the Team / พบกับทีม
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {agents.map((agent) => {
              const Logo = logos[agent.id]
              return (
                <div key={agent.id} className="flex flex-col items-center gap-3 p-4 bg-white dark:bg-neutral-800 rounded-xl shadow-lg border border-neutral-200 dark:border-neutral-700">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center shadow-md border-2 border-neutral-200 dark:border-neutral-600"
                    style={{ backgroundColor: agent.id === 'dot' ? 'transparent' : 'white' }}
                  >
                    <Logo size={agent.id === 'dot' ? 64 : 48} />
                  </div>
                  <span className="font-bold text-sm text-neutral-900 dark:text-neutral-100 text-center">
                    {agent.name}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Features Info */}
        <div className="mt-10 max-w-3xl mx-auto bg-white/50 dark:bg-neutral-800/50 backdrop-blur rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
          <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-3">
            🎬 Watch them:
          </h3>
          <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
            <li>• <strong>Walk around</strong> between desks, whiteboard, and coffee corner</li>
            <li>• <strong>Type code</strong> at their desks with animated arms</li>
            <li>• <strong>Chat with each other</strong> using speech bubbles (Thai/English)</li>
            <li>• <strong>Move tasks</strong> on the Kanban board</li>
            <li>• <strong>Get coffee</strong> and take breaks</li>
          </ul>
        </div>

        {/* Info */}
        <div className="mt-8 text-center text-sm text-neutral-500 dark:text-neutral-500">
          <p>Built with React, TypeScript, and Framer Motion • Respects prefers-reduced-motion</p>
          <p className="mt-1">Official logos: Cursor 3D cube • Grok swirl • Claude starburst • Codex gradient • Dot character</p>
        </div>
      </div>
    </div>
  )
}
