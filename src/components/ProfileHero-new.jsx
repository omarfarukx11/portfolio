import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { gsap } from 'gsap'
import profileImage from '../assets/profile.js'

const ProfileHero = () => {
  const sectionRef = useRef(null)
  const particlesRef = useRef(null)

  // Framer Motion scroll-based animations
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Parallax transforms
  const y = useTransform(scrollYProgress, [0, 1], [0, -200])
  const yParticles = useTransform(scrollYProgress, [0, 1], [0, -300])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 0.95])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [1, 1, 0.9, 0.7])

  // Smooth spring animations
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 })
  const smoothScale = useSpring(scale, { stiffness: 100, damping: 30 })

  useEffect(() => {
    // Particle animation with GSAP
    if (particlesRef.current) {
      gsap.to(particlesRef.current.children, {
        y: -30,
        x: 15,
        duration: 4,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.5
      })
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

  return (
    <motion.section 
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden"
      style={{ y: smoothY, scale: smoothScale, opacity }}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Background Elements */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-transparent"
        style={{ y: yParticles }}
      />
      
      {/* Animated Particles */}
      <motion.div 
        ref={particlesRef} 
        className="absolute inset-0 pointer-events-none"
        style={{ y: yParticles }}
      >
        <motion.div 
          className="absolute top-1/4 left-1/4 w-3 h-3 bg-primary rounded-full opacity-60"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/3 w-2 h-2 bg-blue-400 rounded-full opacity-40"
          animate={{ 
            y: [-10, 10, -10],
            x: [-5, 5, -5]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
        <motion.div 
          className="absolute bottom-1/3 left-1/3 w-4 h-4 bg-purple-400 rounded-full opacity-30"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "linear",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute top-2/3 right-1/4 w-1.5 h-1.5 bg-cyan-400 rounded-full opacity-50"
          animate={{ 
            opacity: [0.5, 1, 0.5],
            scale: [1, 1.3, 1]
          }}
          transition={{ 
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
          }}
        />
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Profile Image Section */}
        <motion.div 
          className="flex justify-center lg:justify-end"
          variants={itemVariants}
        >
          <motion.div className="relative group">
            {/* Glow Effects */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-primary/30 to-blue-600/30 rounded-full blur-2xl transition-all duration-500"
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-xl"
              animate={{ 
                rotate: [0, 360]
              }}
              transition={{ 
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            {/* Image Container */}
            <motion.div className="relative">
              <motion.div 
                className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl shadow-primary/25 group-hover:border-primary/50 transition-all duration-500 bg-gray-800"
                variants={imageVariants}
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "rgba(59, 130, 246, 0.5)"
                }}
                animate={{ 
                  y: [-10, 10, -10]
                }}
                transition={{ 
                  y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              >
                <motion.img 
                  src={profileImage}
                  alt="Omar Faruk - MERN Stack Developer"
                  className="w-full h-full object-cover object-center transition-transform duration-500"
                  style={{ 
                    objectPosition: 'center 20%',
                    transform: 'scale(1.1)'
                  }}
                  whileHover={{ scale: 1.15 }}
                />
              </motion.div>
              
              {/* Status Indicator */}
              <motion.div 
                className="absolute bottom-8 right-8 bg-green-500 w-8 h-8 rounded-full border-4 border-white shadow-lg flex items-center justify-center"
                animate={{ 
                  scale: [1, 1.2, 1],
                  boxShadow: [
                    "0 0 0 0 rgba(34, 197, 94, 0.7)",
                    "0 0 0 10px rgba(34, 197, 94, 0)",
                    "0 0 0 0 rgba(34, 197, 94, 0)"
                  ]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Content Section */}
        <motion.div 
          className="text-center lg:text-left space-y-6"
          variants={itemVariants}
        >
          <motion.div className="space-y-4" variants={itemVariants}>
            <motion.div 
              className="inline-block px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-primary text-sm font-medium"
              whileHover={{ scale: 1.05 }}
              animate={{ 
                boxShadow: [
                  "0 0 0 0 rgba(59, 130, 246, 0.4)",
                  "0 0 0 8px rgba(59, 130, 246, 0)",
                  "0 0 0 0 rgba(59, 130, 246, 0)"
                ]
              }}
              transition={{ 
                boxShadow: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            >
              👋 Hello, I'm
            </motion.div>
            
            <motion.h1 
              className="text-5xl lg:text-7xl font-display font-bold text-white leading-tight"
              variants={itemVariants}
            >
              Omar Faruk
            </motion.h1>
            
            <motion.div className="space-y-2" variants={itemVariants}>
              <motion.h2 
                className="text-2xl lg:text-3xl font-semibold text-primary"
                animate={{ 
                  textShadow: [
                    "0 0 0 rgba(59, 130, 246, 0)",
                    "0 0 20px rgba(59, 130, 246, 0.5)",
                    "0 0 0 rgba(59, 130, 246, 0)"
                  ]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                MERN Stack Developer
              </motion.h2>
              <motion.p 
                className="text-lg text-gray-400"
                variants={itemVariants}
              >
                Full-Stack Web Developer
              </motion.p>
            </motion.div>
          </motion.div>

          <motion.p 
            className="text-gray-300 text-lg leading-relaxed max-w-lg"
            variants={itemVariants}
          >
            Passionate about creating exceptional digital experiences with modern web technologies. 
            Specialized in MongoDB, Express.js, React.js, and Node.js.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 pt-4"
            variants={itemVariants}
          >
            <motion.button 
              className="group relative overflow-hidden bg-gradient-to-r from-primary to-blue-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-primary/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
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
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
            
            <motion.button 
              className="group px-8 py-4 border-2 border-white/20 text-white rounded-full font-semibold hover:border-primary hover:text-primary transition-all duration-300 hover:bg-primary/10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center justify-center gap-2">
                Download CV
                <motion.span 
                  className="material-symbols-outlined"
                  animate={{ y: [0, -3, 0] }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                >
                  download
                </motion.span>
              </span>
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="flex justify-center lg:justify-start gap-4 pt-6"
            variants={itemVariants}
          >
            {[
              { icon: 'code', label: 'GitHub' },
              { icon: 'work', label: 'LinkedIn' },
              { icon: 'mail', label: 'Email' },
              { icon: 'terminal', label: 'Portfolio' }
            ].map((social, index) => (
              <motion.a 
                key={index}
                href="#" 
                className="w-12 h-12 bg-white/10 hover:bg-primary/20 border border-white/20 hover:border-primary rounded-full flex items-center justify-center text-gray-400 hover:text-primary transition-all duration-300"
                title={social.label}
                whileHover={{ 
                  scale: 1.1,
                  rotate: 5
                }}
                whileTap={{ scale: 0.95 }}
                animate={{ 
                  y: [0, -5, 0]
                }}
                transition={{ 
                  y: {
                    duration: 2 + index * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.1
                  }
                }}
              >
                <span className="material-symbols-outlined text-lg">
                  {social.icon}
                </span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ 
          y: [0, 10, 0]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <motion.div 
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
          whileHover={{ borderColor: "rgba(59, 130, 246, 0.8)" }}
        >
          <motion.div 
            className="w-1 h-3 bg-primary rounded-full mt-2"
            animate={{ 
              y: [0, 16, 0],
              opacity: [1, 0.3, 1]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export default ProfileHero