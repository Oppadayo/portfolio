import photo from '../assets/images/paula.jpg'
import sintoniaImg from '../assets/images/projects/sintonia.jpg'
import brasilisImg from '../assets/images/projects/brasilis.jpg'
import estimateImg from '../assets/images/projects/estimatelab.jpg'

export const profile = {
  firstName: 'Paula',
  lastName: 'Correa',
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

// Áreas de atuação e as ferramentas de cada uma.
// Títulos e descrições ficam em i18n/strings.ts, nos dois idiomas.
export const areas = [
  {
    id: 'front' as const,
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'mobile' as const,
    items: ['React Native', 'Expo'],
  },
  {
    id: 'ux' as const,
    items: ['Figma', 'Canva', 'Storybook'],
  },
  {
    id: 'full-stack' as const,
    items: ['Node', 'Python'],
  },
  {
    id: 'ia' as const,
    items: ['Claude', 'ChatGPT'],
  },
  {
    id: 'tools' as const,
    items: ['Git', 'GitHub'],
  },
]

// Projetos no ar. O primeiro é o destaque da seção.
// As imagens são capturas da página inicial de cada site.
// Descrições e etiquetas ficam em i18n/strings.ts.
export const projects = [
  {
    id: 'sintonia' as const,
    name: 'Sintonia',
    url: 'https://sintoniamusicapp.netlify.app/',
    image: sintoniaImg,
  },
  {
    id: 'brasilis' as const,
    name: 'Brasilis.gg',
    url: 'https://brasilisgg.netlify.app/',
    image: brasilisImg,
  },
  {
    id: 'estimatelab' as const,
    name: 'Estimate Lab',
    url: 'https://estimatelab.netlify.app/',
    image: estimateImg,
  },
]
