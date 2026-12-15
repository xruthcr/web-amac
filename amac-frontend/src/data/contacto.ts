export type ContactIconName =
  | 'mail'
  | 'message'
  | 'social'
  | 'location'
  | 'schedule'

export type ContactDetail = {
  id: string
  icon: ContactIconName
  label: string
  value: string
  href?: string
}

export const heroContent = {
  eyebrow: 'Contacto',
  title: 'Contactanos',
}

export const contactContent = {
  description:
    '¿Quieres adoptar, ser voluntario, hacer una donación o simplemente saber más sobre nuestro trabajo? Estamos aquí.',
  details: [
    {
      id: 'correo',
      icon: 'mail',
      label: 'Correo general',
      value: 'amacgsv@gmail.com',
      href: 'mailto:amacgsv@gmail.com',
    },
    {
      id: 'instagram',
      icon: 'message',
      label: 'Instagram',
      value: 'amac_ac_guasave',
    },
    {
      id: 'redes',
      icon: 'social',
      label: 'Facebook',
      value: '@Amac AC gsv',
    },
    {
      id: 'ubicacion',
      icon: 'location',
      label: 'Ubicación',
      value: 'Guasave, Sinaloa, México',
    },
  ] satisfies ContactDetail[],
}
