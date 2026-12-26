import { useEffect } from 'react'
import { Intro } from './components/Intro'
import { Navigation } from './components/Navigation'
import { Opening } from './sections/Opening'
import { Career } from './sections/Career'
import { Work } from './sections/Work'
import { Stack } from './sections/Stack'
import { Contact } from './sections/Contact'

export function App() {
  useEffect(() => {
    const originalTitle = document.title
    function updateTitle() {
      document.title = document.hidden ? 'Come back! 🥺' : originalTitle
    }

    updateTitle()
    document.addEventListener('visibilitychange', updateTitle)
    return () => {
      document.removeEventListener('visibilitychange', updateTitle)
      document.title = originalTitle
    }
  }, [])

  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return (
    <>
      <Intro />
      <Navigation />
      <main>
        <Opening />
        <Career />
        <Work />
        <Stack />
      </main>
      <Contact />
    </>
  )
}
