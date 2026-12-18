import { GithubLogo, TwitterLogo, YoutubeLogo } from 'phosphor-react'
import { profile, socials } from '../../data'

import { useLanguage } from '../../contexts/Language'
import { rich } from '../../i18n/rich'
import './styles.css'

const socialIcons: Record<string, JSX.Element> = {
  github: <GithubLogo size={16} weight="bold" aria-hidden="true" />,
  twitter: <TwitterLogo size={16} weight="bold" aria-hidden="true" />,
  youtube: <YoutubeLogo size={16} weight="bold" aria-hidden="true" />,
}

export function ShowCase() {
  const { t } = useLanguage()

  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-id">
          <div className="hero-photo">
            <img
              src={profile.photo}
              alt={t.hero.photoAlt}
              width={872}
              height={999}
              // React 18 ainda não tipa fetchPriority; o atributo vai direto para o DOM
              {...{ fetchpriority: 'high' }}
            />
          </div>
          <p className="hero-hello">{t.hero.hello}</p>
          <h1 className="hero-name">
            {profile.firstName} {profile.lastName} :)
          </h1>
          <p className="hero-role">{t.hero.role}</p>
        </div>

        <div className="hero-text">
          <p>{rich(t.hero.intro, 'strong')}</p>

          <p>{t.hero.daily}</p>

          <div className="hero-cta">
            <a href="#contato" className="btn">
              {t.hero.ctaContact}
            </a>
            <a href="#projetos" className="btn ghost">
              {t.hero.ctaProjects}
            </a>
          </div>

          <p className="hero-socials">
            {t.hero.socialsLead}{' '}
            {socials.map((social, index) => (
              <span key={social.id}>
                <a href={social.href} target="_blank" rel="noreferrer" className="link social-inline">
                  {socialIcons[social.id]}
                  {social.label}
                </a>
                {index < socials.length - 2 ? ', ' : index === socials.length - 2 ? t.hero.and : '.'}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
