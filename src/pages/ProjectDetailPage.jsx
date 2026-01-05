import { useParams, useNavigate } from 'react-router'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { getProjectById } from '../utils/projectLoader'

const ProjectDetailPage = () => {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  
  // Get project data using the utility function
  const project = getProjectById(projectId)

  useEffect(() => {
    if (!project) {
      navigate('/projects')
      return
    }

    const section = sectionRef.current
    const content = contentRef.current

    // Page entrance animation
    gsap.fromTo(content,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.3
      }
    )

    // Stagger animation for content sections
    gsap.fromTo(content.children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        delay: 0.6
      }
    )
  }, [project, navigate])

  if (!project) {
    return null
  }

  return (
    <div className="bg-gray-900 text-gray-100 font-sans antialiased transition-colors duration-300 tech-grid min-h-screen relative">
      {/* Enhanced background gradients */}
      <div className="fixed top-0 left-0 right-0 h-96 bg-gradient-to-b from-blue-600/20 via-purple-600/10 to-transparent pointer-events-none z-0" />
      <div className="fixed bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-blue-900/20 via-transparent to-transparent pointer-events-none z-0" />
      
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping opacity-20"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-blue-400 rounded-full animate-pulse opacity-30" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce opacity-25" style={{ animationDelay: '1s' }}></div>
      </div>

      <main ref={sectionRef} className="relative z-10 pt-24 pb-12">
        <div ref={contentRef} className="max-w-6xl mx-auto px-6 space-y-12">
          {/* Back Button */}
          <button
            onClick={() => navigate('/projects')}
            className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors duration-300 group"
          >
            <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform duration-300">
              arrow_back
            </span>
            Back to Projects
          </button>

          {/* Project Header */}
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <h1 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
                  {project.fullTitle || project.title}
                </h1>
                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">
                    {project.type}
                  </span>
                  <div className="flex gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors duration-300"
                    >
                      <span className="material-symbols-outlined text-sm">open_in_new</span>
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gray-700/50 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors duration-300"
                    >
                      <span className="material-symbols-outlined text-sm">code</span>
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Image */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-500/20 h-64 lg:h-96">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
            </div>
          </div>

          {/* Project Description */}
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">Project Overview</h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              {project.fullDescription || project.description}
            </p>
          </div>

          {/* Technology Stack */}
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-display font-bold text-white mb-6">Technology Stack</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {(project.fullTechStack || project.techStack).map((tech, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-primary/50 transition-colors duration-300"
                >
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-gray-300 text-sm font-medium">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          {project.features && (
            <div className="glass-card rounded-2xl p-8">
              <h2 className="text-2xl font-display font-bold text-white mb-6">Key Features</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {project.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Challenges */}
          {project.challenges && (
            <div className="glass-card rounded-2xl p-8">
              <h2 className="text-2xl font-display font-bold text-white mb-6">Challenges & Solutions</h2>
              <div className="space-y-4">
                {project.challenges.map((challenge, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-red-500/10 rounded-lg border border-red-500/20">
                    <span className="material-symbols-outlined text-red-400 text-sm mt-1">warning</span>
                    <span className="text-gray-300">{challenge}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Future Improvements */}
          {project.futureImprovements && (
            <div className="glass-card rounded-2xl p-8">
              <h2 className="text-2xl font-display font-bold text-white mb-6">Future Improvements</h2>
              <div className="space-y-4">
                {project.futureImprovements.map((improvement, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                    <span className="material-symbols-outlined text-blue-400 text-sm mt-1">lightbulb</span>
                    <span className="text-gray-300">{improvement}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact CTA */}
          <div className="text-center py-12">
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              Interested in this project?
            </h3>
            <p className="text-gray-400 mb-6">
              Let's discuss how I can help you build something similar
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-primary to-blue-600 text-white px-8 py-4 rounded-full font-semibold tracking-wide shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 hover:scale-105"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ProjectDetailPage