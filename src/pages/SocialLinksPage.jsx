import SocialLinks from '../components/SocialLinks'

const SocialLinksPage = () => {
  return (
    <div className="bg-gray-900 text-gray-100 font-sans antialiased transition-colors duration-300 tech-grid min-h-screen relative">
      {/* Enhanced background gradients for dark theme */}
      <div className="fixed top-0 left-0 right-0 h-96 bg-gradient-to-b from-blue-600/20 via-purple-600/10 to-transparent pointer-events-none z-0" />
      <div className="fixed bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-blue-900/20 via-transparent to-transparent pointer-events-none z-0" />
      
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping opacity-20"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-blue-400 rounded-full animate-pulse opacity-30" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce opacity-25" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <main className="relative z-10 min-h-screen flex items-center justify-center pt-24 pb-12">
        <SocialLinks />
      </main>
    </div>
  )
}

export default SocialLinksPage