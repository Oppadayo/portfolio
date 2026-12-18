import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { strings, type Lang } from '../i18n/strings'

interface Props {
  lang: Lang
  t: typeof strings.pt
  toggleLang: () => void
}

const LanguageContext = createContext<Props>({} as Props)

// Escolha salva primeiro; sem ela, o idioma do navegador (português ou inglês)
function initialLang(): Lang {
  const saved = localStorage.getItem('lang')
  if (saved === 'pt' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = strings[lang]

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = t.meta.htmlLang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang: () => setLang(lang === 'pt' ? 'en' : 'pt') }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
