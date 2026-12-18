import { GithubLogo, TwitterLogo, YoutubeLogo } from 'phosphor-react'
import { profile, socials } from '../../data'

import './styles.css'

const socialIcons: Record<string, JSX.Element> = {
  github: <GithubLogo size={16} weight="bold" aria-hidden="true" />,
  twitter: <TwitterLogo size={16} weight="bold" aria-hidden="true" />,
  youtube: <YoutubeLogo size={16} weight="bold" aria-hidden="true" />,
}

export function ShowCase() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-id">
          <div className="hero-photo">
            <img
              src={profile.photo}
              alt={`${profile.firstName} ${profile.lastName}, sorrindo, de óculos e camiseta azul`}
              width={872}
              height={999}
              // React 18 ainda não tipa fetchPriority; o atributo vai direto para o DOM
              {...{ fetchpriority: 'high' }}
            />
          </div>
          <p className="hero-hello">Oi! Eu sou a</p>
          <h1 className="hero-name">
            {profile.firstName} {profile.lastName} :)
          </h1>
          <p className="hero-role">{profile.role}</p>
        </div>

        <div className="hero-text">
          <p>
            Desenvolvo aplicações <strong className="accent">web</strong> e{' '}
            <strong className="accent">mobile</strong>. Tenho pós-graduação em{' '}
            <strong className="accent">desenvolvimento full stack</strong> e conhecimento em{' '}
            <strong className="accent">UX/UI</strong> e <strong className="accent">IA</strong>.
          </p>

          <p>No dia a dia, trabalho principalmente com React e TypeScript.</p>

          <div className="hero-cta">
            <a href="#contato" className="btn">
              Falar comigo
            </a>
            <a href="#projetos" className="btn ghost">
              Ver projetos
            </a>
          </div>

          <p className="hero-socials">
            Também estou no{' '}
            {socials.map((social, index) => (
              <span key={social.id}>
                <a href={social.href} target="_blank" rel="noreferrer" className="link social-inline">
                  {socialIcons[social.id]}
                  {social.label}
                </a>
                {index < socials.length - 2 ? ', ' : index === socials.length - 2 ? ' e ' : '.'}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
