import { heroContent } from '../../../data/contacto'
import './Hero.css'

export function Hero() {
  return (
    <section className="contacto-hero" aria-labelledby="contacto-title">
      <div className="contacto-hero__container">
        <span className="contacto-hero__eyebrow">{heroContent.eyebrow}</span>
        <h1 className="contacto-hero__title" id="contacto-title">
          {heroContent.title}
        </h1>
      </div>
    </section>
  )
}
