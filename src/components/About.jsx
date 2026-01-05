import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import profileImage from '../assets/profile.js'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  const sectionRef = useRef(null)
  const heroCardRef = useRef(null)
  const imageRef = useRef(null)
  const contentRef = useRef(null)
  const statsRef = useRef([])
  const timelineRef = useRef(null)
  const valuesRef = useRef([])

  useEffect(() => {
    const section = sectionRef.current
    const heroCard = heroCardRef.current
    const image = imageRef.current
    const content = contentRef.current
    const timeline = timelineRef.current

    // Section entrance animation
    gsap.fromTo(section,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Hero card entrance animation
    gsap.fromTo(heroCard,
      { y: 100, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: heroCard,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Image floating animation
    gsap.to(image, {
      y: -15,
      duration: 3,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true
    })

    // Content stagger animation
    gsap.fromTo(content.children,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: content,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Stats animation
    gsap.fromTo(statsRef.current,
      { scale: 0.8, opacity: 0, y: 20 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: statsRef.current[0],
          start: "top 90%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Timeline animation
    gsap.fromTo(timeline.children,
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: timeline,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Values cards animation
    gsap.fromTo(valuesRef.current,
      { y: 50, opacity: 0, rotationY: 15 },
      {
        y: 0,
        opacity: 1,
        rotationY: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: valuesRef.current[0],
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Hover effects
    const handleHeroCardHover = () => {
      gsap.to(heroCard, { scale: 1.02, duration: 0.3, ease: "power2.out" })
      gsap.to(image, { scale: 1.1, duration: 0.3, ease: "power2.out" })
    }

    const handleHeroCardLeave = () => {
      gsap.to(heroCard, { scale: 1, duration: 0.3, ease: "power2.out" })
      gsap.to(image, { scale: 1, duration: 0.3, ease: "power2.out" })
    }

    heroCard.addEventListener('mouseenter', handleHeroCardHover)
    heroCard.addEventListener('mouseleave', handleHeroCardLeave)

    return () => {
      heroCard.removeEventListener('mouseenter', handleHeroCardHover)
      heroCard.removeEventListener('mouseleave', handleHeroCardLeave)
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const stats = [
    { label: "Specialization", value: "MERN Stack", icon: "code" },
    { label: "Location", value: "Khagrachhari", icon: "location_on" },
    { label: "Focus", value: "Frontend Dev", icon: "web" },
    { label: "Learning", value: "Programming Hero", icon: "school" }
  ]

  const timeline = [
    {
      period: "Present",
      title: "MERN Stack Development",
      description: "Actively learning and building projects with MongoDB, Express.js, React.js, and Node.js through Programming Hero",
      icon: "code",
      color: "text-blue-400"
    },
    {
      period: "Current",
      title: "Frontend Specialization",
      description: "Focusing on React.js, Tailwind CSS, and modern frontend technologies to create engaging user experiences",
      icon: "web",
      color: "text-green-400"
    },
    {
      period: "Journey",
      title: "From Dreams to Code",
      description: "Transitioned from cricket aspirations to discovering passion for web development and programming",
      icon: "trending_up",
      color: "text-purple-400"
    }
  ]

  const values = [
    {
      title: "Full-Stack Expertise",
      description: "Proficient in both frontend and backend development with React.js, Node.js, Express.js, and MongoDB",
      icon: "code",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "Continuous Learning",
      description: "Daily commitment to mastering new technologies and staying updated with modern web development trends",
      icon: "trending_up",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "User-Centric Design",
      description: "Focus on creating intuitive, responsive, and engaging user experiences with modern UI/UX principles",
      icon: "design_services",
      gradient: "from-green-500/20 to-emerald-500/20"
    }
  ]

  return (
    <section ref={sectionRef} id="about" className="max-w-6xl mx-auto px-6 space-y-12">
      {/* Section Header */}
      <div className="flex items-center gap-4">
        <div className="h-[1px] bg-gray-300 dark:bg-gray-800 flex-1"></div>
        <h2 className="text-xs uppercase tracking-widest text-gray-500 font-medium">About Me</h2>
        <div className="h-[1px] bg-gray-300 dark:bg-gray-800 flex-1"></div>
      </div>

      {/* Hero Card */}
      <div className="relative w-full">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur-xl"></div>
        
        <div 
          ref={heroCardRef}
          className="relative glass-card rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 shadow-2xl shadow-blue-500/10"
        >
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Profile Image */}
            <div className="relative group flex-shrink-0">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
              <img 
                ref={imageRef}
                alt="Omar Faruk Profile" 
                className="relative w-32 h-32 lg:w-40 lg:h-40 object-cover object-center rounded-full border-4 border-white dark:border-gray-700 shadow-glow hover:scale-105 transition-transform duration-300 bg-gray-800" 
                src={profileImage}
                style={{ 
                  objectPosition: 'center 20%',
                  transform: 'scale(1.1)'
                }}
              />
              <div className="absolute bottom-2 right-2 bg-background-dark p-2 rounded-full border border-gray-700">
                <span className="material-symbols-outlined text-primary text-lg animate-pulse">
                  verified_user
                </span>
              </div>
            </div>

            {/* Content */}
            <div ref={contentRef} className="flex-1 space-y-6 text-center lg:text-left">
              <div>
                <h3 className="font-display text-2xl lg:text-3xl font-bold dark:text-white tracking-tight mb-2">
                  Omar Faruk
                </h3>
                <p className="text-primary font-medium text-lg">
                  MERN Stack Developer
                </p>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
                I am a passionate MERN stack developer from the beautiful hill tract area of Khagrachhari, living with my close-knit family. I specialize in building modern, scalable web applications using MongoDB, Express.js, React.js, and Node.js. My strong community connections with family, neighbors, and village people have helped me develop excellent interpersonal skills that enhance my collaborative development approach.
              </p>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
                Though I once aspired to become a cricketer, limited opportunities in my region led me to discover my true calling - web development. Today, I'm dedicated to mastering the MERN stack through Programming Hero, constantly learning new technologies and creating engaging web applications. My journey from the hills of Khagrachhari to the digital world is driven by passion for clean code and meaningful user experiences.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div 
            key={index}
            ref={el => statsRef.current[index] = el}
            className="glass-card rounded-xl p-4 text-center hover:border-primary/50 transition-all duration-300 group"
          >
            <span className="material-symbols-outlined text-primary text-2xl mb-2 block group-hover:scale-110 transition-transform duration-300">
              {stat.icon}
            </span>
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
              {stat.label}
            </p>
            <p className="font-semibold text-sm dark:text-white">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Journey Timeline */}
      <div className="glass-card rounded-2xl p-8">
        <h3 className="font-display text-xl font-bold dark:text-white mb-6 text-center">
          Development Journey
        </h3>
        <div ref={timelineRef} className="space-y-6">
          {timeline.map((item, index) => (
            <div key={index} className="flex items-start gap-4 group">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gray-800 dark:bg-gray-700 rounded-full flex items-center justify-center border-2 border-gray-600 group-hover:border-primary/50 transition-colors duration-300">
                  <span className={`material-symbols-outlined text-lg ${item.color}`}>
                    {item.icon}
                  </span>
                </div>
              </div>
              <div className="flex-1 pb-6 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                  <h4 className="font-semibold dark:text-white">
                    {item.title}
                  </h4>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full w-fit">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Core Values */}
      <div>
        <h3 className="font-display text-xl font-bold dark:text-white mb-6 text-center">
          Technical Expertise
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <div 
              key={index}
              ref={el => valuesRef.current[index] = el}
              className="glass-card rounded-xl p-6 text-center hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              <div className="relative z-10">
                <span className="material-symbols-outlined text-primary text-3xl mb-4 block group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </span>
                <h4 className="font-semibold dark:text-white mb-3">
                  {value.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quote Section */}
      <div className="glass-card rounded-2xl p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5"></div>
        <span className="material-symbols-outlined absolute top-4 right-4 text-gray-300 dark:text-gray-700 text-6xl opacity-10">
          format_quote
        </span>
        <div className="relative z-10">
          <p className="text-lg italic text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
            "From the hills of Khagrachhari to the digital world of MERN stack development, my journey is driven by passion for creating meaningful web applications that solve real-world problems."
          </p>
          <p className="text-sm text-primary font-semibold">
            — Omar Faruk
          </p>
        </div>
      </div>
    </section>
  )
}

export default About