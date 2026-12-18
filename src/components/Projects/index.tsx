import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, GitFork, GithubLogo, Star } from 'phosphor-react'
import { RepoInterface } from '../../interfaces/Repo'
import { profile } from '../../data'
import { useReveal } from '../../hooks/useReveal'
import './styles.css'

const githubUrl = `https://github.com/${profile.github}`

export function Projects() {
  const [repos, setRepos] = useState<RepoInterface[]>([])
  const [status, setStatus] = useState<'loading' | 'done' | 'error'>('loading')

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${profile.github}/repos?per_page=100&sort=updated`
        )
        if (!response.ok) throw new Error(String(response.status))
        const data: RepoInterface[] = await response.json()
        // Mais estrelas primeiro; no empate, quem tem descrição e foi atualizado por último.
        const sorted = data
          .filter(repo => !repo.fork && !repo.archived)
          .sort(
            (a, b) =>
              b.stargazers_count - a.stargazers_count ||
              Number(Boolean(b.description)) - Number(Boolean(a.description)) ||
              new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
          )
        setRepos(sorted)
        setStatus('done')
      } catch (erro) {
        console.log(erro, 'Não foi possível carregar os repositórios')
        setStatus('error')
      }
    }
    fetchProjects()
  }, [])

  useReveal([repos])

  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)
  const shown = repos.slice(0, 6)

  return (
    <section className="section" id="projetos" aria-busy={status === 'loading'}>
      <div className="container">
        <div className="section-title reveal">
          <h2>Projetos pessoais</h2>
          <p>
            Todos com código aberto no{' '}
            <a href={githubUrl} target="_blank" rel="noreferrer" className="link">
              meu GitHub
            </a>
            {status === 'done' && totalStars > 0 && (
              <span className="pill">
                <Star size={12} weight="bold" aria-hidden="true" /> {totalStars} estrelas
              </span>
            )}
          </p>
        </div>

        {status === 'loading' && (
          <div className="projects-grid">
            <p className="sr-only">Carregando projetos do GitHub…</p>
            {[0, 1, 2, 3].map(i => (
              <div key={i} className="card project-skeleton" aria-hidden="true" />
            ))}
          </div>
        )}

        {status === 'error' && (
          <p className="projects-empty">
            Não consegui carregar os projetos agora.{' '}
            <a href={githubUrl} target="_blank" rel="noreferrer" className="link">
              Ver direto no GitHub
            </a>
            .
          </p>
        )}

        {status === 'done' && shown.length === 0 && (
          <p className="projects-empty">Ainda não há projetos públicos no GitHub.</p>
        )}

        {shown.length > 0 && (
          <ul className="projects-grid">
            {shown.map(repo => (
              <li key={repo.id} className="card project-card reveal">
                <div className="project-meta">
                  <h3>
                    {/* O link do título cobre o card inteiro (ver .project-title::after) */}
                    <a
                      href={repo.homepage || repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="project-title"
                    >
                      {repo.name}
                    </a>
                  </h3>
                  {repo.stargazers_count > 0 && (
                    <span className="project-stat">
                      <Star size={13} weight="fill" aria-hidden="true" /> {repo.stargazers_count}
                      <span className="sr-only"> estrelas</span>
                    </span>
                  )}
                  {repo.forks_count > 0 && (
                    <span className="project-stat">
                      <GitFork size={13} weight="bold" aria-hidden="true" /> {repo.forks_count}
                      <span className="sr-only"> forks</span>
                    </span>
                  )}
                </div>

                {repo.description && <p className="project-desc">{repo.description}</p>}

                <div className="project-footer">
                  {repo.language && <span className="pill">{repo.language}</span>}
                  <div className="project-links">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-btn"
                      aria-label={`Código de ${repo.name} no GitHub`}
                    >
                      <GithubLogo size={16} weight="bold" aria-hidden="true" />
                    </a>
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noreferrer"
                        className="icon-btn"
                        aria-label={`Abrir ${repo.name} no navegador`}
                      >
                        <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {status === 'done' && repos.length > 6 && (
          <div className="projects-more reveal">
            {/* A seta indica que o link sai da página para o GitHub */}
            <a href={`${githubUrl}?tab=repositories`} target="_blank" rel="noreferrer" className="link arrow-link">
              Ver os {repos.length} repositórios <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
