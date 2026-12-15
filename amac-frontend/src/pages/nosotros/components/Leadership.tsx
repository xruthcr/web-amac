import { leadershipContent } from '../../../data/nosotros'
import './Leadership.css'

export function Leadership() {
  return (
    <section
      className="nosotros-leadership"
      aria-labelledby="nosotros-leadership-title"
    >
      <div className="container">
        <header className="nosotros-leadership__header">
          <span className="nosotros-leadership__eyebrow">
            {leadershipContent.eyebrow}
          </span>
          <h2
            className="nosotros-leadership__title"
            id="nosotros-leadership-title"
          >
            {leadershipContent.title}
          </h2>
        </header>

        <article className="nosotros-leadership__card">
          <div className="nosotros-leadership__avatar" aria-hidden="true">
            {leadershipContent.avatar}
          </div>

          <div className="nosotros-leadership__copy">
            <span className="nosotros-leadership__role">
              {leadershipContent.role}
            </span>
            <h3 className="nosotros-leadership__name">
              {leadershipContent.name}
            </h3>
            <p className="nosotros-leadership__description">
              {leadershipContent.description}
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}
