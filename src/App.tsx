import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Mission from './components/Mission'
import Work from './components/Work'
import Document from './components/Document'
import Support from './components/Support'
import Footer from './components/Footer'
import MilestonesReader from './components/MilestonesReader'

const READER_HASH = '#/milestones'

function isReaderHash() {
  return window.location.hash === READER_HASH
}

export default function App() {
  const [showReader, setShowReader] = useState<boolean>(() => isReaderHash())

  useEffect(() => {
    const onHashChange = () => setShowReader(isReaderHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const openReader = () => {
    if (window.location.hash !== READER_HASH) {
      window.location.hash = READER_HASH
    }
    setShowReader(true)
  }

  const closeReader = () => {
    if (window.location.hash === READER_HASH) {
      window.history.pushState(null, '', window.location.pathname + window.location.search)
    }
    setShowReader(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  if (showReader) {
    return (
      <>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <MilestonesReader onBack={closeReader} />
        <Footer />
      </>
    )
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header onOpenReader={openReader} />
      <main id="main">
        <Hero onOpenReader={openReader} />
        <div className="orange-sweep" aria-hidden="true" />
        <Mission />
        <Work />
        <Document onOpenReader={openReader} />
        <div className="support-sweep" aria-hidden="true" />
        <Support />
      </main>
      <Footer />
    </>
  )
}
