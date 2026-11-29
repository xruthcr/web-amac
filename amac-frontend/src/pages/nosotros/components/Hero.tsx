import { Badge } from '../../../components/ui/Badge'
import { heroContent } from '../../../data/nosotros'
import './Hero.css'

export function Hero() {
  return (
    <section className="nosotros-hero" aria-labelledby="nosotros-title">
      <div className="nosotros-hero__inner">
        <Badge>{heroContent.badge}</Badge>
        <h1 className="nosotros-hero__title" id="nosotros-title">
          {heroContent.title}
        </h1>
        <p className="nosotros-hero__description">
          {heroContent.description}
        </p>
      </div>
    </section>
  )
}
