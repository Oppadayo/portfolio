import { createContext, useState, useContext, useEffect, ReactNode } from 'react'

type Theme = 'light' | 'dark'

interface Props {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

export const ToggleThemeContext = createContext<Props>({} as Props)

function initialTheme(): Theme {
  const saved = localStorage.getItem('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return 'light'
}

export function ToggleThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.body.style.backgroundColor = theme === 'dark' ? '#0f141a' : '#ffffff'
  }, [theme])

  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <ToggleThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ToggleThemeContext.Provider>
  )
}

export const SwitchTheme = () => useContext(ToggleThemeContext)
