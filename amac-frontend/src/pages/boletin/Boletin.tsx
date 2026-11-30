import { Hero } from './components/Hero'
import { Topics } from './components/Topics'
import './Boletin.css'

export function Boletin() {
  return (
    <div className="boletin" id="boletin-page">
      <Hero />
      <Topics />
    </div>
  )
}
