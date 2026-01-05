import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useNavigate } from 'react-router'

const SocialLinks = () => {
  const sectionRef = useRef(null)
  const buttonsRef = useRef([])
  const navigate = useNavigate()

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/omarfarukx11",
      icon: "code",
      color: "bg-gray-800 hover:bg-gray-700 border-gray-600",
      textColor: "text-white",
      isExternal: true
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/omar-farukx57",
      icon: "work",
      color: "bg-blue-600 hover:bg-blue-700 border-blue-500",
      textColor: "text-white",
      isExternal: true
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/share/1ATYMS2odh/",
      icon: "person",
      color: "bg-blue-700 hover:bg-blue-800 border-blue-600",
      textColor: "text-white",
      isExternal: true
    },
    {
      name: "Email",
      url: "/contact",
      icon: "mail",
      color: "bg-red-600 hover:bg-red-700 border-red-500",
      textColor: "text-white",
      isExternal: false
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/8801616264575",
      icon: "phone",
      color: "bg-green-600 hover:bg-green-700 border-green-500",
      textColor: "text-white",
      isExternal: true
    }
  ]

  const handleSocialClick = (social) => {
    if (social.isExternal) {
      window.open(social.url, '_blank', 'noopener,noreferrer')
    } else {
      // Navigate to contact section
      navigate('/contact')
    }
  }

  useEffect(() => {
    const section = sectionRef.current

    // Section entrance animation
    gsap.fromTo(section,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Buttons stagger animation
    gsap.fromTo(buttonsRef.current,
      { y: 30, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Individual button hover animations
    buttonsRef.current.forEach((button) => {
      if (button) {
        const handleMouseEnter = () => {
          gsap.to(button, {
            scale: 1.05,
            y: -3,
            duration: 0.3,
            ease: "power2.out"
          })
        }

        const handleMouseLeave = () => {
          gsap.to(button, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          })
        }

        button.addEventListener('mouseenter', handleMouseEnter)
        button.addEventListener('mouseleave', handleMouseLeave)
      }
    })

    return () => {
      buttonsRef.current.forEach(button => {
        if (button) {
          button.removeEventListener('mouseenter', () => {})
          button.removeEventListener('mouseleave', () => {})
        }
      })
    }
  }, [])

  return (
    <section ref={sectionRef} id="social-links" className="max-w-6xl mx-auto px-6 space-y-8 pb-16">
      {/* Section Header */}
      <div className="flex items-center gap-4">
        <div className="h-[1px] bg-gray-300 dark:bg-gray-800 flex-1"></div>
        <h2 className="text-xs uppercase tracking-widest text-gray-500">Connect With Me</h2>
        <div className="h-[1px] bg-gray-300 dark:bg-gray-800 flex-1"></div>
      </div>

      {/* Social Media Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {socialLinks.map((social, index) => (
          <button
            key={social.name}
            ref={el => buttonsRef.current[index] = el}
            onClick={() => handleSocialClick(social)}
            className={`group relative overflow-hidden ${social.color} ${social.textColor} p-4 rounded-xl border-2 transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer`}
          >
            {/* Background Animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Content */}
            <div className="relative z-10 flex items-center gap-3">
              <div className="flex-shrink-0">
                <span className="material-symbols-outlined text-2xl">
                  {social.icon}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm tracking-wide">
                  {social.name}
                </h3>
                <p className="text-xs opacity-80 truncate">
                  {social.name === 'Email' ? 'Let\'s Talk Form' :
                   social.name === 'WhatsApp' ? '+880 1616 264575' :
                   social.name === 'GitHub' ? 'github.com/omarfarukx11' :
                   social.name === 'Facebook' ? 'facebook.com/omar' :
                   'linkedin.com/in/omar-farukx57'}
                </p>
              </div>
              <div className="flex-shrink-0">
                <span className="material-symbols-outlined text-sm opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                  arrow_outward
                </span>
              </div>
            </div>

            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </button>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center pt-6">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Let's connect and build something amazing together!
        </p>
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </section>
  )
}

export default SocialLinks