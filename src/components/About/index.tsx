import './styles.css'

const timeline = [
  {
    label: 'HOJE',
    title: 'Desenvolvedora front-end e mobile',
    points: [
      'Desenvolvo aplicações web e mobile para áreas variadas.',
      'Uso o conhecimento em UX/UI para pensar a experiência junto com o código.',
    ],
  },
  {
    label: 'FORMAÇÃO',
    title: 'Pós-graduação em desenvolvimento full stack',
    points: ['Base para trabalhar dos dois lados da aplicação: interface e servidor.'],
  },
]

export function About() {
  return (
    <section className="section" id="sobre">
      <div className="container">
        <h2 className="about-title reveal">Sobre mim</h2>

        <div className="about-text reveal">
          <p>
            Sou <span className="accent">desenvolvedora front-end e mobile</span>, com pós-graduação em
            desenvolvimento full stack.
          </p>
          <p>
            Crio aplicações <span className="accent">web</span> e <span className="accent">mobile</span> com
            boas práticas de desenvolvimento, e trago para os projetos meu conhecimento em{' '}
            <span className="accent">UX/UI</span> e <span className="accent">IA</span>.
          </p>
        </div>

        <ol className="timeline">
          {timeline.map(item => (
            <li className="timeline-item reveal" key={item.label}>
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
