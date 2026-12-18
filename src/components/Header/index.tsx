import { useEffect, useState } from 'react'
import { Moon, Sun } from 'phosphor-react'

import { useLanguage } from '../../contexts/Language'
import './styles.css'

interface HeaderProps {
  onClick: () => void
  theme: string
}

// As âncoras ficam iguais nos dois idiomas; só o rótulo muda
const sections = ['atuacao', 'projetos', 'sobre', 'contato'] as const

export function Header({ onClick, theme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const { t, toggleLang } = useLanguage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'header scrolled' : 'header'}>
      <nav className="header-inner" aria-label={t.header.navLabel}>
        <a className="logo" href="#home" aria-label={t.header.logoLabel}>
          <span className="logo-small">paula</span>
          <span className="logo-big">correa</span>
        </a>

        <ul className="nav-links">
          {sections.map(id => (
            <li key={id}>
              <a href={`#${id}`}>{t.header.links[id]}</a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="icon-btn lang-btn"
          onClick={toggleLang}
          aria-label={t.header.langLabel}
          lang={t.header.langButtonLang}
        >
          {t.header.langButton}
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onClick}
          aria-label={theme === 'dark' ? t.header.themeToLight : t.header.themeToDark}
        >
          {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  )
}
