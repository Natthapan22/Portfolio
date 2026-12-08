import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Lang, T } from './content'

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (v: T) => string }
const LangCtx = createContext<Ctx>(null as unknown as Ctx)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('lang')
      if (saved === 'en' || saved === 'th') return saved
    } catch { /* ignore */ }
    return 'en'
  })
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* ignore */ }
  }, [lang])
  const t = (v: T) => (typeof v === 'string' ? v : v[lang])
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>
}
export const useLang = () => useContext(LangCtx)
