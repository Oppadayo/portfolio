import { useLanguage } from '../../contexts/Language'
import { rich } from '../../i18n/rich'
import './styles.css'

export function About() {
  const { t } = useLanguage()

  return (
    <section className="section" id="sobre">
      <div className="container">
        <h2 className="about-title reveal">{t.about.title}</h2>

        <div className="about-text reveal">
          <p>{rich(t.about.p1)}</p>
          <p>{rich(t.about.p2)}</p>
        </div>

        <ol className="timeline">
          {t.about.timeline.map((item, i) => (
            <li className="timeline-item reveal" key={i}>
              <span className="timeline-label">{item.label}</span>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <ul>
                  {item.points.map(point => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
