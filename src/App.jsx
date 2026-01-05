import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Header from './components/Header'
import FloatingChat from './components/FloatingChat'

// Import Pages
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import TechStackPage from './pages/TechStackPage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import SocialLinksPage from './pages/SocialLinksPage'
import ContactPage from './pages/ContactPage'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    // Make Lenis globally accessible for navigation
    window.lenis = lenis

    // Connect Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    // Force dark mode as default
    document.documentElement.classList.add('dark')

    // Custom cursor functionality
    const cursor = document.createElement('div')
    const cursorFollower = document.createElement('div')
    cursor.className = 'custom-cursor'
    cursorFollower.className = 'custom-cursor-follower'
    document.body.appendChild(cursor)
    document.body.appendChild(cursorFollower)

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0
    let followerX = 0
    let followerY = 0

    const updateCursor = () => {
      cursorX += (mouseX - cursorX) * 0.9
      cursorY += (mouseY - cursorY) * 0.9
      followerX += (mouseX - followerX) * 0.1
      followerY += (mouseY - followerY) * 0.1

      cursor.style.transform = `translate(${cursorX - 10}px, ${cursorY - 10}px)`
      cursorFollower.style.transform = `translate(${followerX - 20}px, ${followerY - 20}px)`

      requestAnimationFrame(updateCursor)
    }

    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const handleMouseEnter = () => {
      document.body.classList.add('cursor-hover')
    }

    const handleMouseLeave = () => {
      document.body.classList.remove('cursor-hover')
    }

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove)
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, [role="button"], input, textarea, select')
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeave)
    })

    updateCursor()

    // Cleanup
    return () => {
      lenis.destroy()
      gsap.ticker.remove()
      document.removeEventListener('mousemove', handleMouseMove)
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
      if (cursor.parentNode) cursor.parentNode.removeChild(cursor)
      if (cursorFollower.parentNode) cursorFollower.parentNode.removeChild(cursorFollower)
    }
  }, [])

  return (
    <Router>
      <div className="min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/techstack" element={<TechStackPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/project/:projectId" element={<ProjectDetailPage />} />
          <Route path="/social" element={<SocialLinksPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <FloatingChat />
      </div>
    </Router>
  )
}

export default App