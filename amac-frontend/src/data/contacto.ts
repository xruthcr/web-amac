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
      value: 'contacto@amac.org.mx',
      href: 'mailto:contacto@amac.org.mx',
    },
    {
      id: 'whatsapp',
      icon: 'message',
      label: 'WhatsApp',
      value: '+52 55 1234 5678',
    },
    {
      id: 'redes',
      icon: 'social',
      label: 'Redes sociales',
      value: '@Amac AC gsv',
    },
    {
      id: 'ubicacion',
      icon: 'location',
      label: 'Ubicación',
      value: 'Guasave, Sinaloa, México',
    },
    {
      id: 'horario',
      icon: 'schedule',
      label: 'Horario de atención',
      value: 'Lun – Vie · 9:00 – 17:00',
    },
  ] satisfies ContactDetail[],
}
