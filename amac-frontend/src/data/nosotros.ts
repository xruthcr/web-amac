export type ProgramIcon =
  | 'cat'
  | 'house-heart'
  | 'megaphone'
  | 'user-round-cog'
  | 'syringe'
  | 'ham'

export type Program = {
  icon: ProgramIcon
  title: string
}

export type StoryParagraph = {
  text?: string
  prefix?: string
  emphasis?: string
  suffix?: string
}

export type StoryBlock = {
  eyebrow: string
  title: string
  image: 'dog' | 'cat'
  imageAlt: string
  paragraphs: StoryParagraph[]
}

export const heroContent = {
  badge: 'Nosotros',
  title: 'Quiénes somos',
  description:
    'Una asociación civil fundada por personas que creen que el trato hacia los animales refleja el alma de una comunidad.',
}

export const storyContent: StoryBlock[] = [
  {
    eyebrow: 'Misión',
    title: 'Por qué existimos',
    image: 'dog',
    imageAlt: 'Perro rescatado feliz',
    paragraphs: [
      {
        prefix: 'La ',
        emphasis: 'Asociación Mano Amiga para Animales de la Calle, A.C. (AMAC)',
        suffix:
          ' surge de la necesidad de ayudar a los animales en situación de abandono que sufren día a día, no sólo en el centro de nuestra ciudad de Guasave sino también en colonias marginadas y zonas rurales.',
      },
      {
        text: 'Y es que viendo la situación tan lastimosa en que ellos sobreviven y preocupados por el bienestar social de la comunidad se agrupan un gran número de personas jóvenes y adultos de diferentes ocupaciones e incluso niños; para hacer una labor en conjunto y lograr el bienestar de los animales de calle.',
      },
    ],
  },
  {
    eyebrow: 'Nuestro objetivo',
    title: 'Hacia dónde vamos',
    image: 'cat',
    imageAlt: 'Gato rescatado mirando a la cámara',
    paragraphs: [
      {
        text: 'El objetivo no solo es brindar una mano amiga a los animales por el cariño y respeto que nos inspiran sino también proveerles tratamiento médico, alimentación, esterilización y rehabilitación para procurarles así colocarlos en hogares adecuados; a la vez, buscamos concientizar a la población sobre los cuidados, la importancia de tener una mascota y la responsabilidad que ello implica',
      },
    ],
  },
]

export const programsContent = {
  eyebrow: 'PROGRAMAS DE TRABAJO',
  title: 'Lo que hacemos',
  programs: [
    { icon: 'cat', title: 'Rescate de animales' },
    { icon: 'house-heart', title: 'Hogares temporales' },
    { icon: 'megaphone', title: 'Difusión (adopción, esterilización, vacunación)' },
    { icon: 'user-round-cog', title: 'Concientización' },
    { icon: 'syringe', title: 'Programa de esterilización y tenencia responsable' },
    { icon: 'ham', title: 'Recaudación de alimento' },
  ] satisfies Program[],
}

export const leadershipContent = {
  eyebrow: 'Liderazgo',
  title: 'Quien nos guía',
  avatar: '🐾',
  role: 'Presidente',
  name: 'Lic. Ma. Del Pilar González Cázarez',
  description:
    'Fundadora y presidenta de AMAC, lleva más de 12 años dedicada al rescate y protección de animales en situación de calle en Guasave, Sinaloa. Su compromiso y liderazgo son el corazón de nuestra asociación.',
}
