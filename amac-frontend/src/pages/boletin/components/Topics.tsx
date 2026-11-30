import { articles, introContent, tipContent } from '../../../data/boletin'
import { ArticleCard } from './ArticleCard'
import './Topics.css'

export function Topics() {
  return (
    <section className="boletin-topics" aria-labelledby="boletin-topics-title">
      <div className="container">
        <header className="boletin-topics__header">
          <div className="boletin-topics__heading">
            <span className="boletin-topics__eyebrow">{introContent.eyebrow}</span>
            <h2 className="boletin-topics__title" id="boletin-topics-title">
              {introContent.title}
            </h2>
          </div>
          <p className="boletin-topics__description">
            {introContent.description}
          </p>
        </header>

        <div className="boletin-topics__articles">
          {articles.map((article) => (
            <ArticleCard article={article} key={article.number} />
          ))}
        </div>

        <aside className="boletin-tip" aria-labelledby="boletin-tip-title">
          <div className="boletin-tip__heading">
            <span className="boletin-tip__eyebrow">{tipContent.eyebrow}</span>
            <h2 className="boletin-tip__title" id="boletin-tip-title">
              {tipContent.title}
            </h2>
          </div>
          <p className="boletin-tip__description">{tipContent.description}</p>
        </aside>
      </div>
    </section>
  )
}
