import {
  MailIcon,
  MapPinIcon,
  MessageCircleMoreIcon,
  SquareFunctionIcon,
  WatchIcon,
} from '../../../components/ui/Icons'
import { contactContent } from '../../../data/contacto'
import './ContactDetails.css'

const icons = {
  mail: MailIcon,
  message: MessageCircleMoreIcon,
  social: SquareFunctionIcon,
  location: MapPinIcon,
  schedule: WatchIcon,
}

export function ContactDetails() {
  return (
    <section
      className="contacto-details"
      aria-label="Información de contacto"
    >
      <div className="contacto-details__container">
        <p className="contacto-details__description">
          {contactContent.description}
        </p>

        <ul className="contacto-details__grid">
          {contactContent.details.map((detail) => {
            const Icon = icons[detail.icon]

            return (
              <li className="contacto-details__item" key={detail.id}>
                <span className="contacto-details__icon">
                  <Icon />
                </span>
                <div className="contacto-details__text">
                  <p className="contacto-details__label">{detail.label}</p>
                  {detail.href ? (
                    <a
                      className="contacto-details__value contacto-details__value--link"
                      href={detail.href}
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className="contacto-details__value">{detail.value}</p>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
