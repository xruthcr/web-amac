import { useEffect, useState } from 'react'
import { MainLayout } from './components/layout/MainLayout'
import { Home } from './pages/home/Home'
import { Nosotros } from './pages/nosotros/Nosotros'

const NOSOTROS_HASH = '#/nosotros'

type Route = 'home' | 'nosotros'

function getRoute(): Route {
  return window.location.hash === NOSOTROS_HASH ? 'nosotros' : 'home'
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
    <MainLayout>{route === 'nosotros' ? <Nosotros /> : <Home />}</MainLayout>
  )
}

export default App
