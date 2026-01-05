import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const FloatingChat = () => {
  const chatRef = useRef(null)

  useEffect(() => {
    const chat = chatRef.current

    // Initial entrance animation
    gsap.fromTo(chat,
      { scale: 0, rotation: -180, opacity: 0 },
      { 
        scale: 1, 
        rotation: 0, 
        opacity: 1, 
        duration: 1, 
        ease: "elastic.out(1, 0.5)",
        delay: 2
      }
    )

    // Floating animation
    gsap.to(chat, {
      y: -10,
      duration: 2,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true
    })

    // Pulse animation
    gsap.to(chat, {
      scale: 1.1,
      duration: 1.5,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true,
      delay: 1
    })

    // Click animation
    const handleClick = () => {
      gsap.to(chat, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut"
      })

      // Ripple effect
      const ripple = document.createElement('div')
      ripple.className = 'absolute inset-0 rounded-full border-2 border-primary animate-ping'
      chat.appendChild(ripple)

      setTimeout(() => ripple.remove(), 1000)
    }

    chat.addEventListener('click', handleClick)

    return () => {
      chat.removeEventListener('click', handleClick)
    }
  }, [])

  return (
    <div 
      ref={chatRef}
      className="fixed bottom-6 right-6 z-50 md:hidden cursor-pointer"
    >
      <button className="w-12 h-12 bg-primary rounded-full shadow-lg shadow-blue-500/50 flex items-center justify-center text-white hover:bg-primary/90 transition-colors duration-300 relative overflow-hidden group">
        <span className="material-symbols-outlined relative z-10 group-hover:scale-110 transition-transform duration-300">
          chat
        </span>
        
        {/* Hover glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
        
        {/* Notification dot */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse">
          <div className="absolute inset-0 bg-red-500 rounded-full animate-ping"></div>
        </div>
      </button>
    </div>
  )
}

export default FloatingChat