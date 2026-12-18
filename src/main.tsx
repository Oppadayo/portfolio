import React from 'react'
import ReactDOM from 'react-dom/client'
import { ToggleThemeProvider } from './contexts/ToggleTheme'
import { LanguageProvider } from './contexts/Language'

import { Home } from './pages/Home'

import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>   
    <LanguageProvider>
      <ToggleThemeProvider>
        <Home />
      </ToggleThemeProvider>
    </LanguageProvider>
  </React.StrictMode>
)
