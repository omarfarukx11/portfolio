# Omar Faruk's Developer Portfolio

A modern, responsive React.js portfolio website with smooth animations, parallax scrolling, and beautiful UI effects.

## 🚀 Features

- **Modern React.js Architecture**: Built with React 18 and Vite for optimal performance
- **Smooth Animations**: GSAP-powered animations with ScrollTrigger for engaging user experience
- **Parallax Scrolling**: Lenis smooth scrolling with parallax effects
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark/Light Mode**: Automatic theme detection with smooth transitions
- **Interactive Components**: Hover effects, floating animations, and micro-interactions
- **Clean Code**: ESLint configured for code quality and consistency

## 🛠️ Tech Stack

- **Frontend**: React.js 18
- **Styling**: Tailwind CSS
- **Animations**: GSAP with ScrollTrigger
- **Smooth Scrolling**: Lenis
- **Build Tool**: Vite
- **Code Quality**: ESLint
- **Fonts**: Google Fonts (Inter, Space Grotesk)
- **Icons**: Material Symbols

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vansh-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🧹 Code Quality

Run ESLint to check code quality:
```bash
npm run lint
```

Fix ESLint issues automatically:
```bash
npm run lint:fix
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Fixed navigation header
│   ├── Hero.jsx           # Hero section with name and tagline
│   ├── About.jsx          # About me section with profile
│   ├── Experience.jsx     # Work experience timeline
│   ├── TechStack.jsx      # Technology skills grid
│   ├── Projects.jsx       # Project showcase carousel
│   ├── Testimonials.jsx   # Client testimonials
│   ├── Contact.jsx        # Contact form
│   ├── Footer.jsx         # Footer section
│   └── FloatingChat.jsx   # Floating chat button
├── App.jsx                # Main app component
├── main.jsx              # React entry point
└── index.css             # Global styles and Tailwind imports
```

## 🎨 Design System

### Colors
- **Primary**: Electric Blue (#3b82f6)
- **Background Light**: #f3f4f6
- **Background Dark**: Deep Space Black (#05070a)
- **Surface Dark**: #0f172a

### Typography
- **Display Font**: Space Grotesk (headings)
- **Body Font**: Inter (body text)

### Animations
- **Entrance Animations**: Staggered reveals with GSAP
- **Parallax Effects**: Smooth scrolling with Lenis
- **Hover Effects**: Scale, rotation, and glow effects
- **Micro-interactions**: Button clicks, form focus states

## 🔧 Customization

### Adding New Sections
1. Create a new component in `src/components/`
2. Import and add it to `App.jsx`
3. Follow the existing animation patterns using GSAP

### Modifying Animations
- Animation configurations are in each component's `useEffect`
- GSAP ScrollTrigger is used for scroll-based animations
- Lenis handles smooth scrolling

### Styling Changes
- Modify `tailwind.config.js` for theme customization
- Update `src/index.css` for global styles
- Component-specific styles use Tailwind classes

## 📱 Responsive Design

The portfolio is built mobile-first with these breakpoints:
- **Mobile**: Default (max-width: 768px)
- **Tablet**: md: (768px and up)
- **Desktop**: lg: (1024px and up)

## 🌟 Performance Features

- **Lazy Loading**: Components load as they enter viewport
- **Optimized Animations**: Hardware-accelerated transforms
- **Minimal Bundle**: Tree-shaking with Vite
- **Fast Refresh**: Hot module replacement in development

## 🚀 Deployment

The project can be deployed to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop `dist` folder
- **GitHub Pages**: Use GitHub Actions
- **Firebase Hosting**: `firebase deploy`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run lint` to check code quality
5. Submit a pull request

## 📞 Contact

For questions or collaboration opportunities, reach out through the contact form on the website or connect via social media.

---

**Crafting digital miracles** ✨