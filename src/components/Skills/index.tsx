import { areas } from '../../data'
import { useLanguage } from '../../contexts/Language'
import './styles.css'

export function Skills() {
  const { t } = useLanguage()

  return (
    <section className="section" id="atuacao">
      <div className="container">
        <div className="section-title reveal">
          <h2>{t.skills.title}</h2>
          <p>{t.skills.subtitle}</p>
        </div>

        <dl className="areas">
          {areas.map(area => {
            const text = t.skills.areas[area.id]
            return (
            <div className="area reveal" key={area.id}>
              <dt>{text.title}</dt>
              <dd>
                <p>{text.description}</p>
                {area.items.length > 0 && (
                  <ul className="area-items" aria-label={t.skills.toolsOf(text.title)}>
                    {area.items.map(item => (
                      <li key={item} className="pill">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </dd>
            </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
