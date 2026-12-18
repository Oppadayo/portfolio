import { useState } from 'react'
import { Check, Copy, DownloadSimple, WhatsappLogo } from 'phosphor-react'
import CV from '../../assets/files/PaulaCorrea-CV.pdf'
import { profile } from '../../data'
import { useLanguage } from '../../contexts/Language'
import './styles.css'

export function Contact() {
  const { t } = useLanguage()
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const copied = copyStatus === 'copied'

  async function onHandleCopy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('copied')
    } catch {
      // Alguns navegadores bloqueiam a área de transferência; o link do e-mail continua funcionando
      setCopyStatus('failed')
    }
    setTimeout(() => setCopyStatus('idle'), 3000)
  }

  return (
    <section className="section" id="contato">
      <div className="container">
        <div className="card contact-card reveal">
          <h2>{t.contact.title}</h2>
          <p className="contact-sub">{t.contact.subtitle}</p>

          <div className="contact-email">
            <a href={`mailto:${profile.email}`} className="link">
              {profile.email}
            </a>
            <button type="button" className="icon-btn" onClick={onHandleCopy} aria-label={t.contact.copyLabel}>
              {copied ? <Check size={16} weight="bold" aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            </button>
          </div>
          <span className="contact-copied" aria-live="polite">
            {copyStatus === 'copied' && t.contact.copied}
            {copyStatus === 'failed' && t.contact.copyFailed}
          </span>

          <div className="contact-actions">
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="btn">
              <WhatsappLogo size={16} weight="bold" aria-hidden="true" /> {t.contact.whatsapp}
            </a>
            <a href={CV} download className="btn ghost">
              <DownloadSimple size={16} weight="bold" aria-hidden="true" /> {t.contact.resume}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
