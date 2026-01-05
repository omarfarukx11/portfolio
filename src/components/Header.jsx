import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useNavigate, useLocation } from 'react-router'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const Header = () => {
  const headerRef = useRef(null)
  const logoRef = useRef(null)
  const navRef = useRef(null)
  const ctaRef = useRef(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // Navigation function
  const navigateToPage = (path) => {
    navigate(path)
  }

  useEffect(() => {
    const header = headerRef.current
    const logo = logoRef.current
    const nav = navRef.current
    const cta = ctaRef.current
    
    // Simplified, smooth entrance animation
    const tl = gsap.timeline({ delay: 0.3 })
    
    // Header container - smooth slide down
    tl.fromTo(header, 
      { 
        y: -80, 
        opacity: 0
      },
      { 
        y: 0, 
        opacity: 1,
        duration: 0.8, 
        ease: "power2.out" 
      }
    )
    
    // Logo - gentle scale in
    .fromTo(logo.children, 
      { 
        scale: 0.8, 
        opacity: 0 
      },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 0.6, 
        stagger: 0.1,
        ease: "power2.out" 
      }, "-=0.4"
    )
    
    // Navigation links - smooth fade in
    .fromTo(nav.children, 
      { 
        y: 20, 
        opacity: 0
      },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.5, 
        stagger: 0.1,
        ease: "power2.out" 
      }, "-=0.4"
    )
    
    // CTA button - gentle scale
    .fromTo(cta, 
      { 
        scale: 0.9, 
        opacity: 0
      },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 0.5, 
        ease: "power2.out" 
      }, "-=0.3"
    )

    // Subtle floating animation for logo
    gsap.to(logo.querySelector('.logo-icon'), {
      y: -3,
      duration: 2,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true
    })

    // Gentle magnetic hover effect for logo
    const handleLogoHover = (e) => {
      const rect = logo.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const deltaX = (e.clientX - centerX) * 0.1
      const deltaY = (e.clientY - centerY) * 0.1
      
      gsap.to(logo.querySelector('.logo-icon'), {
        x: deltaX,
        y: deltaY,
        duration: 0.3,
        ease: "power2.out"
      })
    }

    const handleLogoLeave = () => {
      gsap.to(logo.querySelector('.logo-icon'), {
        x: 0,
        y: 0,
        duration: 0.4,
        ease: "power2.out"
      })
    }

    logo.addEventListener('mousemove', handleLogoHover)
    logo.addEventListener('mouseleave', handleLogoLeave)

    // Smooth scroll-based effects
    ScrollTrigger.create({
      trigger: "body",
      start: "top -50",
      end: "bottom bottom",
      onUpdate: (self) => {
        const scrollY = self.scroll()
        setIsScrolled(scrollY > 50)
      }
    })

    // Simple navigation link hover animations
    const navLinks = nav.querySelectorAll('a')
    navLinks.forEach((link) => {
      const handleHover = () => {
        gsap.to(link, {
          y: -2,
          duration: 0.2,
          ease: "power2.out"
        })
      }
      
      const handleLeave = () => {
        gsap.to(link, {
          y: 0,
          duration: 0.2,
          ease: "power2.out"
        })
      }
      
      link.addEventListener('mouseenter', handleHover)
      link.addEventListener('mouseleave', handleLeave)
    })

    // Smooth CTA button hover animation
    const handleCtaHover = () => {
      gsap.to(cta, {
        scale: 1.02,
        duration: 0.2,
        ease: "power2.out"
      })
    }
    
    const handleCtaLeave = () => {
      gsap.to(cta, {
        scale: 1,
        duration: 0.2,
        ease: "power2.out"
      })
    }
    
    cta.addEventListener('mouseenter', handleCtaHover)
    cta.addEventListener('mouseleave', handleCtaLeave)

    return () => {
      logo.removeEventListener('mousemove', handleLogoHover)
      logo.removeEventListener('mouseleave', handleLogoLeave)
      cta.removeEventListener('mouseenter', handleCtaHover)
      cta.removeEventListener('mouseleave', handleCtaLeave)
      navLinks.forEach(link => {
        link.removeEventListener('mouseenter', () => {})
        link.removeEventListener('mouseleave', () => {})
      })
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <div className="fixed top-4 left-0 right-0 z-50">
      <header 
        ref={headerRef}
        className={`max-w-6xl mx-auto px-6 transition-all duration-500 ${
          isScrolled 
            ? 'backdrop-blur-xl bg-black/10 border border-white/10 shadow-2xl shadow-black/20' 
            : 'backdrop-blur-md bg-black/5 border border-white/5 shadow-lg shadow-black/10'
        } rounded-2xl`}
      >
      {/* Desktop Navigation */}
      <div className="hidden lg:flex px-8 py-3 items-center justify-between">
        {/* Logo Section */}
        <div ref={logoRef} className="flex items-center gap-3">
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
            <div className="logo-icon relative w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-primary/25 overflow-hidden cursor-pointer" onClick={() => navigateToPage('/')}>
              <span className="material-symbols-outlined text-white text-xl font-bold relative z-10">
                hexagon
              </span>
              {/* Animated background particles */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-1 left-1 w-1 h-1 bg-white rounded-full animate-ping"></div>
                <div className="absolute bottom-1 right-1 w-0.5 h-0.5 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
          <div className="cursor-pointer" onClick={() => navigateToPage('/')}>
            <h1 className="text-lg font-display font-bold text-white tracking-tight">
              Omar Faruk
            </h1>
            <p className="text-xs text-gray-400 -mt-1 font-medium tracking-wide">MERN Developer</p>
          </div>
        </div>

        {/* Navigation Menu - Centered */}
        <nav ref={navRef} className="flex items-center gap-8">
          <button 
            onClick={() => navigateToPage('/about')}
            className={`relative text-sm transition-all duration-300 group px-4 py-2 rounded-lg hover:bg-white/10 backdrop-blur-sm font-medium tracking-wide overflow-hidden cursor-pointer ${
              location.pathname === '/about' ? 'text-primary' : 'text-white/70 hover:text-white'
            }`}
          >
            About
            <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-primary transition-all duration-300 ${
              location.pathname === '/about' ? 'w-6' : 'w-0 group-hover:w-6'
            }`}></span>
          </button>
          <button 
            onClick={() => navigateToPage('/techstack')}
            className={`relative text-sm transition-all duration-300 group px-4 py-2 rounded-lg hover:bg-white/10 backdrop-blur-sm font-medium tracking-wide overflow-hidden cursor-pointer ${
              location.pathname === '/techstack' ? 'text-primary' : 'text-white/70 hover:text-white'
            }`}
          >
            Tech Stack
            <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-primary transition-all duration-300 ${
              location.pathname === '/techstack' ? 'w-6' : 'w-0 group-hover:w-6'
            }`}></span>
          </button>
          <button 
            onClick={() => navigateToPage('/projects')}
            className={`relative text-sm transition-all duration-300 group px-4 py-2 rounded-lg hover:bg-white/10 backdrop-blur-sm font-medium tracking-wide overflow-hidden cursor-pointer ${
              location.pathname === '/projects' ? 'text-primary' : 'text-white/70 hover:text-white'
            }`}
          >
            Projects
            <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-primary transition-all duration-300 ${
              location.pathname === '/projects' ? 'w-6' : 'w-0 group-hover:w-6'
            }`}></span>
          </button>
          <button 
            onClick={() => navigateToPage('/social')}
            className={`relative text-sm transition-all duration-300 group px-4 py-2 rounded-lg hover:bg-white/10 backdrop-blur-sm font-medium tracking-wide overflow-hidden cursor-pointer ${
              location.pathname === '/social' ? 'text-primary' : 'text-white/70 hover:text-white'
            }`}
          >
            Social
            <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-primary transition-all duration-300 ${
              location.pathname === '/social' ? 'w-6' : 'w-0 group-hover:w-6'
            }`}></span>
          </button>
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center">
          {/* Main CTA */}
          <button 
            ref={ctaRef} 
            onClick={() => navigateToPage('/contact')}
            className="relative group overflow-hidden cursor-pointer"
          >
            <div className="cta-glow absolute inset-0 bg-gradient-to-r from-primary to-blue-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary text-white text-sm font-semibold py-3 px-6 rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40 border-0 overflow-hidden">
              <span className="flex items-center gap-2 relative z-10">
                Let's Talk
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform duration-300">
                  arrow_forward
                </span>
              </span>
              {/* Animated shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </div>
          </button>
        </div>
      </div>

      {/* Tablet Navigation */}
      <div className="hidden md:flex lg:hidden px-6 py-3 items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
            <div className="relative w-9 h-9 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined text-white text-lg font-bold">
                hexagon
              </span>
            </div>
          </div>
          <div>
            <h1 className="text-base font-display font-bold text-white">
              Omar Faruk
            </h1>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex items-center gap-4">
          <button 
            onClick={() => navigateToPage('/about')}
            className={`text-sm transition-all duration-300 relative group px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer ${
              location.pathname === '/about' ? 'text-primary' : 'text-white/70 hover:text-white'
            }`}
          >
            About
          </button>
          <button 
            onClick={() => navigateToPage('/projects')}
            className={`text-sm transition-all duration-300 relative group px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer ${
              location.pathname === '/projects' ? 'text-primary' : 'text-white/70 hover:text-white'
            }`}
          >
            Projects
          </button>
          <button 
            onClick={() => navigateToPage('/social')}
            className={`text-sm transition-all duration-300 relative group px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer ${
              location.pathname === '/social' ? 'text-primary' : 'text-white/70 hover:text-white'
            }`}
          >
            Social
          </button>
        </nav>

        {/* CTA */}
        <button 
          onClick={() => navigateToPage('/contact')}
          className="relative group overflow-hidden cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary text-white text-sm font-semibold py-2.5 px-5 rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:scale-105 border-0">
            Let's Talk
          </div>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex px-4 py-3 items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
            <div className="relative w-8 h-8 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined text-white text-base font-bold">
                hexagon
              </span>
            </div>
          </div>
          <div>
            <h1 className="text-sm font-display font-bold text-white">
              Omar Faruk
            </h1>
          </div>
        </div>

        {/* Mobile CTA */}
        <button 
          onClick={() => navigateToPage('/contact')}
          className="relative group overflow-hidden cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary text-white text-xs font-semibold py-2 px-4 rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:scale-105 border-0">
            Let's Talk
          </div>
        </button>
      </div>
      </header>
    </div>
  )
}

export default Header