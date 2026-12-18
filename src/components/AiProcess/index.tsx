import { Bar, Check, Collapse, Field, Phone, Stage, Stream, Text, Window, type Act } from '../../stageshow-kit'
import { SwitchTheme } from '../../contexts/ToggleTheme'
import './styles.css'

// Como a Paula prototipa com IA, contado como uma cena só (device pair).
// Beats: o pedido é digitado e enviado; "Pensando"; a resposta chega palavra
// por palavra; no celular ao lado, o wireframe vira a tela de verdade, de
// cima para baixo; um toque conclui a primeira tarefa. Toca uma vez ao
// entrar na tela; o poster é o resultado.
//
// - O celular está lá desde o primeiro quadro como wireframe, na geometria
//   exata da tela final: só os dados chegam, nada se move ao resolver.
// - A janela guarda uma margem à direita para o celular cobrir só vazio.
//
// Textos reais: o pedido, a resposta, "Hoje" e as três tarefas.

const Q = 'Prototipe uma tela de tarefas do dia em React Native.'
const A =
  'Pronto: um título com o dia, a lista de tarefas e um toque para concluir cada uma. Veja no celular ao lado.'
const WORDS = A.split(' ').length
const TASKS = ['Revisar o protótipo', 'Ajustar as cores', 'Publicar com Expo']
// Cada barra do wireframe tem mais ou menos a largura das palavras que representa
const TASK_W = [150, 118, 132]

type S = {
  draft: string
  sent: boolean
  phase: 'idle' | 'thinking' | 'answer'
  words: number
  ready: boolean
  done: boolean
}

const initial: S = { draft: '', sent: false, phase: 'idle', words: 0, ready: false, done: false }
const poster: S = { draft: '', sent: true, phase: 'answer', words: WORDS, ready: true, done: true }

async function script(a: Act<S>) {
  await a.wait(700)
  a.mark('type')
  await a.type('draft', Q, { interval: 36 })
  await a.wait(400)
  a.mark('send')
  a.put({ sent: true, draft: '' })
  await a.wait(450)
  a.put({ phase: 'thinking' })
  await a.wait(1000)
  a.mark('stream')
  a.put({ phase: 'answer' })
  for (let i = 1; i <= WORDS; i++) {
    a.put({ words: i })
    await a.wait(45)
  }
  await a.wait(350)
  a.mark('build')
  a.put({ ready: true })
  await a.wait(1300)
  a.mark('tap')
  await a.move('task-0', { duration: 500 })
  await a.click('task-0')
  a.put({ done: true })
  await a.wait(2600)
}

export function AiProcess() {
  const { theme } = SwitchTheme()

  return (
    <section className="section ai-process" aria-labelledby="processo-titulo">
      <div className="container">
        <div className="section-title reveal">
          <h2 id="processo-titulo">Como eu prototipo com IA</h2>
          <p>Do pedido no chat à primeira versão da tela no celular.</p>
        </div>

        {/* A cena é ilustrativa: leitores de tela recebem a descrição abaixo */}
        <figure className="ai-figure">
          <div aria-hidden="true">
            <Stage<S>
              width={720}
              height={420}
              compact={{ below: 600, width: 358, height: 560 }}
              initial={initial}
              poster={poster}
              script={script}
              play="once"
              theme={theme}
              accent={theme === 'dark' ? '#fb923c' : '#c2410c'}
              cursor={{ at: { wide: { x: 600, y: 360 }, compact: { x: 300, y: 520 } }, style: 'touch' }}
              className="aip"
            >
              {(s) => (
                <>
                  <Window title="Assistente" className="aip-win">
                    <div className="aip-body">
                      <div className="aip-thread">
                        {/* Turnos anteriores em barras: o histórico enche o topo do
                            painel e o olho cai na última troca */}
                        <div className="aip-past">
                          <Bar w="72%" h={8} r={4} tone={2} />
                          <Bar w="50%" h={8} r={4} tone={2} />
                        </div>
                        <div className="aip-past">
                          <Bar w={130} h={28} r={14} tone={1} className="aip-past-q" />
                          <Bar w="78%" h={8} r={4} tone={2} />
                          <Bar w="66%" h={8} r={4} tone={2} />
                          <Bar w="40%" h={8} r={4} tone={2} />
                        </div>
                        <div className="aip-past">
                          <Bar w={170} h={28} r={14} tone={1} className="aip-past-q" />
                          <Bar w="84%" h={8} r={4} tone={2} />
                          <Bar w="58%" h={8} r={4} tone={2} />
                        </div>
                        <Collapse open={s.sent} reveal="drop" from="below">
                          <div className="aip-q">
                            <Text>{Q}</Text>
                          </div>
                        </Collapse>
                        <Collapse open={s.phase === 'thinking'}>
                          <Text className="aip-thinking">Pensando</Text>
                        </Collapse>
                        <Collapse open={s.phase === 'answer'}>
                          <Stream className="aip-stream" text={A} count={s.words} />
                        </Collapse>
                      </div>
                      <Field className="aip-composer" value={s.draft} placeholder="Peça um protótipo" focused={!s.sent} />
                    </div>
                  </Window>

                  {/* O app segue o tema do site: modo escuro do iOS quando o site está escuro */}
                  <Phone width={290} frame="pro" dark={theme === 'dark'} className="aip-phone">
                    <div className="aip-app" data-ready={s.ready || undefined}>
                      <div className="aip-slot aip-title" style={{ ['--i' as string]: 0 }}>
                        <Bar w={96} h={26} r={8} tone={2} className="aip-sk" />
                        <span className="aip-real">Hoje</span>
                      </div>
                      <div className="aip-list">
                        {TASKS.map((task, i) => (
                          <div
                            key={task}
                            className="aip-task"
                            style={{ ['--i' as string]: i + 1 }}
                            data-target={`task-${i}`}
                          >
                            <span className="aip-slot">
                              <Bar w={24} h={24} r={12} tone={2} className="aip-sk" />
                              <Check on={i === 0 && s.done} size={24} className="aip-real" />
                            </span>
                            <span className="aip-slot">
                              <Bar w={TASK_W[i]!} h={12} r={6} tone={2} className="aip-sk" />
                              <span className="aip-real aip-task-name" data-done={(i === 0 && s.done) || undefined}>
                                {task}
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                      {/* O dia seguinte é enchimento na borda do corte: só o título vira palavra */}
                      <div className="aip-slot aip-section" style={{ ['--i' as string]: 4 }}>
                        <Bar w={84} h={14} r={7} tone={2} className="aip-sk" />
                        <span className="aip-real">Amanhã</span>
                      </div>
                      <div className="aip-list aip-list--later">
                        {[128, 96, 140].map((w, i) => (
                          <div key={i} className="aip-task">
                            <Bar w={24} h={24} r={12} tone={1} />
                            <Bar w={w} h={12} r={6} tone={1} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </Phone>
                </>
              )}
            </Stage>
          </div>
          <figcaption className="sr-only">
            Animação: no chat, Paula pede um protótipo de tela de tarefas em React Native. A IA responde e, no
            celular ao lado, o rascunho vira uma tela com o título Hoje e três tarefas; a primeira é marcada como
            concluída.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
