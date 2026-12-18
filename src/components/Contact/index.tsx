import { useState } from 'react'
import { Check, Copy, DownloadSimple, WhatsappLogo } from 'phosphor-react'
import CV from '../../assets/files/PaulaCorrea-CV.pdf'
import { profile } from '../../data'
import './styles.css'

export function Contact() {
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
          <h2>Vamos conversar?</h2>
          <p className="contact-sub">Me mande um e-mail ou uma mensagem no WhatsApp.</p>

          <div className="contact-email">
            <a href={`mailto:${profile.email}`} className="link">
              {profile.email}
            </a>
            <button type="button" className="icon-btn" onClick={onHandleCopy} aria-label="Copiar e-mail">
              {copied ? <Check size={16} weight="bold" aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            </button>
          </div>
          <span className="contact-copied" aria-live="polite">
            {copyStatus === 'copied' && 'E-mail copiado.'}
            {copyStatus === 'failed' && 'Não consegui copiar. Clique no e-mail para abrir seu app de e-mail.'}
          </span>

          <div className="contact-actions">
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="btn">
              <WhatsappLogo size={16} weight="bold" aria-hidden="true" /> Chamar no WhatsApp
            </a>
            <a href={CV} download className="btn ghost">
              <DownloadSimple size={16} weight="bold" aria-hidden="true" /> Baixar currículo (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
