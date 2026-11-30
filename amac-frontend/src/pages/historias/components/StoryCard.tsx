import { RescueMedia } from '../../../components/ui/RescueMedia'
import type { RescueStory } from '../../../data/historias'
import './StoryCard.css'

type StoryCardProps = {
  story: RescueStory
  beforeLabel: string
  afterLabel: string
}

export function StoryCard({ story, beforeLabel, afterLabel }: StoryCardProps) {
  const titleId = `historias-story-${story.id}`

  const media = (
    <div className="historias-story__media">
      <RescueMedia
        before={story.before}
        after={story.after}
        beforeLabel={beforeLabel}
        afterLabel={afterLabel}
        compact={story.compactMedia}
      />
    </div>
  )

  const content = (
    <div className="historias-story__content">
      <span className="historias-story__eyebrow">{story.eyebrow}</span>
      <h3 className="historias-story__name" id={titleId}>
        {story.name}
      </h3>
      <p className="historias-story__headline">{story.headline}</p>
      <p className="historias-story__description">{story.description}</p>
      <span className="historias-story__duration">{story.duration}</span>
    </div>
  )

  return (
    <article
      className={[
        'historias-story',
        story.reversed ? 'historias-story--reversed' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-labelledby={titleId}
    >
      {story.reversed ? content : media}
      {story.reversed ? media : content}
    </article>
  )
}
