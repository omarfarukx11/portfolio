import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const Hero = () => {
  const heroRef = useRef(null)
  const nameRef = useRef(null)
  const taglineRef = useRef(null)
  const descriptionRef = useRef(null)
  const processRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    
    // Hero section animations
    tl.fromTo(nameRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
    )
    .fromTo(taglineRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
      "-=0.8"
    )
    .fromTo(descriptionRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
      "-=0.6"
    )
    .fromTo(processRef.current.children,
      { y: 30, opacity: 0, scale: 0.8 },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.7)" },
      "-=0.3"
    )

    // Floating animation for process icons
    gsap.to(processRef.current.children, {
      y: -10,
      duration: 2,
      ease: "power2.inOut",
      stagger: 0.2,
      repeat: -1,
      yoyo: true
    })
  }, [])

  const processSteps = [
    { icon: "design_services", label: "MERN Developer" },
    { icon: "code", label: "Development" },
    { icon: "bug_report", label: "Testing" },
    { icon: "rocket_launch", label: "Deploy" }
  ]

  return (
    <section className="pt-24 pb-12 max-w-6xl mx-auto px-6 space-y-24 relative z-20">
      <div ref={heroRef} className="flex flex-col items-center text-center space-y-8 relative">
        {/* Decorative border */}
        <div className="absolute inset-0 border border-gray-200 dark:border-gray-800 rounded-3xl opacity-50 -z-10 pointer-events-none mt-12 mb-[-2rem]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background-light dark:bg-background-dark px-4 text-xs tracking-widest text-gray-400 uppercase">
            Welcome To
          </div>
          {/* Corner decorations */}
          <div className="absolute -top-[1px] -left-[1px] w-4 h-4 border-t border-l border-primary"></div>
          <div className="absolute -top-[1px] -right-[1px] w-4 h-4 border-t border-r border-primary"></div>
          <div className="absolute -bottom-[1px] -left-[1px] w-4 h-4 border-b border-l border-primary"></div>
          <div className="absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b border-r border-primary"></div>
        </div>

        <div className="pt-20 pb-10 space-y-4 w-full">
          <h1 
            ref={nameRef}
            className="text-6xl font-display font-bold text-gradient drop-shadow-sm"
          >
            Omar Faruk's
          </h1>
          <p 
            ref={taglineRef}
            className="text-sm uppercase tracking-widest text-primary font-medium"
          >
            Developer Portfolio
          </p>
          <p 
            ref={descriptionRef}
            className="text-xs text-gray-500 dark:text-gray-400"
          >
            Crafting digital miracles
          </p>
        </div>

        {/* Process Flow */}
        <div ref={processRef} className="flex justify-between w-full px-2 gap-2 overflow-x-auto no-scrollbar pb-2 relative z-50">
          {processSteps.map((step, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="flex flex-col items-center gap-2 min-w-[60px]">
                <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-800 flex items-center justify-center border border-gray-300 dark:border-gray-700 hover:border-primary transition-colors duration-300 hover:shadow-glow">
                  <span className="material-symbols-outlined text-gray-400 text-sm hover:text-primary transition-colors">
                    {step.icon}
                  </span>
                </div>
                <span className="text-[10px] text-gray-400 text-center leading-tight">
                  {step.label}
                </span>
              </div>
              {index < processSteps.length - 1 && (
                <div className="flex items-center text-gray-700 dark:text-gray-700 text-xs">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400 text-justify px-2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.
        </p>
      </div>
    </section>
  )
}

export default Hero