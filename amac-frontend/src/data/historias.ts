import adoptionDog from '../assets/adoption-dog.png'
import dogRescued from '../assets/nosotros/dog-rescued.png'
import editorialRescue from '../assets/editorial-rescue.png'
import heroDog from '../assets/hero-dog.png'
import volunteerFoster from '../assets/volunteer-foster.png'
import volunteers from '../assets/volunteers.png'
import catRescued from '../assets/nosotros/cat-rescued.png'

export type RescueImageAsset = {
  src: string
  alt: string
}

export type RescueStory = {
  id: string
  eyebrow: string
  name: string
  headline: string
  description: string
  duration: string
  before: RescueImageAsset
  after: RescueImageAsset
  reversed: boolean
  compactMedia: boolean
}

export const heroContent = {
  eyebrow: 'Historias de rescates',
  title: 'El antes cambia. El amor permanece.',
  description:
    'Detrás de cada recuperación hay atención veterinaria, paciencia y una red de personas que decidió no mirar hacia otro lado.',
  image: {
    src: heroDog,
    alt: 'Perro rescatado descansando tras recibir cuidados',
  },
}

export const storiesIntro = {
  eyebrow: 'Antes y después',
  title: 'Vidas transformadas',
  description:
    'La recuperación no sucede de un día para otro. Cada historia está hecha de revisiones, alimento, descanso, socialización y seguimiento responsable.',
  beforeLabel: 'Antes',
  afterLabel: 'Después',
}

export const stories: RescueStory[] = [
  {
    id: 'luna',
    eyebrow: 'Recuperación integral',
    name: 'Luna',
    headline: 'De la incertidumbre a un hogar',
    description:
      'Llegó con miedo al contacto y necesitaba atención médica, alimento constante y un espacio tranquilo. Con paciencia comenzó a confiar, recuperó energía y encontró una familia dispuesta a acompañar su proceso.',
    duration: '8 semanas de recuperación',
    before: {
      src: editorialRescue,
      alt: 'Luna al inicio de su recuperación',
    },
    after: {
      src: dogRescued,
      alt: 'Luna después de recibir cuidados',
    },
    reversed: false,
    compactMedia: false,
  },
  {
    id: 'menta',
    eyebrow: 'Socialización y cuidados',
    name: 'Menta',
    headline: 'Volver a confiar',
    description:
      'Fue encontrada escondida y con poca interacción humana. Su hogar temporal respetó sus tiempos, siguió su tratamiento y transformó los pequeños avances diarios en una nueva oportunidad.',
    duration: '6 semanas en hogar temporal',
    before: {
      src: catRescued,
      alt: 'Menta al inicio de su recuperación',
    },
    after: {
      src: volunteerFoster,
      alt: 'Menta después de recibir cuidados',
    },
    reversed: true,
    compactMedia: true,
  },
  {
    id: 'bruno',
    eyebrow: 'Atención y adopción responsable',
    name: 'Bruno',
    headline: 'Una segunda oportunidad',
    description:
      'Después del rescate recibió valoración veterinaria y una rutina estable. Los paseos y el acompañamiento de voluntarios le ayudaron a recuperar seguridad hasta estar listo para una adopción responsable.',
    duration: '10 semanas de acompañamiento',
    before: {
      src: volunteers,
      alt: 'Bruno al inicio de su recuperación',
    },
    after: {
      src: adoptionDog,
      alt: 'Bruno después de recibir cuidados',
    },
    reversed: false,
    compactMedia: false,
  },
]

export const disclaimer =
  'Las fotografías e historias mostradas son ilustrativas de los procesos de rescate. Los casos reales se publicarán con autorización y datos confirmados por AMAC.'

export const supportContent = {
  eyebrow: 'Haz posible la siguiente historia',
  title: 'Un hogar temporal puede cambiarlo todo',
  description:
    'Acompaña a un animal durante su recuperación y ayúdale a prepararse para encontrar una familia definitiva.',
  actionLabel: 'Quiero ayudar',
}
