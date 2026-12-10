import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

// AI Agent character data
const agents = [
  { 
    id: 'cursor', 
    name: 'Cursor', 
    color: '#000000',
    messages: ['PR พร้อมรีวิว', 'Code looks good!', 'แก้ไข syntax แล้ว']
  },
  { 
    id: 'grok', 
    name: 'Grok Bot', 
    color: '#FF6B6B',
    messages: ['deploy แล้ว!', 'CI passed ✓', 'ทำ rollback ได้']
  },
  { 
    id: 'claude', 
    name: 'Claude', 
    color: '#D4A373',
    messages: ['fix bug ให้หน่อย', 'Refactored!', 'เขียน test เพิ่ม']
  },
  { 
    id: 'codex', 
    name: 'Codex', 
    color: '#10A37F',
    messages: ['Generate แล้ว', 'API ready', 'optimize performance']
  },
  { 
    id: 'dot', 
    name: 'Dot', 
    color: '#7C3AED',
    messages: ['High five! 🎉', 'Ship it!', 'ทำได้ดีมาก']
  }
]

// Logo components for each AI
function CursorLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )
}

function GrokLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="8" r="3" fill="currentColor"/>
      <path d="M12 12L8 20M12 12L16 20M12 12V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

function ClaudeLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="7" height="7" rx="1" fill="currentColor"/>
      <rect x="13" y="4" width="7" height="7" rx="1" fill="currentColor"/>
      <rect x="4" y="13" width="7" height="7" rx="1" fill="currentColor"/>
      <rect x="13" y="13" width="7" height="7" rx="1" fill="currentColor"/>
    </svg>
  )
}

function CodexLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 6L4 12L8 18M16 6L20 12L16 18M14 4L10 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function DotLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="6" fill="currentColor"/>
      <circle cx="12" cy="12" r="3" fill="white" fillOpacity="0.4"/>
    </svg>
  )
}

const logos: Record<string, React.FC> = {
  cursor: CursorLogo,
  grok: GrokLogo,
  claude: ClaudeLogo,
  codex: CodexLogo,
  dot: DotLogo
}

// Agent Character Component
function AgentCharacter({ agent, index }: { agent: typeof agents[0], index: number }) {
  const reduce = useReducedMotion()
  const [messageIndex, setMessageIndex] = useState(0)
  const [showMessage, setShowMessage] = useState(false)
  const Logo = logos[agent.id]

  useEffect(() => {
    if (reduce) return
    
    // Show message periodically
    const messageInterval = setInterval(() => {
      setShowMessage(true)
      setMessageIndex(prev => (prev + 1) % agent.messages.length)
      setTimeout(() => setShowMessage(false), 3000)
    }, 8000 + index * 1600)

    return () => clearInterval(messageInterval)
  }, [reduce, agent.messages.length, index])

  const baseX = 15 + (index * 18)
  const baseY = 60

  return (
    <motion.div
      className="absolute"
      style={{ 
        left: `${baseX}%`, 
        top: `${baseY}%`,
        color: agent.color
      }}
      initial={reduce ? {} : { y: 0 }}
      animate={reduce ? {} : { 
        y: [-5, 5, -5],
        x: [0, Math.sin(index) * 10, 0]
      }}
      transition={reduce ? {} : { 
        duration: 3 + index * 0.5, 
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
    >
      {/* Character body */}
      <div className="relative">
        {/* Speech bubble */}
        {showMessage && !reduce && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap"
          >
            <div className="bg-white dark:bg-neutral-800 rounded-lg px-3 py-1.5 shadow-lg border border-neutral-200 dark:border-neutral-700 text-sm font-medium text-neutral-800 dark:text-neutral-200">
              {agent.messages[messageIndex]}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white dark:border-t-neutral-800"></div>
            </div>
          </motion.div>
        )}

        {/* Character avatar with logo */}
        <div className="flex flex-col items-center gap-1">
          <div 
            className="w-16 h-20 rounded-t-full relative flex items-center justify-center"
            style={{ backgroundColor: agent.color + '20' }}
          >
            {/* Logo badge */}
            <div 
              className="absolute top-1 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: agent.color }}
            >
              <div className="text-white scale-75">
                <Logo />
              </div>
            </div>
            
            {/* Simple body */}
            <div className="absolute bottom-0 w-12 h-10 rounded-t-lg" style={{ backgroundColor: agent.color + '30' }}></div>
          </div>
          
          {/* Name label */}
          <div className="text-xs font-semibold px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded text-neutral-700 dark:text-neutral-300">
            {agent.name}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Animated office elements
function OfficeScene() {
  const reduce = useReducedMotion()
  
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Floor */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-neutral-200 dark:from-neutral-800 to-transparent"></div>
      
      {/* Desks */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`desk-${i}`}
          className="absolute w-24 h-16 bg-amber-700/40 dark:bg-amber-900/40 rounded-lg border-2 border-amber-800/50 dark:border-amber-700/50"
          style={{ 
            left: `${20 + i * 25}%`, 
            top: '70%',
          }}
          animate={reduce ? {} : {
            y: [0, -2, 0]
          }}
          transition={reduce ? {} : {
            duration: 2,
            repeat: Infinity,
            delay: i * 0.3
          }}
        >
          {/* Computer on desk */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-8 bg-neutral-700 dark:bg-neutral-600 rounded-sm">
            <div className="w-full h-1/2 bg-cyan-400/80 dark:bg-cyan-500/80 rounded-sm animate-pulse"></div>
          </div>
        </motion.div>
      ))}
      
      {/* Whiteboard */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 top-10 w-32 h-20 bg-white dark:bg-neutral-100 rounded-lg border-4 border-neutral-700 dark:border-neutral-600 shadow-xl"
        animate={reduce ? {} : {
          rotateY: [0, 5, 0, -5, 0]
        }}
        transition={reduce ? {} : {
          duration: 8,
          repeat: Infinity
        }}
      >
        {/* Whiteboard content - simple task flow */}
        <svg className="w-full h-full p-2" viewBox="0 0 100 60">
          <rect x="10" y="10" width="20" height="12" rx="2" fill="#93C5FD" />
          <rect x="40" y="10" width="20" height="12" rx="2" fill="#FCD34D" />
          <rect x="70" y="10" width="20" height="12" rx="2" fill="#86EFAC" />
          <path d="M30 16 L40 16" stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead)" />
          <path d="M60 16 L70 16" stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead)" />
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 5 3, 0 6" fill="#374151" />
            </marker>
          </defs>
          <text x="50" y="45" fontSize="8" textAnchor="middle" fill="#374151" fontWeight="bold">AI Team Flow</text>
        </svg>
      </motion.div>
      
      {/* Decorative plants */}
      <div className="absolute left-5 bottom-24 w-12 h-16 opacity-60">
        <div className="w-3 h-10 bg-green-700 dark:bg-green-800 mx-auto rounded-t-full"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-10 bg-green-600/40 dark:bg-green-700/40 rounded-full blur-sm"></div>
        <div className="w-8 h-4 bg-amber-800 dark:bg-amber-900 mx-auto rounded-t-sm"></div>
      </div>
      
      <div className="absolute right-8 bottom-24 w-12 h-16 opacity-60">
        <div className="w-3 h-10 bg-green-700 dark:bg-green-800 mx-auto rounded-t-full"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-10 bg-green-600/40 dark:bg-green-700/40 rounded-full blur-sm"></div>
        <div className="w-8 h-4 bg-amber-800 dark:bg-amber-900 mx-auto rounded-t-sm"></div>
      </div>
    </div>
  )
}

export default function Agents() {
  return (
    <>
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
              AI Office Team
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Watch our AI agents collaborate, code, and ship features together! 
              <br />
              <span className="text-sm">ชมทีม AI ของเราทำงานร่วมกัน เขียนโค้ด และ deploy feature!</span>
            </p>
          </div>

          {/* Office Scene Container */}
          <div className="relative w-full aspect-[16/9] max-w-4xl mx-auto bg-gradient-to-b from-sky-100 to-sky-50 dark:from-neutral-800 dark:to-neutral-900 rounded-2xl shadow-2xl border-4 border-neutral-300 dark:border-neutral-700 overflow-hidden">
            <OfficeScene />
            
            {/* AI Agents */}
            {agents.map((agent, index) => (
              <AgentCharacter key={agent.id} agent={agent} index={index} />
            ))}
          </div>

          {/* Legend */}
          <div className="mt-12 max-w-2xl mx-auto">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-50 mb-4 text-center">
              Meet the Team / พบกับทีม
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {agents.map((agent) => {
                const Logo = logos[agent.id]
                return (
                  <div key={agent.id} className="flex flex-col items-center gap-2 p-3 bg-white dark:bg-neutral-800 rounded-lg shadow">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: agent.color }}
                    >
                      <div className="text-white">
                        <Logo />
                      </div>
                    </div>
                    <span className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">
                      {agent.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Info */}
          <div className="mt-8 text-center text-sm text-neutral-500 dark:text-neutral-500">
            <p>Built with React, TypeScript, and Framer Motion</p>
            <p className="mt-1">Animations respect your motion preferences</p>
          </div>
        </div>
      </div>
    </>
  )
}
