import catImage from '../../../assets/nosotros/cat-rescued.png'
import dogImage from '../../../assets/nosotros/dog-rescued.png'
import { Badge } from '../../../components/ui/Badge'
import { storyContent } from '../../../data/nosotros'
import './Story.css'

const images = {
  dog: dogImage,
  cat: catImage,
}

export function Story() {
  return (
    <section className="nosotros-story" aria-label="Nuestra historia">
      <div className="container nosotros-story__container">
        {storyContent.map((block, index) => {
          const titleId = `nosotros-story-title-${index}`

          return (
            <article
              className="nosotros-story__row"
              key={block.title}
              aria-labelledby={titleId}
            >
              <div className="nosotros-story__media">
                <img
                  src={images[block.image]}
                  alt={block.imageAlt}
                  loading="lazy"
                  width="528"
                  height="396"
                />
              </div>

              <div className="nosotros-story__content">
                <Badge>{block.eyebrow}</Badge>
                <h2 className="nosotros-story__title" id={titleId}>
                  {block.title}
                </h2>

                <div className="nosotros-story__copy">
                  {block.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>
                      {paragraph.emphasis ? (
                        <>
                          {paragraph.prefix}
                          <strong>{paragraph.emphasis}</strong>
                          {paragraph.suffix}
                        </>
                      ) : (
                        paragraph.text
                      )}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
