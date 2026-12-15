import catIcon from '../../../assets/nosotros/icons/cat.svg'
import hamIcon from '../../../assets/nosotros/icons/ham.svg'
import houseHeartIcon from '../../../assets/nosotros/icons/house-heart.svg'
import megaphoneIcon from '../../../assets/nosotros/icons/megaphone.svg'
import syringeIcon from '../../../assets/nosotros/icons/syringe.svg'
import userRoundCogIcon from '../../../assets/nosotros/icons/user-round-cog.svg'
import { Badge } from '../../../components/ui/Badge'
import { programsContent } from '../../../data/nosotros'
import type { ProgramIcon } from '../../../data/nosotros'
import './Programs.css'

const icons: Record<ProgramIcon, string> = {
  cat: catIcon,
  ham: hamIcon,
  'house-heart': houseHeartIcon,
  megaphone: megaphoneIcon,
  syringe: syringeIcon,
  'user-round-cog': userRoundCogIcon,
}

export function Programs() {
  return (
    <section
      className="nosotros-programs"
      aria-labelledby="nosotros-programs-title"
    >
      <div className="container nosotros-programs__container">
        <header className="nosotros-programs__header">
          <Badge>{programsContent.eyebrow}</Badge>
          <h2 className="nosotros-programs__title" id="nosotros-programs-title">
            {programsContent.title}
          </h2>
        </header>

        <ul className="nosotros-programs__grid">
          {programsContent.programs.map((program) => (
            <li className="nosotros-programs__item" key={program.title}>
              <img
                className="nosotros-programs__icon"
                src={icons[program.icon]}
                alt=""
                aria-hidden="true"
                width="60"
                height="60"
                loading="lazy"
              />
              <h3 className="nosotros-programs__item-title">{program.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
