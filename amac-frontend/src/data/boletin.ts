export type ArticleStep = {
  number: string
  text: string
}

export type ArticleDetailSection = {
  title: string
  text: string
}

export type ArticleDetails = {
  sections: ArticleDetailSection[]
  callout: {
    label: string
    text: string
  }
  disclaimer: string
}

export type Article = {
  number: string
  category: string
  readTime: string
  title: string
  summary: string
  steps: ArticleStep[]
  actionLabel: string
  closeLabel: string
  details: ArticleDetails
  tone: 'orange' | 'navy'
}

const disclaimer =
  'Esta información es orientativa y no sustituye una evaluación veterinaria.'

const safetyTip =
  'Conocer el comportamiento habitual de tu animal facilita detectar cambios. No mediques por tu cuenta y conserva el contacto de una clínica veterinaria para emergencias.'

export const heroContent = {
  badge: 'Boletín AMAC',
  title: 'Información que también salva vidas',
  description:
    'Prevención, bienestar y alertas para tomar mejores decisiones por los animales de nuestra comunidad.',
}

export const introContent = {
  eyebrow: 'Edición actual',
  title: 'Temas importantes',
  description:
    'Contenido informativo general. Ante síntomas o una emergencia, consulta a un médico veterinario.',
}

export const articles: Article[] = [
  {
    number: '01',
    category: 'Alerta sanitaria',
    readTime: '6 min de lectura',
    title: 'Gusano barrenador: cómo reconocerlo y actuar a tiempo',
    summary:
      'La miasis por gusano barrenador puede avanzar rápidamente. Revisar heridas y buscar atención veterinaria inmediata protege a tu animal y ayuda a prevenir nuevos casos.',
    steps: [
      {
        number: '01',
        text: 'Revisa diariamente heridas, ombligos de recién nacidos y zonas húmedas del pelaje.',
      },
      {
        number: '02',
        text: 'Busca atención veterinaria ante larvas, mal olor, secreción o una herida que crece.',
      },
      {
        number: '03',
        text: 'No extraigas ni trates las larvas con remedios caseros: la lesión necesita limpieza profesional.',
      },
    ],
    actionLabel: 'Leer información completa',
    closeLabel: 'Cerrar información',
    details: {
      sections: [
        {
          title: '¿Qué es y cómo se presenta?',
          text: 'El gusano barrenador es la larva de una mosca que deposita sus huevos en heridas abiertas o mucosas. Las larvas se alimentan de tejido vivo, por lo que la lesión puede hacerse más profunda en poco tiempo y causar dolor, infección y debilidad.',
        },
        {
          title: 'Animales con mayor riesgo',
          text: 'Perros y gatos con heridas recientes, problemas de movilidad o pelaje húmedo requieren vigilancia especial. También hay que revisar con atención a animales recién nacidos, adultos mayores y aquellos que pasan tiempo al aire libre.',
        },
        {
          title: 'Prevención cotidiana',
          text: 'Mantén las heridas limpias y cubiertas según la indicación veterinaria, conserva secos los espacios de descanso y controla la presencia de moscas. Después de cada paseo, revisa patas, orejas, cuello y cualquier zona con una lesión previa.',
        },
      ],
      callout: {
        label: 'Cuándo actuar',
        text: 'Si observas larvas o una herida con mal olor, aísla al animal de las moscas y acude a una clínica veterinaria el mismo día.',
      },
      disclaimer,
    },
    tone: 'orange',
  },
  {
    number: '02',
    category: 'Salud preventiva',
    readTime: '5 min de lectura',
    title: 'ITS en perros: prevención, señales y revisión veterinaria',
    summary:
      'Algunas infecciones pueden transmitirse durante el apareamiento o por contacto directo. La esterilización, la supervisión y las revisiones son herramientas clave de prevención.',
    steps: [
      {
        number: '01',
        text: 'Consulta si notas secreciones, inflamación, sangrado inusual, lesiones o molestias al orinar.',
      },
      {
        number: '02',
        text: 'Evita la reproducción sin valoración veterinaria y pruebas recomendadas para ambos animales.',
      },
      {
        number: '03',
        text: 'La esterilización reduce riesgos reproductivos y ayuda a prevenir camadas no planeadas.',
      },
    ],
    actionLabel: 'Leer información completa',
    closeLabel: 'Cerrar información',
    details: {
      sections: [
        {
          title: 'Señales a observar',
          text: 'Consulta si notas secreciones, inflamación, sangrado inusual, lesiones o molestias al orinar.',
        },
        {
          title: 'Valoración veterinaria',
          text: 'Evita la reproducción sin valoración veterinaria y pruebas recomendadas para ambos animales.',
        },
        {
          title: 'Prevención',
          text: 'La esterilización reduce riesgos reproductivos y ayuda a prevenir camadas no planeadas.',
        },
      ],
      callout: {
        label: 'Una regla sencilla',
        text: safetyTip,
      },
      disclaimer,
    },
    tone: 'navy',
  },
]

export const tipContent = {
  eyebrow: 'Una regla sencilla',
  title: 'Observar, prevenir y consultar',
  description: safetyTip,
}
