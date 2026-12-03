import { useState, useEffect, useRef } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Footer from './components/Footer'
import Contact from './components/Contact'

function App() {
  const cursorGlowRef = useRef(null)
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = window.localStorage.getItem('theme')
    return savedTheme ? savedTheme === 'dark' : true
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    window.localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    const supportsHover = window.matchMedia('(pointer: fine) and (hover: hover)')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!supportsHover.matches || prefersReducedMotion.matches) {
      return
    }

    const cursorGlow = cursorGlowRef.current
    let animationFrame

    const handlePointerMove = (event) => {
      cancelAnimationFrame(animationFrame)
      animationFrame = requestAnimationFrame(() => {
        cursorGlow.style.transform = `translate3d(${event.clientX - 180}px, ${event.clientY - 180}px, 0)`
        cursorGlow.style.opacity = '1'
      })
    }

    const hideCursorGlow = () => {
      cursorGlow.style.opacity = '0'
    }

    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', hideCursorGlow)

    return () => {
      cancelAnimationFrame(animationFrame)
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', hideCursorGlow)
    }
  }, [])

  return (
    <div>
      <div ref={cursorGlowRef} className="cursor-glow" aria-hidden="true" />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Home/>
      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
