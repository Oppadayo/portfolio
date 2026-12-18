import { socials } from '../../data'
import { useLanguage } from '../../contexts/Language'
import './styles.css'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <div className="container">
        <ul className="footer-links">
          {socials.map(social => (
            <li key={social.id}>
              <a href={social.href} target="_blank" rel="noreferrer" className="link">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
        <p>{t.footer.madeBy}</p>
        <p>© {new Date().getFullYear()} {t.footer.rights}</p>
      </div>
    </footer>
  )
}
