import {
  disclaimer,
  stories,
  storiesIntro,
} from '../../../data/historias'
import { StoryCard } from './StoryCard'
import './Stories.css'

export function Stories() {
  return (
    <section
      className="historias-stories"
      aria-labelledby="historias-stories-title"
    >
      <div className="container">
        <header className="historias-stories__header">
          <div className="historias-stories__heading">
            <span className="historias-stories__eyebrow">
              {storiesIntro.eyebrow}
            </span>
            <h2 className="historias-stories__title" id="historias-stories-title">
              {storiesIntro.title}
            </h2>
          </div>
          <p className="historias-stories__description">
            {storiesIntro.description}
          </p>
        </header>

        <div className="historias-stories__list">
          {stories.map((story) => (
            <StoryCard
              story={story}
              beforeLabel={storiesIntro.beforeLabel}
              afterLabel={storiesIntro.afterLabel}
              key={story.id}
            />
          ))}
        </div>

        <p className="historias-stories__disclaimer">{disclaimer}</p>
      </div>
    </section>
  )
}
