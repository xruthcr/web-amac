import { Hero } from './components/Hero'
import { Impact } from './components/Impact'
import { Leadership } from './components/Leadership'
import { Programs } from './components/Programs'
import { Story } from './components/Story'
import './Nosotros.css'

export function Nosotros() {
  return (
    <div className="nosotros" id="nosotros">
      <Hero />
      <Story />
      <Programs />
      <Impact />
      <Leadership />
    </div>
  )
}
