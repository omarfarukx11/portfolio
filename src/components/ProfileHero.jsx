import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useNavigate } from 'react-router'
import profileImage from '../assets/profile.js'

gsap.registerPlugin(ScrollTrigger)

const ProfileHero = () => {
  const navigate = useNavigate()
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const contentRef = useRef(null)
  const particlesRef = useRef(null)
  const backgroundRef = useRef(null)

  // Framer Motion scroll-based animations
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Advanced parallax transforms
  const y = useTransform(scrollYProgress, [0, 1], [0, -100])
  const yParticles = useTransform(scrollYProgress, [0, 1], [0, -150])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.02, 0.98])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [1, 1, 0.9, 0.7])

  // Smooth spring animations
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 })
  const smoothScale = useSpring(scale, { stiffness: 100, damping: 30 })

  useEffect(() => {
    const section = sectionRef.current
    const image = imageRef.current
    const content = contentRef.current
    const particles = particlesRef.current
    const background = backgroundRef.current

    // Smooth entrance animation timeline
    const tl = gsap.timeline({ delay: 0.8 })

    // Background animation
    tl.fromTo(background, 
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out" }
    )

    // Particle system animation
    .fromTo(particles.children, 
      { 
        scale: 0, 
        opacity: 0,
        y: () => gsap.utils.random(-50, 50)
      },
      { 
        scale: 1, 
        opacity: 1,
        y: 0,
        duration: 1, 
        stagger: 0.1,
        ease: "power2.out" 
      }, "-=0.8"
    )

    // Image entrance - smooth and professional
    .fromTo(image, 
      { 
        scale: 0.8, 
        opacity: 0
      },
      { 
        scale: 1, 
        opacity: 1,
        duration: 1, 
        ease: "power2.out" 
      }, "-=0.6"
    )

    // Content animation - clean stagger
    .fromTo(content.children, 
      { 
        y: 30, 
        opacity: 0
      },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.6, 
        stagger: 0.1,
        ease: "power2.out" 
      }, "-=0.4"
    )

    // Subtle floating animation for image
    gsap.to(image, {
      y: -10,
      duration: 3,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true
    })

    // Gentle particle animation
    gsap.to(particles.children, {
      y: () => gsap.utils.random(-15, 15),
      x: () => gsap.utils.random(-8, 8),
      duration: () => gsap.utils.random(4, 8),
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true,
      stagger: 0.3
    })

    // Subtle mouse follow effect for image
    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const deltaX = (e.clientX - centerX) * 0.01
      const deltaY = (e.clientY - centerY) * 0.01
      
      gsap.to(image, {
        x: deltaX,
        y: deltaY,
        duration: 0.8,
        ease: "power2.out"
      })
    }

    // Gentle magnetic effect for buttons
    const buttons = content.querySelectorAll('button')
    buttons.forEach(button => {
      const handleButtonHover = () => {
        gsap.to(button, {
          scale: 1.05,
          duration: 0.3,
          ease: "power2.out"
        })
      }
      
      const handleButtonLeave = () => {
        gsap.to(button, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        })
      }
      
      button.addEventListener('mouseenter', handleButtonHover)
      button.addEventListener('mouseleave', handleButtonLeave)
    })

    // Smooth scroll-triggered effects
    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "bottom center",
      onUpdate: (self) => {
        const progress = self.progress
        
        // Subtle background shift
        gsap.to(background, {
          background: `linear-gradient(${45 + progress * 20}deg, rgba(59, 130, 246, ${0.2 + progress * 0.05}) 0%, rgba(75, 85, 99, ${0.1 + progress * 0.03}) 100%)`,
          duration: 0.3
        })
      }
    })

    section.addEventListener('mousemove', handleMouseMove)

    return () => {
      section.removeEventListener('mousemove', handleMouseMove)
      buttons.forEach(button => {
        button.removeEventListener('mouseenter', () => {})
        button.removeEventListener('mouseleave', () => {})
      })
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const imageVariants = {
    hidden: { scale: 0, rotate: -180, opacity: 0 },
    visible: {
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: "backOut",
        delay: 0.5
      }
    }
  }

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    tap: {
      scale: 0.95
    }
  }

  return (
    <motion.section 
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden"
      style={{ y: smoothY }}
    >
      {/* Enhanced Background Elements */}
      <motion.div 
        ref={backgroundRef}
        className="absolute inset-0 bg-gradient-to-br from-gray-900/20 via-gray-800/10 to-transparent"
        style={{ scale: smoothScale, opacity }}
      ></motion.div>
      
      {/* Advanced Animated Particles */}
      <motion.div 
        ref={particlesRef} 
        className="absolute inset-0 pointer-events-none"
        style={{ y: yParticles }}
      >
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-primary rounded-full opacity-60 animate-pulse">
          <div className="absolute inset-0 bg-primary rounded-full animate-ping"></div>
        </div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-gray-400 rounded-full opacity-40 animate-ping">
          <div className="absolute inset-0 bg-gray-400 rounded-full animate-pulse"></div>
        </div>
        <div className="absolute bottom-1/3 left-1/3 w-4 h-4 bg-gray-500 rounded-full opacity-30 animate-bounce">
          <div className="absolute inset-0 bg-gray-500 rounded-full animate-spin"></div>
        </div>
        <div className="absolute top-2/3 right-1/4 w-1.5 h-1.5 bg-gray-300 rounded-full opacity-50 animate-pulse">
          <div className="absolute inset-0 bg-gray-300 rounded-full animate-ping"></div>
        </div>
        {/* Additional floating particles */}
        <div className="absolute top-1/2 left-1/6 w-2 h-2 bg-gray-400 rounded-full opacity-40 animate-bounce"></div>
        <div className="absolute bottom-1/4 right-1/6 w-3 h-3 bg-gray-500 rounded-full opacity-30 animate-pulse"></div>
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Enhanced Profile Image Section */}
        <motion.div 
          className="flex justify-center lg:justify-end"
          style={{ scale: smoothScale }}
        >
          <div className="relative group">
            {/* Multiple Glow Effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-gray-600/30 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-500 animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-500/20 to-gray-400/20 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-300/15 to-gray-500/15 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }}></div>
            
            {/* Enhanced Image Container */}
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl shadow-primary/25 group-hover:border-primary/50 transition-all duration-500 bg-gray-800 relative">
                <img 
                  ref={imageRef}
                  src={profileImage}
                  alt="Omar Faruk - MERN Stack Developer"
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  style={{ 
                    objectPosition: 'center 20%',
                    transform: 'scale(1.1)'
                  }}
                />
                {/* Animated overlay effects */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
              
              {/* Enhanced Status Indicator */}
              <div className="absolute bottom-8 right-8 bg-green-500 w-8 h-8 rounded-full border-4 border-white shadow-lg flex items-center justify-center overflow-hidden">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-75"></div>
              </div>
              
              {/* Floating skill badges */}
              <div className="absolute -top-4 -left-4 bg-primary/90 text-white text-xs px-3 py-1 rounded-full animate-bounce">
                React.js
              </div>
              <div className="absolute -bottom-4 -right-4 bg-gray-600/90 text-white text-xs px-3 py-1 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}>
                Node.js
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enhanced Content Section */}
        <div ref={contentRef} className="text-center lg:text-left space-y-6 mt-20">
          <div className="space-y-4">
            <motion.div 
              className="inline-block px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-primary text-sm font-medium relative overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">👋 Hello, I'm</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-blue-600/30 -translate-x-full hover:translate-x-full transition-transform duration-500"></div>
            </motion.div>
            
            <motion.h1 
              className="text-5xl lg:text-7xl font-display font-bold text-white leading-tight tracking-tight"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Omar Faruk
            </motion.h1>
            
            <div className="space-y-2">
              <motion.h2 
                className="text-2xl lg:text-3xl font-display font-semibold text-primary tracking-wide"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                MERN Stack Developer
              </motion.h2>
              <motion.p 
                className="text-lg text-gray-400 font-medium tracking-wide"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                Full-Stack Web Developer
              </motion.p>
            </div>
          </div>

          <motion.p 
            className="text-gray-300 text-lg leading-relaxed max-w-lg font-light tracking-wide"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            Passionate about creating exceptional digital experiences with modern web technologies. 
            Specialized in MongoDB, Express.js, React.js, and Node.js.
          </motion.p>

          {/* Enhanced Action Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 pt-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            <button 
              onClick={() => navigate('/projects')}
              className="group relative overflow-hidden bg-gradient-to-r from-primary to-gray-600 text-white px-8 py-4 rounded-full font-semibold tracking-wide shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                View My Work
                <motion.span 
                  className="material-symbols-outlined"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  arrow_forward
                </motion.span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </button>
            
            <a
              href="/resume.pdf"
              download="Omar_Faruk_Resume.pdf"
              className="group px-8 py-4 border-2 border-white/20 text-white rounded-full font-semibold tracking-wide hover:border-primary hover:text-primary transition-all duration-300 hover:bg-primary/10 relative overflow-hidden"
            >
              <span className="flex items-center justify-center gap-2 relative z-10">
                Download CV
                <span className="material-symbols-outlined group-hover:translate-y-1 transition-transform duration-300">
                  download
                </span>
              </span>
              <div className="absolute inset-0 bg-primary/10 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full"></div>
            </a>
          </motion.div>

          {/* Enhanced Social Links */}
          <motion.div 
            className="flex justify-center lg:justify-start gap-4 pt-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            {[
              { icon: 'code', label: 'GitHub', color: 'hover:bg-gray-700', url: 'https://github.com/omarfarukx11' },
              { icon: 'work', label: 'LinkedIn', color: 'hover:bg-blue-700', url: 'https://www.linkedin.com/in/omar-farukx57' },
              { icon: 'public', label: 'Facebook', color: 'hover:bg-blue-600', url: 'https://www.facebook.com/share/1ATYMS2odh/' },
              { icon: 'chat', label: 'WhatsApp', color: 'hover:bg-green-600', url: 'https://wa.me/8801616264575' }
            ].map((social, index) => (
              <motion.a 
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-12 h-12 bg-white/10 hover:bg-primary/20 border border-white/20 hover:border-primary rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 relative overflow-hidden group ${social.color}`}
                title={social.label}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.7 + index * 0.1 }}
              >
                <span className="material-symbols-outlined text-lg relative z-10">
                  {social.icon}
                </span>
                <div className="absolute inset-0 bg-primary/20 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full"></div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center relative overflow-hidden">
          <motion.div 
            className="w-1 h-3 bg-primary rounded-full mt-2"
            animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          ></motion.div>
        </div>
      </motion.div>
    </motion.section>
  )
}

export default ProfileHero