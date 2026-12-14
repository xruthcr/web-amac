import { useState } from 'react'
import adoptionImage from '../../../assets/adoption-dog.png'
import editorialRescue from '../../../assets/editorial-rescue.png'
import heroDog from '../../../assets/hero-dog.png'
import catRescued from '../../../assets/nosotros/cat-rescued.png'
import dogRescued from '../../../assets/nosotros/dog-rescued.png'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from '../../../components/ui/Icons'
import { adoptionContent } from '../../../data/home'
import './Adoption.css'

const slides = [
  { src: adoptionImage, alt: adoptionContent.imageAlt },
  {
    src: dogRescued,
    alt: 'Perro rescatado en recuperación',
  },
  {
    src: catRescued,
    alt: 'Gato rescatado en recuperación',
  },
  {
    src: heroDog,
    alt: 'Perro rescatado descansando tras recibir cuidados',
  },
  {
    src: editorialRescue,
    alt: 'Perro rescatado acompañado durante su recuperación',
  },
]

export function Adoption() {
  const [activeIndex, setActiveIndex] = useState(0)

  const goToPrevious = () => {
    setActiveIndex((index) => (index === 0 ? slides.length - 1 : index - 1))
  }

  const goToNext = () => {
    setActiveIndex((index) => (index === slides.length - 1 ? 0 : index + 1))
  }
  return (
    <section
      className="adoption"
      id="adopcion"
      aria-labelledby="adoption-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow={adoptionContent.eyebrow}
          title={adoptionContent.title}
          titleId="adoption-title"
        />

        <figure className="adoption__figure">
          <div className="adoption__carousel">
            <img
              className="adoption__image"
              src={slides[activeIndex].src}
              width="1104"
              height="420"
              alt={slides[activeIndex].alt}
            />

            <button
              className="adoption__arrow adoption__arrow--previous"
              type="button"
              aria-label="Ver imagen anterior"
              onClick={goToPrevious}
            >
              <ChevronLeftIcon />
            </button>

            <button
              className="adoption__arrow adoption__arrow--next"
              type="button"
              aria-label="Ver imagen siguiente"
              onClick={goToNext}
            >
              <ChevronRightIcon />
            </button>

            <div className="adoption__dots" aria-hidden="true">
              {slides.map((slide, index) => (
                <span
                  className={[
                    'adoption__dot',
                    index === activeIndex ? 'is-active' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  key={slide.src}
                />
              ))}
            </div>
          </div>

          <figcaption className="adoption__caption">
            {adoptionContent.caption}
          </figcaption>
        </figure>

        <div className="adoption__requirements">
          <h3 className="adoption__requirements-title">
            {adoptionContent.requirementsTitle}
          </h3>

          <ol className="adoption__grid">
            {adoptionContent.requirements.map((requirement) => (
              <li className="adoption__card" key={requirement.number}>
                <span
                  className="adoption__number"
                  aria-hidden="true"
                >
                  {requirement.number}
                </span>
                <h4 className="adoption__card-title">
                  {requirement.title}
                </h4>
                <p className="adoption__card-description">
                  {requirement.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
