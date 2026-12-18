import { About } from '../../components/About'
import { AiProcess } from '../../components/AiProcess'
import { Contact } from '../../components/Contact'
import { Footer } from '../../components/Footer'
import { Header } from '../../components/Header'
import { Projects } from '../../components/Projects'
import { ShowCase } from '../../components/Showcase'
import { Skills } from '../../components/Skills'
import { SwitchTheme } from '../../contexts/ToggleTheme'
import { useLanguage } from '../../contexts/Language'
import { useReveal } from '../../hooks/useReveal'

import './styles.css'

// A seção de artigos (components/Posts) está fora da página: a API do Notion
// em portfolio-post-notion.herokuapp.com não responde mais.
export function Home() {
  const { theme, toggleTheme } = SwitchTheme()
  const { t } = useLanguage()

  useReveal()

  return (
    <div className="box" id={theme}>
      <a href="#conteudo" className="skip-link">
        {t.skipLink}
      </a>
      <Header onClick={toggleTheme} theme={theme} />
      <main id="conteudo">
        <ShowCase />
        <Skills />
        <AiProcess />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
