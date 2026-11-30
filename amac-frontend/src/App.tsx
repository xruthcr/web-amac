import { useEffect, useState } from 'react'
import { MainLayout } from './components/layout/MainLayout'
import { Boletin } from './pages/boletin/Boletin'
import { Home } from './pages/home/Home'
import { Nosotros } from './pages/nosotros/Nosotros'

const NOSOTROS_HASH = '#/nosotros'
const BOLETIN_HASH = '#/boletin'

type Route = 'home' | 'nosotros' | 'boletin'

function getRoute(): Route {
  const hash = window.location.hash

  if (hash === NOSOTROS_HASH) return 'nosotros'
  if (hash === BOLETIN_HASH) return 'boletin'
  return 'home'
}

function scrollToHash(hash: string) {
  if (hash.startsWith('#/')) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    return
  }

  const targetId = hash.slice(1)
  if (!targetId) return

  window.requestAnimationFrame(() => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
  })
}

function App() {
  const [route, setRoute] = useState<Route>(getRoute)

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = getRoute()
      setRoute(nextRoute)

      if (nextRoute === route) scrollToHash(window.location.hash)
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [route])

  useEffect(() => {
    scrollToHash(window.location.hash)
  }, [route])

  return (
    <MainLayout>
      {route === 'nosotros' ? (
        <Nosotros />
      ) : route === 'boletin' ? (
        <Boletin />
      ) : (
        <Home />
      )}
    </MainLayout>
  )
}

export default App
