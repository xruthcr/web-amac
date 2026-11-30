import { contactHref } from '../../../data/home'
import { joinContent } from '../../../data/voluntariado'
import './Join.css'

export function Join() {
  return (
    <section className="voluntariado-join" aria-labelledby="voluntariado-join-title">
      <div className="voluntariado-join__container">
        <h2 className="voluntariado-join__title" id="voluntariado-join-title">
          {joinContent.title}
        </h2>
        <p className="voluntariado-join__description">
          {joinContent.description}
        </p>
        <a className="voluntariado-join__link" href={contactHref}>
          {joinContent.actionLabel}
        </a>
      </div>
    </section>
  )
}
