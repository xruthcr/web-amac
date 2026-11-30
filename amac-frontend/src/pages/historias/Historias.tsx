import { Support } from './components/Support'
import { Stories } from './components/Stories'
import { Hero } from './components/Hero'
import './Historias.css'

export function Historias() {
  return (
    <div className="historias" id="historias-page">
      <Hero />
      <Stories />
      <Support />
    </div>
  )
}
