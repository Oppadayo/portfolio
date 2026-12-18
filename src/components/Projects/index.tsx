import { ArrowUpRight } from 'phosphor-react'
import { projects } from '../../data'
import { useReveal } from '../../hooks/useReveal'
import { useLanguage } from '../../contexts/Language'
import './styles.css'

// "sintoniamusicapp.netlify.app": mostra para onde o link leva
const host = (url: string) => new URL(url).host

export function Projects() {
  const { t } = useLanguage()
  useReveal()

  const [featured, ...others] = projects

  return (
    <section className="section" id="projetos">
      <div className="container">
        <div className="section-title reveal">
          <h2>{t.projects.title}</h2>
          <p>{t.projects.subtitle}</p>
        </div>

        <ul className="projects-list">
          {/* Destaque: imagem grande e um botão claro para abrir o site */}
          <li className="card project-card project-featured reveal">
            <div className="project-shot">
              <img
                src={featured.image}
                alt={t.projects.imageAlt(featured.name)}
                width={960}
                height={540}
                loading="lazy"
              />
            </div>
            <div className="project-body">
              <span className="project-kicker">{t.projects.featured}</span>
              <h3>
                {/* O link do título cobre o card inteiro (ver .project-title::after) */}
                <a href={featured.url} target="_blank" rel="noreferrer" className="project-title">
                  {featured.name}
                </a>
              </h3>
              <p className="project-desc">{t.projects.items[featured.id].description}</p>
              <div className="project-tags">
                {t.projects.items[featured.id].tags.map(tag => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
              {/* Fica acima do link do card; a seta indica que abre outro site */}
              <a href={featured.url} target="_blank" rel="noreferrer" className="btn project-cta">
                {t.projects.open(featured.name)} <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </li>

          {others.map(project => (
            <li key={project.id} className="card project-card reveal">
              <div className="project-shot">
                <img
                  src={project.image}
                  alt={t.projects.imageAlt(project.name)}
                  width={960}
                  height={540}
                  loading="lazy"
                />
              </div>
              <div className="project-body">
                <h3>
                  <a href={project.url} target="_blank" rel="noreferrer" className="project-title">
                    {project.name}
                  </a>
                </h3>
                <p className="project-desc">{t.projects.items[project.id].description}</p>
                <div className="project-footer">
                  <div className="project-tags">
                    {t.projects.items[project.id].tags.map(tag => (
                      <span key={tag} className="pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="project-host" aria-hidden="true">
                    {host(project.url)} <ArrowUpRight size={12} weight="bold" />
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
