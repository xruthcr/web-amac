import { PawPrintIcon } from '../../../components/ui/Icons'
import { activitiesContent } from '../../../data/voluntariado'
import './Activities.css'

export function Activities() {
  return (
    <section
      className="voluntariado-activities"
      aria-labelledby="voluntariado-activities-title"
    >
      <div className="voluntariado-activities__container">
        <h2
          className="voluntariado-activities__title"
          id="voluntariado-activities-title"
        >
          {activitiesContent.title}
        </h2>

        <ul className="voluntariado-activities__grid">
          {activitiesContent.activities.map((activity) => (
            <li className="voluntariado-activities__item" key={activity.id}>
              <span className="voluntariado-activities__icon">
                <PawPrintIcon />
              </span>
              <span className="voluntariado-activities__label">
                {activity.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
