import { heroContent } from '../../../data/voluntariado'
import './Hero.css'

export function Hero() {
  return (
    <section className="voluntariado-hero" aria-labelledby="voluntariado-title">
      <div className="voluntariado-hero__container">
        <span className="voluntariado-hero__eyebrow">
          {heroContent.eyebrow}
        </span>
        <h1 className="voluntariado-hero__title" id="voluntariado-title">
          {heroContent.title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <p className="voluntariado-hero__description">
          {heroContent.description}
        </p>
      </div>
    </section>
  )
}
