import photo from '../assets/images/paula.jpg'

export const profile = {
  firstName: 'Paula',
  lastName: 'Correa',
  role: 'desenvolvedora front-end e mobile',
  github: 'Oppadayo',
  email: 'paula.correapcs@gmail.com',
  whatsapp: 'https://wa.me/61999321368',
  photo,
}

export const socials = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/Oppadayo' },
  { id: 'twitter', label: 'Twitter', href: 'https://twitter.com/PaulaCorreaSil1' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/channel/UC8wNat6aGfyfr6FM_iUxPTw' },
]

// Áreas de atuação e as ferramentas de cada uma
export const areas = [
  {
    id: 'front',
    title: 'Front-end',
    description: 'Interfaces web com React e TypeScript.',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    description: 'Aplicativos mobile com React Native e Expo.',
    items: ['React Native', 'Expo'],
  },
  {
    id: 'ux',
    title: 'UX/UI',
    description: 'Conhecimento em UX/UI para pensar a experiência e o layout antes do código.',
    items: ['Figma', 'Canva', 'Storybook'],
  },
  {
    id: 'full-stack',
    title: 'Full stack',
    description: 'Pós-graduação em desenvolvimento full stack.',
    items: ['Node', 'Python'],
  },
  {
    id: 'ia',
    title: 'IA',
    description: 'Uso IA para prototipar e melhorar meus projetos.',
    items: ['Claude', 'ChatGPT'],
  },
  {
    id: 'tools',
    title: 'Ferramentas',
    description: 'Versionamento e colaboração.',
    items: ['Git', 'GitHub'],
  },
]
