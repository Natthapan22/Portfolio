import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import dotImage from '../assets/dot.png'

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

// Logo components for each AI - using official logos
function CursorLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 466.73 533.32" xmlns="http://www.w3.org/2000/svg">
      <path d="M233.37,266.66l231.16,133.46c-1.42,2.46-3.48,4.56-6.03,6.03l-216.06,124.74c-5.61,3.24-12.53,3.24-18.14,0L8.24,406.15c-2.55-1.47-4.61-3.57-6.03-6.03l231.16-133.46h0Z" fill="#72716d"/>
      <path d="M233.37,0v266.66L2.21,400.12c-1.42-2.46-2.21-5.3-2.21-8.24v-250.44c0-5.89,3.14-11.32,8.24-14.27L224.29,2.43c2.81-1.62,5.94-2.43,9.07-2.43h.01Z" fill="#55544f"/>
      <path d="M464.52,133.2c-1.42-2.46-3.48-4.56-6.03-6.03L242.43,2.43c-2.8-1.62-5.93-2.43-9.06-2.43v266.66l231.16,133.46c1.42-2.46,2.21-5.3,2.21-8.24v-250.44c0-2.95-.78-5.77-2.21-8.24h-.01Z" fill="#43413c"/>
      <path d="M448.35,142.54c1.31,2.26,1.49,5.16,0,7.74l-209.83,363.42c-1.41,2.46-5.16,1.45-5.16-1.38v-239.48c0-1.91-.51-3.75-1.44-5.36l216.42-124.95h.01Z" fill="#d6d5d2"/>
      <path d="M448.35,142.54l-216.42,124.95c-.92-1.6-2.26-2.96-3.92-3.92L20.62,143.83c-2.46-1.41-1.45-5.16,1.38-5.16h419.65c2.98,0,5.4,1.61,6.7,3.87Z" fill="#fff"/>
    </svg>
  )
}

function GrokLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"/>
    </svg>
  )
}

function ClaudeLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="#D4A373">
      <path d="m19.6 66.5 19.7-11 .3-1-.3-.5h-1l-3.3-.2-11.2-.3L14 53l-9.5-.5-2.4-.5L0 49l.2-1.5 2-1.3 2.9.2 6.3.5 9.5.6 6.9.4L38 49.1h1.6l.2-.7-.5-.4-.4-.4L29 41l-10.6-7-5.6-4.1-3-2-1.5-2-.6-4.2 2.7-3 3.7.3.9.2 3.7 2.9 8 6.1L37 36l1.5 1.2.6-.4.1-.3-.7-1.1L33 25l-6-10.4-2.7-4.3-.7-2.6c-.3-1-.4-2-.4-3l3-4.2L28 0l4.2.6L33.8 2l2.6 6 4.1 9.3L47 29.9l2 3.8 1 3.4.3 1h.7v-.5l.5-7.2 1-8.7 1-11.2.3-3.2 1.6-3.8 3-2L61 2.6l2 2.9-.3 1.8-1.1 7.7L59 27.1l-1.5 8.2h.9l1-1.1 4.1-5.4 6.9-8.6 3-3.5L77 13l2.3-1.8h4.3l3.1 4.7-1.4 4.9-4.4 5.6-3.7 4.7-5.3 7.1-3.2 5.7.3.4h.7l12-2.6 6.4-1.1 7.6-1.3 3.5 1.6.4 1.6-1.4 3.4-8.2 2-9.6 2-14.3 3.3-.2.1.2.3 6.4.6 2.8.2h6.8l12.6 1 3.3 2 1.9 2.7-.3 2-5.1 2.6-6.8-1.6-16-3.8-5.4-1.3h-.8v.4l4.6 4.5 8.3 7.5L89 80.1l.5 2.4-1.3 2-1.4-.2-9.2-7-3.6-3-8-6.8h-.5v.7l1.8 2.7 9.8 14.7.5 4.5-.7 1.4-2.6 1-2.7-.6-5.8-8-6-9-4.7-8.2-.5.4-2.9 30.2-1.3 1.5-3 1.2-2.5-2-1.4-3 1.4-6.2 1.6-8 1.3-6.4 1.2-7.9.7-2.6v-.2H49L43 72l-9 12.3-7.2 7.6-1.7.7-3-1.5.3-2.8L24 86l10-12.8 6-7.9 4-4.6-.1-.5h-.3L17.2 77.4l-4.7.6-2-2 .2-3 1-1 8-5.5Z"/>
    </svg>
  )
}

function CodexLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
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

function DotLogo() {
  return (
    <img src={dotImage} alt="Dot" className="w-full h-full object-contain" />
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
