import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const TechStack = () => {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)
  const centerPieceRef = useRef(null)

  const techIcons = [
    { icon: "html", label: "HTML5", category: "frontend" },
    { icon: "css", label: "CSS3", category: "frontend" },
    { icon: "javascript", label: "JavaScript", category: "frontend" },
    { icon: "data_object", label: "React.js", category: "frontend" },
    { icon: "palette", label: "Tailwind CSS", category: "frontend" },
    { icon: "terminal", label: "Node.js", category: "backend" },
    { icon: "api", label: "Express.js", category: "backend" },
    { icon: "database", label: "MongoDB", category: "backend" },
    { icon: "code_blocks", label: "Git", category: "tools" },
    { icon: "hub", label: "GitHub", category: "tools" },
    { icon: "cloud", label: "Vercel", category: "deployment" },
    { icon: "public", label: "Netlify", category: "deployment" },
    { icon: "deployed_code", label: "REST APIs", category: "backend" },
    { icon: "layers", label: "Full Stack", category: "specialty" },
    { icon: "settings_ethernet", label: "MERN Stack", category: "specialty" },
    { icon: "security", label: "Authentication", category: "backend" },
    { icon: "dns", label: "Responsive Design", category: "frontend" },
    { icon: "bolt", label: "Performance", category: "optimization" }
  ]

  useEffect(() => {
    const section = sectionRef.current
    const grid = gridRef.current
    const centerPiece = centerPieceRef.current

    // Parallax effect for section
    gsap.to(section, {
      yPercent: -10,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    })

    // Tech icons stagger animation
    gsap.fromTo(grid.children,
      { scale: 0, opacity: 0, rotation: -180 },
      {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 0.6,
        stagger: {
          amount: 1.5,
          from: "center",
          grid: [6, 3]
        },
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: grid,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Center piece animation
    gsap.fromTo(centerPiece,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: {
          trigger: centerPiece,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Floating animation for center piece
    gsap.to(centerPiece.querySelector('.center-icon'), {
      y: -10,
      duration: 2,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true
    })

    // Continuous rotation for center piece
    gsap.to(centerPiece.querySelector('.center-icon'), {
      rotation: 360,
      duration: 20,
      ease: "none",
      repeat: -1
    })

    // Hover animations for tech icons
    Array.from(grid.children).forEach((icon, index) => {
      const handleMouseEnter = () => {
        gsap.to(icon, { 
          scale: 1.2, 
          rotation: 10,
          duration: 0.3, 
          ease: "power2.out" 
        })
        gsap.to(icon.querySelector('span'), { 
          color: '#3b82f6',
          duration: 0.3 
        })
      }

      const handleMouseLeave = () => {
        gsap.to(icon, { 
          scale: 1, 
          rotation: 0,
          duration: 0.3, 
          ease: "power2.out" 
        })
        gsap.to(icon.querySelector('span'), { 
          color: '',
          duration: 0.3 
        })
      }

      icon.addEventListener('mouseenter', handleMouseEnter)
      icon.addEventListener('mouseleave', handleMouseLeave)
    })

    return () => {
      Array.from(grid.children).forEach(icon => {
        icon.removeEventListener('mouseenter', () => {})
        icon.removeEventListener('mouseleave', () => {})
      })
    }
  }, [])

  return (
    <section ref={sectionRef} id="techstack" className="max-w-6xl mx-auto px-6 space-y-8">
      {/* Section Header */}
      <div className="flex items-center gap-4">
        <div className="h-[1px] bg-gray-300 dark:bg-gray-800 flex-1"></div>
        <h2 className="text-xs uppercase tracking-widest text-gray-500">Tech Stack</h2>
        <div className="h-[1px] bg-gray-300 dark:bg-gray-800 flex-1"></div>
      </div>

      {/* Tech Icons Grid */}
      <div ref={gridRef} className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-4 justify-items-center">
        {techIcons.map((tech, index) => (
          <div 
            key={index}
            className="group flex flex-col items-center gap-2 p-3 bg-surface-dark/5 dark:bg-surface-dark rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary transition-all duration-300 cursor-pointer hover:shadow-glow min-w-[80px]"
            title={tech.label}
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg text-gray-500 group-hover:text-primary transition-colors duration-300">
                {tech.icon}
              </span>
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-400 group-hover:text-primary transition-colors duration-300 text-center font-medium">
              {tech.label}
            </span>
            <div className={`w-2 h-2 rounded-full opacity-60 ${
              tech.category === 'frontend' ? 'bg-blue-500' :
              tech.category === 'backend' ? 'bg-green-500' :
              tech.category === 'tools' ? 'bg-purple-500' :
              tech.category === 'deployment' ? 'bg-orange-500' :
              tech.category === 'specialty' ? 'bg-red-500' :
              'bg-yellow-500'
            }`}></div>
          </div>
        ))}
      </div>

      {/* Tech Categories Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-8 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-gray-600 dark:text-gray-400">Frontend</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-gray-600 dark:text-gray-400">Backend</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
          <span className="text-gray-600 dark:text-gray-400">Tools</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
          <span className="text-gray-600 dark:text-gray-400">Deployment</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span className="text-gray-600 dark:text-gray-400">Specialty</span>
        </div>
      </div>

      {/* Center Piece */}
      <div ref={centerPieceRef} className="relative py-8">
        {/* Background glow */}
        <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full z-0"></div>
        
        <div className="relative z-10 border border-gray-200 dark:border-gray-800 bg-white/5 dark:bg-black/40 glass-morphism rounded-lg p-6 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-8 w-full">
            {/* Left decorative lines */}
            <div className="col-span-1 border-r border-gray-700 flex flex-col justify-center space-y-2 opacity-50">
              <div className="h-1 w-full bg-gray-700 rounded-full animate-pulse"></div>
              <div className="h-1 w-2/3 bg-gray-700 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="h-1 w-3/4 bg-gray-700 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Center icon */}
            <div className="col-span-1 flex items-center justify-center">
              <div className="center-icon w-16 h-16 rounded-full border-2 border-primary shadow-glow flex items-center justify-center hover:shadow-glow-strong transition-all duration-300">
                <span className="material-symbols-outlined text-primary text-3xl">
                  code
                </span>
              </div>
            </div>

            {/* Right decorative lines */}
            <div className="col-span-1 border-l border-gray-700 flex flex-col justify-center items-end space-y-2 opacity-50">
              <div className="h-1 w-full bg-gray-700 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="h-1 w-1/2 bg-gray-700 rounded-full animate-pulse" style={{ animationDelay: '0.7s' }}></div>
              <div className="h-1 w-2/3 bg-gray-700 rounded-full animate-pulse" style={{ animationDelay: '1.2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechStack