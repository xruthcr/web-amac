import { heroContent } from '../../../data/historias'
import './Hero.css'

export function Hero() {
  return (
    <section className="historias-hero" aria-labelledby="historias-title">
      <div className="historias-hero__container">
        <div className="historias-hero__content">
          <span className="historias-hero__eyebrow">
            {heroContent.eyebrow}
          </span>
          <h1 className="historias-hero__title" id="historias-title">
            {heroContent.title}
          </h1>
          <p className="historias-hero__description">
            {heroContent.description}
          </p>
        </div>

        <div className="historias-hero__media">
          <img
            src={heroContent.image.src}
            alt={heroContent.image.alt}
            loading="eager"
          />
        </div>
      </div>
    </section>
  )
}
