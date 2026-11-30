import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Activities } from './components/Activities'
import { Join } from './components/Join'
import './Voluntariado.css'

export function Voluntariado() {
  return (
    <div className="voluntariado" id="voluntariado-page">
      <Hero />
      <HowItWorks />
      <Activities />
      <Join />
    </div>
  )
}
