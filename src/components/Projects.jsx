import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useNavigate } from 'react-router'
import { getAllProjects } from '../utils/projectLoader'

gsap.registerPlugin(ScrollTrigger)

const Projects = () => {
  const sectionRef = useRef(null)
  const scrollContainerRef = useRef(null)
  const projectsRef = useRef([])
  const navigate = useNavigate()

  // Get projects from JSON data
  const projects = getAllProjects()

  useEffect(() => {
    const section = sectionRef.current
    const scrollContainer = scrollContainerRef.current

    // Enhanced entrance animation timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    })

    // Section header animation
    tl.fromTo(section.querySelector('h2').parentElement,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    )

    // Enhanced projects entrance animation with more dynamic effects
    tl.fromTo(projectsRef.current,
      { 
        y: 80, 
        opacity: 0, 
        scale: 0.8,
        rotationY: 15
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotationY: 0,
        duration: 1,
        stagger: {
          amount: 0.6,
          from: "start",
          ease: "power2.out"
        },
        ease: "back.out(1.7)"
      }, "-=0.4"
    )

    // Continuous floating animation for project cards
    projectsRef.current.forEach((project, index) => {
      if (project) {
        gsap.to(project, {
          y: -8,
          duration: 2 + (index * 0.3),
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true,
          delay: index * 0.2
        })
      }
    })

    // Enhanced individual project hover animations
    projectsRef.current.forEach((project, index) => {
      if (project) {
        const image = project.querySelector('.project-image')
        const content = project.querySelector('.project-content')
        const icons = project.querySelectorAll('.project-icon')
        const particles = project.querySelectorAll('.floating-particle')
        const techPills = project.querySelectorAll('.tech-pill')
        const button = project.querySelector('.view-details-btn')

        const handleMouseEnter = () => {
          // Main card animation
          gsap.to(project, { 
            y: -15, 
            scale: 1.03,
            rotationY: 2,
            duration: 0.5, 
            ease: "power2.out" 
          })

          // Image zoom and tilt
          gsap.to(image, { 
            scale: 1.15, 
            rotationZ: 1,
            duration: 0.5, 
            ease: "power2.out" 
          })

          // Icons animation
          gsap.to(icons, {
            scale: 1.3,
            rotation: 15,
            y: -3,
            duration: 0.4,
            stagger: 0.1,
            ease: "back.out(1.7)"
          })

          // Particles animation
          gsap.to(particles, {
            scale: 1.5,
            opacity: 0.8,
            rotation: 360,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out"
          })

          // Tech pills animation
          gsap.to(techPills, {
            scale: 1.05,
            y: -2,
            duration: 0.3,
            stagger: 0.05,
            ease: "power2.out"
          })

          // Button animation
          gsap.to(button, {
            scale: 1.05,
            y: -2,
            duration: 0.3,
            ease: "power2.out"
          })

          // Content slide up
          gsap.to(content, {
            y: -5,
            duration: 0.4,
            ease: "power2.out"
          })
        }

        const handleMouseLeave = () => {
          // Reset all animations
          gsap.to(project, { 
            y: -8, // Return to floating position
            scale: 1,
            rotationY: 0,
            duration: 0.5, 
            ease: "power2.out" 
          })

          gsap.to(image, { 
            scale: 1, 
            rotationZ: 0,
            duration: 0.5, 
            ease: "power2.out" 
          })

          gsap.to(icons, {
            scale: 1,
            rotation: 0,
            y: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: "power2.out"
          })

          gsap.to(particles, {
            scale: 1,
            opacity: 0.3,
            rotation: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: "power2.out"
          })

          gsap.to(techPills, {
            scale: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.03,
            ease: "power2.out"
          })

          gsap.to(button, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          })

          gsap.to(content, {
            y: 0,
            duration: 0.4,
            ease: "power2.out"
          })
        }

        project.addEventListener('mouseenter', handleMouseEnter)
        project.addEventListener('mouseleave', handleMouseLeave)
      }
    })

    // Parallax effect for section (subtle)
    gsap.to(section, {
      yPercent: -3,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    })

    return () => {
      projectsRef.current.forEach(project => {
        if (project) {
          project.removeEventListener('mouseenter', () => {})
          project.removeEventListener('mouseleave', () => {})
        }
      })
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const ProjectCard = ({ project, index }) => (
    <div 
      ref={el => projectsRef.current[index] = el}
      className="bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden hover:border-primary dark:hover:border-primary transition-all duration-500 group shadow-lg hover:shadow-2xl hover:shadow-primary/10"
    >
      {/* Project Image */}
      <div className="project-image h-40 bg-gray-200 dark:bg-gray-800/50 relative overflow-hidden">
        {/* Actual Project Image */}
        <img 
          src={project.image} 
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        
        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-tr ${project.gradient} opacity-20 group-hover:opacity-10 transition-opacity duration-700`}></div>
        
        {/* Enhanced floating particles */}
        <div className="absolute inset-0 opacity-30">
          <div className="floating-particle absolute top-4 left-4 w-2 h-2 bg-primary rounded-full animate-ping"></div>
          <div className="floating-particle absolute top-8 right-8 w-1 h-1 bg-primary rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="floating-particle absolute bottom-6 left-8 w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
          <div className="floating-particle absolute top-1/2 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
          <div className="floating-particle absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-primary/70 rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Animated overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

        {/* Project Type Badge */}
        <div className="absolute bottom-2 right-2 bg-black/50 glass-morphism px-2 py-1 rounded text-[10px] text-white backdrop-blur-sm border border-white/10">
          {project.type}
        </div>

        {/* Animated corner accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {/* Project Content */}
      <div className="project-content p-4 space-y-3 relative">
        <div className="flex justify-between items-center">
          <h3 className="font-display font-bold text-lg dark:text-white group-hover:text-primary transition-colors duration-300">
            {project.title}
          </h3>
          <div className="flex gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-icon material-symbols-outlined text-gray-400 hover:text-green-500 text-sm cursor-pointer transition-all duration-300 hover:bg-green-500/10 rounded-full p-1"
              title="Live Demo"
            >
              open_in_new
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-icon material-symbols-outlined text-gray-400 hover:text-primary text-sm cursor-pointer transition-all duration-300 hover:bg-primary/10 rounded-full p-1"
              title="GitHub Repository"
            >
              code
            </a>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed group-hover:text-gray-500 dark:group-hover:text-gray-300 transition-colors duration-300">
          {project.description}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex gap-2 flex-wrap">
          {project.techStack.slice(0, 3).map((tech, techIndex) => (
            <span 
              key={techIndex}
              className="tech-pill text-xs bg-primary/20 text-primary px-2 py-1 rounded-full hover:bg-primary/30 transition-all duration-300 border border-primary/30"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="tech-pill text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300">
              +{project.techStack.length - 3} more
            </span>
          )}
        </div>

        {/* View Details Button */}
        <button
          onClick={() => {
            console.log('Navigating to project:', project.id)
            navigate(`/project/${project.id}`)
          }}
          className="view-details-btn w-full mt-4 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 hover:border-primary/50 text-xs font-semibold py-2 px-4 rounded-lg transition-all duration-300 hover:scale-105 relative overflow-hidden group/btn"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            View Details
            <span className="material-symbols-outlined text-xs group-hover/btn:translate-x-1 transition-transform duration-300">
              arrow_forward
            </span>
          </span>
          <div className="absolute inset-0 bg-primary/10 scale-0 group-hover/btn:scale-100 transition-transform duration-300 rounded-lg"></div>
        </button>

        {/* Subtle background glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
      </div>
    </div>
  )

  return (
    <section ref={sectionRef} id="projects" className="max-w-6xl mx-auto px-6 space-y-8 mb-16">
      {/* Section Header */}
      <div className="flex items-center gap-4">
        <div className="h-[1px] bg-gray-300 dark:bg-gray-800 flex-1"></div>
        <h2 className="text-xs uppercase tracking-widest text-gray-500">Projects</h2>
        <div className="h-[1px] bg-gray-300 dark:bg-gray-800 flex-1"></div>
      </div>

      {/* Projects Grid for larger screens, scroll for mobile */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* Mobile Scroll Container */}
      <div 
        ref={scrollContainerRef}
        className="md:hidden flex overflow-x-auto gap-4 pb-6 -mx-6 px-6 no-scrollbar snap-x snap-mandatory"
        style={{ scrollBehavior: 'smooth' }}
      >
        {projects.map((project, index) => (
          <div key={project.id} className="snap-center shrink-0 w-[280px]">
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>

      {/* Scroll Indicator - only show on mobile */}
      <div className="md:hidden flex justify-center gap-2 mt-4">
        {projects.map((_, index) => (
          <div 
            key={index}
            className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700 hover:bg-primary transition-colors duration-300 cursor-pointer"
          ></div>
        ))}
      </div>
    </section>
  )
}

export default Projects