// Todos os textos do site nos dois idiomas. O inglês segue a mesma estrutura
// do português: o tipo `Strings` garante que nenhuma chave fique faltando.

const pt = {
  meta: {
    htmlLang: 'pt-BR',
    title: 'Paula Correa | Desenvolvedora front-end e mobile',
    description:
      'Paula Correa, desenvolvedora front-end e mobile com pós-graduação em desenvolvimento full stack e conhecimento em UX/UI e IA.',
  },
  skipLink: 'Pular para o conteúdo',
  header: {
    navLabel: 'Principal',
    logoLabel: 'Paula Correa, voltar ao início',
    links: { atuacao: 'atuação', projetos: 'projetos', sobre: 'sobre', contato: 'contato' },
    themeToLight: 'Usar tema claro',
    themeToDark: 'Usar tema escuro',
    // O botão mostra o idioma para o qual ele troca
    langButton: 'EN',
    langButtonLang: 'en',
    langLabel: 'Switch to English',
  },
  hero: {
    photoAlt: 'Paula Correa, sorrindo, de óculos e camiseta azul',
    hello: 'Oi! Eu sou a',
    role: 'desenvolvedora front-end e mobile',
    intro: ['Desenvolvo aplicações ', 'web', ' e ', 'mobile', '. Tenho pós-graduação em ', 'desenvolvimento full stack', ' e conhecimento em ', 'UX/UI', ' e ', 'IA', '.'],
    daily: 'No dia a dia, trabalho principalmente com React e TypeScript.',
    ctaContact: 'Falar comigo',
    ctaProjects: 'Ver projetos',
    socialsLead: 'Também estou no',
    and: ' e ',
  },
  skills: {
    title: 'O que eu faço',
    subtitle: 'Áreas em que trabalho e estudo.',
    toolsOf: (area: string) => `Ferramentas de ${area}`,
    areas: {
      front: { title: 'Front-end', description: 'Interfaces web com React e TypeScript.' },
      mobile: { title: 'Mobile', description: 'Aplicativos mobile com React Native e Expo.' },
      ux: { title: 'UX/UI', description: 'Conhecimento em UX/UI para pensar a experiência e o layout antes do código.' },
      'full-stack': { title: 'Full stack', description: 'Pós-graduação em desenvolvimento full stack.' },
      ia: { title: 'IA', description: 'Uso IA para prototipar e melhorar meus projetos.' },
      tools: { title: 'Ferramentas', description: 'Versionamento e colaboração.' },
    },
  },
  ai: {
    title: 'Como eu prototipo com IA',
    subtitle: 'Do pedido no chat à primeira versão da tela no celular.',
    window: 'Assistente',
    question: 'Prototipe uma tela de tarefas do dia em React Native.',
    answer:
      'Pronto: um título com o dia, a lista de tarefas e um toque para concluir cada uma. Veja no celular ao lado.',
    thinking: 'Pensando',
    placeholder: 'Peça um protótipo',
    today: 'Hoje',
    tomorrow: 'Amanhã',
    tasks: ['Revisar o protótipo', 'Ajustar as cores', 'Publicar com Expo'],
    caption:
      'Animação: no chat, Paula pede um protótipo de tela de tarefas em React Native. A IA responde e, no celular ao lado, o rascunho vira uma tela com o título Hoje e três tarefas; a primeira é marcada como concluída.',
  },
  projects: {
    title: 'Projetos pessoais',
    subtitle: 'Projetos que desenvolvi e estão no ar.',
    featured: 'Projeto em destaque',
    open: (name: string) => `Abrir o ${name}`,
    imageAlt: (name: string) => `Página inicial do ${name}`,
    items: {
      sintonia: {
        description:
          'Player de desktop para o catálogo do YouTube Music: busca, álbuns, letras, fila e as playlists da sua conta, com a música tocando mesmo depois de fechar a janela.',
        tags: ['App desktop', 'Windows'],
      },
      brasilis: {
        description:
          'Tier list, builds, ordem de habilidades e matchups das 20 Lendas do BRASILIS, o MOBA do folclore brasileiro.',
        tags: ['Site'],
      },
      estimatelab: {
        description:
          'Planning Poker em tempo real para times ágeis: crie uma sala, convide o time e votem juntos, sem cadastro.',
        tags: ['App web', 'Tempo real'],
      },
    },
  },
  about: {
    title: 'Sobre mim',
    p1: ['Sou ', 'desenvolvedora front-end e mobile', ', com pós-graduação em desenvolvimento full stack.'],
    p2: ['Crio aplicações ', 'web', ' e ', 'mobile', ' com boas práticas de desenvolvimento, e trago para os projetos meu conhecimento em ', 'UX/UI', ' e ', 'IA', '.'],
    timeline: [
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
    ],
  },
  contact: {
    title: 'Vamos conversar?',
    subtitle: 'Me mande um e-mail ou uma mensagem no WhatsApp.',
    copyLabel: 'Copiar e-mail',
    copied: 'E-mail copiado.',
    copyFailed: 'Não consegui copiar. Clique no e-mail para abrir seu app de e-mail.',
    whatsapp: 'Chamar no WhatsApp',
    resume: 'Baixar currículo (PDF)',
  },
  footer: {
    madeBy: 'Feito por Paula Correa com React e Vite.',
    rights: 'Todos os direitos reservados.',
  },
}

export type Strings = typeof pt

const en: Strings = {
  meta: {
    htmlLang: 'en',
    title: 'Paula Correa | Front-end and mobile developer',
    description:
      'Paula Correa, front-end and mobile developer with a postgraduate degree in full stack development and knowledge of UX/UI and AI.',
  },
  skipLink: 'Skip to content',
  header: {
    navLabel: 'Main',
    logoLabel: 'Paula Correa, back to top',
    links: { atuacao: 'what I do', projetos: 'projects', sobre: 'about', contato: 'contact' },
    themeToLight: 'Use light theme',
    themeToDark: 'Use dark theme',
    langButton: 'PT',
    langButtonLang: 'pt-BR',
    langLabel: 'Mudar para português',
  },
  hero: {
    photoAlt: 'Paula Correa, smiling, wearing glasses and a blue t-shirt',
    hello: "Hi! I'm",
    role: 'front-end and mobile developer',
    intro: ['I build ', 'web', ' and ', 'mobile', ' applications. I have a postgraduate degree in ', 'full stack development', ' and knowledge of ', 'UX/UI', ' and ', 'AI', '.'],
    daily: 'Day to day, I work mostly with React and TypeScript.',
    ctaContact: 'Get in touch',
    ctaProjects: 'See projects',
    socialsLead: "I'm also on",
    and: ' and ',
  },
  skills: {
    title: 'What I do',
    subtitle: 'Areas I work and study in.',
    toolsOf: (area: string) => `${area} tools`,
    areas: {
      front: { title: 'Front-end', description: 'Web interfaces with React and TypeScript.' },
      mobile: { title: 'Mobile', description: 'Mobile apps with React Native and Expo.' },
      ux: { title: 'UX/UI', description: 'UX/UI knowledge to plan the experience and the layout before the code.' },
      'full-stack': { title: 'Full stack', description: 'Postgraduate degree in full stack development.' },
      ia: { title: 'AI', description: 'I use AI to prototype and improve my projects.' },
      tools: { title: 'Tools', description: 'Version control and collaboration.' },
    },
  },
  ai: {
    title: 'How I prototype with AI',
    subtitle: 'From the request in the chat to the first version of the screen on the phone.',
    window: 'Assistant',
    question: "Prototype a screen for today's tasks in React Native.",
    answer:
      'Done: a title with the day, the task list and a tap to complete each one. See it on the phone next to this.',
    thinking: 'Thinking',
    placeholder: 'Ask for a prototype',
    today: 'Today',
    tomorrow: 'Tomorrow',
    tasks: ['Review the prototype', 'Adjust the colors', 'Publish with Expo'],
    caption:
      "Animation: in the chat, Paula asks for a prototype of a task screen in React Native. The AI answers and, on the phone next to it, the draft turns into a screen titled Today with three tasks; the first one is checked off.",
  },
  projects: {
    title: 'Personal projects',
    subtitle: "Projects I built that are live.",
    featured: 'Featured project',
    open: (name: string) => `Open ${name}`,
    imageAlt: (name: string) => `${name} home page`,
    items: {
      sintonia: {
        description:
          "Desktop player for the YouTube Music catalog: search, albums, lyrics, queue and your account's playlists, with the music still playing after you close the window.",
        tags: ['Desktop app', 'Windows'],
      },
      brasilis: {
        description:
          'Tier list, builds, skill order and matchups for the 20 Legends of BRASILIS, the Brazilian folklore MOBA.',
        tags: ['Website'],
      },
      estimatelab: {
        description:
          'Real-time Planning Poker for agile teams: create a room, invite the team and vote together, no sign-up.',
        tags: ['Web app', 'Real time'],
      },
    },
  },
  about: {
    title: 'About me',
    p1: ["I'm a ", 'front-end and mobile developer', ' with a postgraduate degree in full stack development.'],
    p2: ['I build ', 'web', ' and ', 'mobile', ' applications following good development practices, and I bring my knowledge of ', 'UX/UI', ' and ', 'AI', ' to my projects.'],
    timeline: [
      {
        label: 'TODAY',
        title: 'Front-end and mobile developer',
        points: [
          'I build web and mobile applications for different fields.',
          'I use my UX/UI knowledge to plan the experience along with the code.',
        ],
      },
      {
        label: 'EDUCATION',
        title: 'Postgraduate degree in full stack development',
        points: ['A base for working on both sides of an application: interface and server.'],
      },
    ],
  },
  contact: {
    title: "Let's talk?",
    subtitle: 'Send me an email or a WhatsApp message.',
    copyLabel: 'Copy email',
    copied: 'Email copied.',
    copyFailed: "Couldn't copy. Click the email to open your email app.",
    whatsapp: 'Message me on WhatsApp',
    resume: 'Download resume (PDF, in Portuguese)',
  },
  footer: {
    madeBy: 'Made by Paula Correa with React and Vite.',
    rights: 'All rights reserved.',
  },
}

export type Lang = 'pt' | 'en'
export const strings: Record<Lang, Strings> = { pt, en }
