
import { useState } from 'react'
import Hero from './components/HeroSection'
import Navbar from './components/Navbar'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './App.css'

function App() {
  const [entered, setEntered] = useState(false)

  return (
    <>
      {!entered ? (
        <Hero onEnter={() => setEntered(true)} />
      ) : (
        <div className="portfolio">
          <Navbar />

          <main>
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
        </div>
      )}
    </>
  )
}

export default App
