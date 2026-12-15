import { Badge } from '../../../components/ui/Badge'
import { heroContent } from '../../../data/boletin'
import './Hero.css'

export function Hero() {
  return (
    <section className="boletin-hero" aria-labelledby="boletin-title">
      <div className="boletin-hero__container">
        <div className="boletin-hero__heading">
          <Badge>{heroContent.badge}</Badge>
          <h1 className="boletin-hero__title" id="boletin-title">
            {heroContent.title}
          </h1>
        </div>
        <p className="boletin-hero__description">
          {heroContent.description}
        </p>
      </div>
    </section>
  )
}
