import { ContactDetails } from './components/ContactDetails'
import { Hero } from './components/Hero'
import './Contacto.css'

export function Contacto() {
  return (
    <div className="contacto" id="contacto-page">
      <Hero />
      <ContactDetails />
    </div>
  )
}
