import { stats } from '../../../data/home'
import './Impact.css'

export function Impact() {
  return (
    <section className="nosotros-impact" aria-label="Nuestro impacto">
      <div className="container">
        <dl className="nosotros-impact__grid">
          {stats.map((stat) => (
            <div className="nosotros-impact__stat" key={stat.label}>
              <dt className="nosotros-impact__value">{stat.value}</dt>
              <dd className="nosotros-impact__label">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
