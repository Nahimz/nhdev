import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { en } from '@/content/en'
import { es, type Content } from '@/content/es'

const contents = { es, en }
export type Language = keyof typeof contents
export const languages: { id: Language; label: string; name: string }[] = [
  { id: 'es', label: 'ES', name: 'Español' },
  { id: 'en', label: 'EN', name: 'English' },
]

const STORAGE_KEY = 'nhdev:language'

function savedLanguage(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'es'
  } catch {
    return 'es' // el navegador puede bloquear el almacenamiento
  }
}

interface Value { language: Language; setLanguage: (l: Language) => void; t: Content }
const LanguageContext = createContext<Value | null>(null)

/** El español es el idioma principal. La elección se guarda para la próxima visita. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(savedLanguage)

  useEffect(() => {
    document.documentElement.lang = language === 'es' ? 'es-PE' : 'en'
    try { localStorage.setItem(STORAGE_KEY, language) } catch { /* sin almacenamiento */ }
  }, [language])

  return <LanguageContext value={{ language, setLanguage, t: contents[language] }}>{children}</LanguageContext>
}

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage necesita un LanguageProvider')
  return value
}
