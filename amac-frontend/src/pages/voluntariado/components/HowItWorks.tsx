import { howItWorksContent } from '../../../data/voluntariado'
import './HowItWorks.css'

export function HowItWorks() {
  return (
    <section
      className="voluntariado-steps"
      aria-labelledby="voluntariado-steps-title"
    >
      <div className="voluntariado-steps__container">
        <span className="voluntariado-steps__eyebrow">
          {howItWorksContent.eyebrow}
        </span>
        <h2 className="voluntariado-steps__title" id="voluntariado-steps-title">
          {howItWorksContent.title}
        </h2>

        <ol className="voluntariado-steps__list">
          {howItWorksContent.steps.map((step) => (
            <li className="voluntariado-steps__item" key={step.number}>
              <span className="voluntariado-steps__number" aria-hidden="true">
                {step.number}
              </span>
              <div className="voluntariado-steps__body">
                <h3 className="voluntariado-steps__step-title">
                  {step.title}
                </h3>
                <p className="voluntariado-steps__description">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
