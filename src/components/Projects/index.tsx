import { ArrowUpRight } from 'phosphor-react'
import { projects } from '../../data'
import { useReveal } from '../../hooks/useReveal'
import './styles.css'

// "sintoniamusicapp.netlify.app": mostra para onde o link leva
const host = (url: string) => new URL(url).host

export function Projects() {
  useReveal()

  const [featured, ...others] = projects

  return (
    <section className="section" id="projetos">
      <div className="container">
        <div className="section-title reveal">
          <h2>Projetos pessoais</h2>
          <p>Projetos que desenvolvi e estão no ar.</p>
        </div>

        <ul className="projects-list">
          {/* Destaque: imagem grande e um botão claro para abrir o site */}
          <li className="card project-card project-featured reveal">
            <div className="project-shot">
              <img
                src={featured.image}
                alt={`Página inicial do ${featured.name}`}
                width={960}
                height={540}
                loading="lazy"
              />
            </div>
            <div className="project-body">
              <span className="project-kicker">Projeto em destaque</span>
              <h3>
                {/* O link do título cobre o card inteiro (ver .project-title::after) */}
                <a href={featured.url} target="_blank" rel="noreferrer" className="project-title">
                  {featured.name}
                </a>
              </h3>
              <p className="project-desc">{featured.description}</p>
              <div className="project-tags">
                {featured.tags.map(tag => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
              {/* Fica acima do link do card; a seta indica que abre outro site */}
              <a href={featured.url} target="_blank" rel="noreferrer" className="btn project-cta">
                Abrir o {featured.name} <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </li>

          {others.map(project => (
            <li key={project.id} className="card project-card reveal">
              <div className="project-shot">
                <img
                  src={project.image}
                  alt={`Página inicial do ${project.name}`}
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
                <p className="project-desc">{project.description}</p>
                <div className="project-footer">
                  <div className="project-tags">
                    {project.tags.map(tag => (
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
