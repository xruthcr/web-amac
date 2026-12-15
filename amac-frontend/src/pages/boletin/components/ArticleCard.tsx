import { useState } from 'react'
import { Button } from '../../../components/ui/Button'
import type { Article } from '../../../data/boletin'
import './ArticleCard.css'

type ArticleCardProps = {
  article: Article
}

export function ArticleCard({ article }: ArticleCardProps) {
  const [expanded, setExpanded] = useState(false)
  const titleId = `boletin-article-${article.number}`
  const detailsId = `${titleId}-details`

  return (
    <article
      className={`boletin-article boletin-article--${article.tone}`}
      aria-labelledby={titleId}
    >
      <div className="boletin-article__aside">
        <div className="boletin-article__meta">
          <span className="boletin-article__category">{article.category}</span>
          <span className="boletin-article__number" aria-hidden="true">
            {article.number}
          </span>
        </div>
        <span className="boletin-article__read-time">{article.readTime}</span>
      </div>

      <div className="boletin-article__body">
        <h3 className="boletin-article__title" id={titleId}>
          {article.title}
        </h3>
        <p className="boletin-article__summary">{article.summary}</p>

        <ol className="boletin-article__steps">
          {article.steps.map((step) => (
            <li className="boletin-article__step" key={step.number}>
              <span className="boletin-article__step-number">{step.number}</span>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <Button
          className="boletin-article__action"
          variant="navy"
          size="sm"
          onClick={() => setExpanded((current) => !current)}
          ariaExpanded={expanded}
          ariaControls={detailsId}
        >
          {expanded ? article.closeLabel : article.actionLabel}
          <span
            className={`boletin-article__action-icon${expanded ? ' boletin-article__action-icon--open' : ''}`}
            aria-hidden="true"
          >
            +
          </span>
        </Button>
      </div>

      <div className="boletin-article__details" id={detailsId} hidden={!expanded}>
        <div className="boletin-article__details-grid">
          {article.details.sections.map((section) => (
            <section className="boletin-article__detail" key={section.title}>
              <h4>{section.title}</h4>
              <p>{section.text}</p>
            </section>
          ))}
        </div>

        <div className="boletin-article__callout">
          <span className="boletin-article__callout-label">
            {article.details.callout.label}
          </span>
          <p className="boletin-article__callout-text">
            {article.details.callout.text}
          </p>
          <p className="boletin-article__disclaimer">
            {article.details.disclaimer}
          </p>
        </div>
      </div>
    </article>
  )
}
