# Ensaio: "Como eu prototipo com IA"

## Ponto de partida
- Gold copiado: `ai-chat` (pedido digitado, Pensando, resposta em streaming) dentro do layout `device-pair` (janela à esquerda, celular sobrepondo a borda direita).
- Padrão de wireframe para conteúdo: `loading` (barra e palavra na mesma célula, resolvendo de cima para baixo).

## O que mudou em relação ao gold
- Textos em português; janela "Assistente", sem marca de terceiros.
- O celular mostra um app de tarefas (modo claro ou escuro do iOS, seguindo o tema do site).
- Palco transparente sobre a página; só a base é cortada, numa linha de horizonte no fim da seção.
- Layout compacto (358 de largura): janela em cima, celular sobrepondo a base dela.

## Conferido
- Quadros do início, do meio e do fim no navegador, nos temas claro e escuro, em 1177px e em 375px.
- Sem rolagem lateral no celular; build de produção sem erros.

## Não conferido
- `film.mjs --gate` do stageshow (ferramenta não instalada neste projeto).
- Poster com "reduzir movimento" ativado no sistema (o kit mostra o poster por conta própria).
