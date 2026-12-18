import { socials } from '../../data'
import './styles.css'

export function Footer() {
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
        <p>Feito por Paula Correa com React e Vite.</p>
        <p>© {new Date().getFullYear()} Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
