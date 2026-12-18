import { useEffect, useState } from 'react'
import { PostInterface } from '../../interfaces/Post'
import { useReveal } from '../../hooks/useReveal'
import './styles.css'

const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

function getPublishedDate(time: string) {
  const date = new Date(time)
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
}

function getTitle(url: string, id: string) {
  const newId = id.replaceAll('-', '')
  return url.substring(22).replaceAll('-', ' ').replace(newId, '').trim()
}

export function Posts() {
  const [posts, setPosts] = useState<PostInterface[]>([])

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch('https://portfolio-post-notion.herokuapp.com/database')
        const data = await response.json()
        setPosts(data.results ?? [])
      } catch (erro) {
        console.log(erro, 'Não foi possível carregar os posts')
      }
    }
    fetchPosts()
  }, [])

  useReveal([posts])

  // Sem posts, a seção inteira some (em vez de mostrar um bloco vazio)
  if (posts.length === 0) return null

  return (
    <section className="section" id="artigos">
      <div className="container">
        <div className="section-title reveal">
          <h2>Artigos</h2>
          <p>Compartilhando o que aprendi.</p>
        </div>

        <div className="posts-grid">
          {posts.slice(0, 6).map(post => (
            <a key={post.id} href={post.url} target="_blank" rel="noreferrer" className="card post-card reveal">
              <h3>{getTitle(post.url, post.id)}</h3>
              <time className="post-date">{getPublishedDate(post.created_time)}</time>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
