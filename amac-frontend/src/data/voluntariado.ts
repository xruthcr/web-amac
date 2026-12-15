export type VolunteerStep = {
  number: string
  title: string
  description: string
}

export type VolunteerActivity = {
  id: string
  label: string
}

export const heroContent = {
  eyebrow: 'Voluntariado',
  title: ['Sé parte', 'del cambio'],
  description:
    'Cada mano que se suma multiplica el impacto. Únete a nuestra red de voluntarios y ayuda a transformar la vida de los animales.',
}

export const howItWorksContent = {
  eyebrow: 'Cómo funciona',
  title: 'Tres pasos para empezar',
  steps: [
    {
      number: '01',
      title: 'Regístrate',
      description:
        'Llena el formulario de inscripción con tus datos y disponibilidad. No se necesita experiencia previa.',
    },
    {
      number: '02',
      title: 'Orientación',
      description:
        'Asiste a nuestra sesión de bienvenida donde conocerás al equipo, las instalaciones y el protocolo de manejo animal.',
    },
    {
      number: '03',
      title: 'Comienza a ayudar',
      description:
        'Elige las actividades que más se adapten a ti: paseos, socialización, eventos de adopción, o apoyo en redes sociales.',
    },
  ] satisfies VolunteerStep[],
}

export const activitiesContent = {
  title: '¿Qué puedes hacer?',
  activities: [
    { id: 'paseos', label: 'Paseos y socialización' },
    { id: 'foster', label: 'Hogar temporal (Foster)' },
    { id: 'fotografia', label: 'Fotografía de animales' },
    { id: 'redes', label: 'Gestión de redes sociales' },
    { id: 'transporte', label: 'Transporte y rescates' },
    { id: 'eventos', label: 'Eventos de adopción' },
  ] satisfies VolunteerActivity[],
}

export const joinContent = {
  title: '¿Listo para unirte?',
  description: 'Escríbenos y con gusto te enviamos la información para comenzar.',
  actionLabel: 'Contactar',
}
