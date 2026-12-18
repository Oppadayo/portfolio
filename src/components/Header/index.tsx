import { useEffect, useState } from 'react'
import { Moon, Sun } from 'phosphor-react'

import './styles.css'

interface HeaderProps {
  onClick: () => void
  theme: string
}

const links = [
  { href: '#atuacao', label: 'atuação' },
  { href: '#projetos', label: 'projetos' },
  { href: '#sobre', label: 'sobre' },
  { href: '#contato', label: 'contato' },
]

export function Header({ onClick, theme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'header scrolled' : 'header'}>
      <nav className="header-inner" aria-label="Principal">
        <a className="logo" href="#home" aria-label="Paula Correa, voltar ao início">
          <span className="logo-small">paula</span>
          <span className="logo-big">correa</span>
        </a>

        <ul className="nav-links">
          {links.map(link => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="icon-btn"
          onClick={onClick}
          aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
        >
          {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  )
}
