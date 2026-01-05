import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import emailjs from '@emailjs/browser'
import { EMAILJS_CONFIG } from '../config/emailjs'

const Contact = () => {
  const sectionRef = useRef(null)
  const formRef = useRef(null)
  const fieldsRef = useRef([])
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('')

  useEffect(() => {
    const section = sectionRef.current
    const form = formRef.current

    // Parallax effect for section
    gsap.to(section, {
      yPercent: -12,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    })

    // Form entrance animation
    gsap.fromTo(form,
      { y: 100, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: form,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Form fields stagger animation
    gsap.fromTo(fieldsRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: form,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Floating animation for background elements
    gsap.to(section.querySelector('.bg-glow-1'), {
      x: 20,
      y: -30,
      duration: 4,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true
    })

    gsap.to(section.querySelector('.bg-glow-2'), {
      x: -15,
      y: 25,
      duration: 3,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true,
      delay: 1
    })
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('')
    
    // Submit animation
    gsap.to(formRef.current, {
      scale: 0.98,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut"
    })

    try {
      // Check if EmailJS is properly configured
      if (EMAILJS_CONFIG.SERVICE_ID === 'service_your_id' || 
          EMAILJS_CONFIG.TEMPLATE_ID === 'template_your_id' || 
          EMAILJS_CONFIG.PUBLIC_KEY === 'your_public_key') {
        throw new Error('EmailJS not configured. Please update src/config/emailjs.js with your EmailJS credentials.')
      }

      // EmailJS send email
      const result = await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          whatsapp: formData.whatsapp,
          message: formData.message,
          to_name: 'Omar Faruk'
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      )

      console.log('Email sent successfully:', result.text)
      setSubmitStatus('success')
      
      // Reset form
      setFormData({
        name: '',
        whatsapp: '',
        email: '',
        message: ''
      })

      // Success animation
      gsap.to(formRef.current, {
        scale: 1.02,
        duration: 0.3,
        yoyo: true,
        repeat: 1,
        ease: "power2.out"
      })

    } catch (error) {
      console.error('Email send failed:', error)
      setSubmitStatus('error')
      
      // Error animation
      gsap.to(formRef.current, {
        x: [-10, 10, -10, 10, 0],
        duration: 0.5,
        ease: "power2.out"
      })
    } finally {
      setIsSubmitting(false)
      
      // Clear status after 5 seconds
      setTimeout(() => {
        setSubmitStatus('')
      }, 5000)
    }
  }

  const handleFieldFocus = (index) => {
    const field = fieldsRef.current[index]
    if (field) {
      gsap.to(field, {
        scale: 1.02,
        duration: 0.3,
        ease: "power2.out"
      })
      const inputElement = field.querySelector('input') || field.querySelector('textarea')
      if (inputElement) {
        gsap.to(inputElement, {
          borderColor: '#3b82f6',
          duration: 0.3
        })
      }
    }
  }

  const handleFieldBlur = (index) => {
    const field = fieldsRef.current[index]
    if (field) {
      gsap.to(field, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      })
    }
  }

  return (
    <section ref={sectionRef} id="contact" className="max-w-6xl mx-auto px-6 relative mt-16">
      {/* Background Elements */}
      <div className="bg-glow-1 absolute top-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="bg-glow-2 absolute bottom-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="flex flex-col md:flex-row md:items-start gap-10 relative z-10">
        {/* Contact Info */}
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-display font-bold leading-tight dark:text-white">
            Feel free to fill <br/>
            up your details,<br/>
            I will reach out <br/>
            to you asap
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Available for freelance opportunities
          </p>
          
          {/* Decorative elements */}
          <div className="flex gap-4 pt-4">
            <div className="w-12 h-1 bg-primary rounded-full animate-pulse"></div>
            <div className="w-8 h-1 bg-primary/60 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="w-6 h-1 bg-primary/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="flex-1 space-y-6">
          <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
            {/* Name Field */}
            <div 
              ref={el => fieldsRef.current[0] = el}
              className="relative group"
            >
              <input 
                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-primary focus:outline-none focus:ring-0 focus:border-primary peer transition-all duration-300" 
                id="name" 
                name="name"
                placeholder=" " 
                required 
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                onFocus={() => handleFieldFocus(0)}
                onBlur={() => handleFieldBlur(0)}
              />
              <label 
                className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6" 
                htmlFor="name"
              >
                Your name
              </label>
            </div>

            {/* WhatsApp Field */}
            <div 
              ref={el => fieldsRef.current[1] = el}
              className="relative group"
            >
              <input 
                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-primary focus:outline-none focus:ring-0 focus:border-primary peer transition-all duration-300" 
                id="whatsapp" 
                name="whatsapp"
                placeholder=" " 
                required 
                type="tel"
                value={formData.whatsapp}
                onChange={handleInputChange}
                onFocus={() => handleFieldFocus(1)}
                onBlur={() => handleFieldBlur(1)}
              />
              <label 
                className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6" 
                htmlFor="whatsapp"
              >
                WhatsApp no.
              </label>
            </div>

            {/* Email Field */}
            <div 
              ref={el => fieldsRef.current[2] = el}
              className="relative group"
            >
              <input 
                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-primary focus:outline-none focus:ring-0 focus:border-primary peer transition-all duration-300" 
                id="email" 
                name="email"
                placeholder=" " 
                required 
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                onFocus={() => handleFieldFocus(2)}
                onBlur={() => handleFieldBlur(2)}
              />
              <label 
                className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6" 
                htmlFor="email"
              >
                Email Address
              </label>
            </div>

            {/* Message Field */}
            <div 
              ref={el => fieldsRef.current[3] = el}
              className="relative group"
            >
              <textarea 
                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-primary focus:outline-none focus:ring-0 focus:border-primary peer transition-all duration-300 resize-none min-h-[80px]" 
                id="message" 
                name="message"
                placeholder=" " 
                required 
                rows="3"
                value={formData.message}
                onChange={handleInputChange}
                onFocus={() => handleFieldFocus(3)}
                onBlur={() => handleFieldBlur(3)}
              />
              <label 
                className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6" 
                htmlFor="message"
              >
                Your Message
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex justify-end">
              <button 
                className={`relative overflow-hidden text-xs font-semibold py-3 px-8 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 ${
                  isSubmitting 
                    ? 'bg-gray-500 text-gray-300 cursor-not-allowed' 
                    : 'bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 hover:border-primary/50 shadow-glow hover:shadow-glow-strong'
                }`}
                type="submit"
                disabled={isSubmitting}
              >
                <span className="flex items-center gap-2">
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Let's schedule a call
                      <span className="material-symbols-outlined text-sm">
                        arrow_forward
                      </span>
                    </>
                  )}
                </span>
              </button>
            </div>

            {/* Status Messages */}
            {submitStatus && (
              <div className={`mt-4 p-3 rounded-lg text-center text-sm ${
                submitStatus === 'success' 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                  : 'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}>
                {submitStatus === 'success' 
                  ? '✅ Message sent successfully! I\'ll get back to you soon.' 
                  : '❌ Failed to send message. Please try again or contact me directly.'}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact