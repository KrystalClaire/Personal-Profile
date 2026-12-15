import { useState } from 'react'
import Background from './components/Background'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Repos from './components/Repos'
import Contact from './components/Contact'
import Footer from './components/Footer'
import useTheme from './hooks/useTheme'
import useSectionFade from './hooks/useSectionFade'
export default function App() {
  const [dark, setDark] = useTheme()
  const [entered, setEntered] = useState(false)
  useSectionFade(entered)

  if (!entered) {
    return (
      <>
        <Cursor onDark />
        <Loader onEnter={() => setEntered(true)} />
      </>
    )
  }

  return (
    <>
      <Cursor />
      <Background adaptive />
      <Navbar dark={dark} onToggle={() => setDark(!dark)} />
      <main className="page-enter">
        <Hero /><About /><Projects /><Repos /><Contact />
      </main>
      <Footer />
    </>
  )
}