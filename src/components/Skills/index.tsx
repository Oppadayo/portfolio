import { areas } from '../../data'
import './styles.css'

export function Skills() {
  return (
    <section className="section" id="atuacao">
      <div className="container">
        <div className="section-title reveal">
          <h2>O que eu faço</h2>
          <p>Áreas em que trabalho e estudo.</p>
        </div>

        <dl className="areas">
          {areas.map(area => (
            <div className="area reveal" key={area.id}>
              <dt>{area.title}</dt>
              <dd>
                <p>{area.description}</p>
                {area.items.length > 0 && (
                  <ul className="area-items" aria-label={`Ferramentas de ${area.title}`}>
                    {area.items.map(item => (
                      <li key={item} className="pill">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
