import { Button } from '../../../components/ui/Button'
import { volunteerHref } from '../../../data/home'
import { supportContent } from '../../../data/historias'
import './Support.css'

export function Support() {
  return (
    <section className="historias-support" aria-labelledby="historias-support-title">
      <div className="container">
        <div className="historias-support__panel">
          <div className="historias-support__content">
            <span className="historias-support__eyebrow">
              {supportContent.eyebrow}
            </span>
            <h2 className="historias-support__title" id="historias-support-title">
              {supportContent.title}
            </h2>
            <p className="historias-support__description">
              {supportContent.description}
            </p>
          </div>

          <Button
            className="historias-support__action"
            variant="orange"
            href={volunteerHref}
          >
            {supportContent.actionLabel}
          </Button>
        </div>
      </div>
    </section>
  )
}
