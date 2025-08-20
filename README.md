# Gaurav Gadhari - Premium Showcase

A modern, efficient portfolio website for YouTuber and content creator Gaurav Gadhari, featuring buttery smooth scrolling, centralized configuration, and optimized performance.

## 🚀 Features

### Performance Optimizations
- **Buttery Smooth Scrolling**: Lenis-powered smooth scrolling with device-adaptive settings
- **Hardware Acceleration**: Optimized animations with GPU acceleration
- **Reduced Motion Support**: Accessibility-first design respecting user preferences
- **Mobile Optimizations**: Touch-friendly interactions and performance tuning
- **Battery-Aware**: Intelligent performance scaling based on device capabilities

### Efficient Architecture
- **Centralized Configuration**: All site data managed in `src/lib/siteConfig.ts`
- **Dynamic Routing**: Single project route handling all project pages
- **Unified Components**: Reusable components for projects and skills
- **Type Safety**: Full TypeScript implementation
- **Modular Design**: Clean separation of concerns

### Modern UI/UX
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Smooth Animations**: Framer Motion powered interactions
- **Accessibility**: WCAG compliant with keyboard navigation
- **SEO Optimized**: Meta tags and structured data
- **Performance Monitoring**: Real-time performance tracking

## 🏗️ Architecture

### File Structure
```
src/
├── lib/
│   ├── siteConfig.ts          # Centralized site configuration
│   ├── utils.ts               # Utility functions and helpers
│   └── barba.ts              # Page transition utilities
├── components/
│   ├── ProjectDetail.tsx      # Unified project detail component
│   ├── SkillDetail.tsx        # Unified skill detail component
│   ├── ProjectsSection.tsx    # Projects grid
│   ├── SkillsSection.tsx      # Skills grid
│   └── ui/                    # Reusable UI components
├── pages/
│   ├── Index.tsx              # Home page
│   ├── ProjectPage.tsx        # Dynamic project page
│   └── NotFound.tsx           # 404 page
└── hooks/
    ├── useLenisScroll.ts      # Smooth scrolling hook
    └── usePageTransition.ts   # Page transition hook
```

### Configuration System

The `siteConfig.ts` file centralizes all website data:

```typescript
// Site metadata
export const siteMetadata = {
  title: "Gaurav Gadhari - YouTuber & Content Creator",
  description: "Creating videos that inspire, entertain, and connect.",
  // ... more metadata
};

// Projects configuration
export const projectsConfig = {
  projects: [
    {
      id: "video-editing",
      title: "Video Editing Mastery",
      description: "...",
      image: videoEditingImage,
      path: "/project/video-editing",
      stats: [...],
      achievements: [...],
      technologies: [...],
      challenges: [...],
      solutions: [...]
    }
    // ... more projects
  ]
};

// Skills configuration
export const skillsConfig = {
  skills: [
    {
      name: "Video Editing",
      icon: Edit3,
      hasDetail: true
    }
    // ... more skills
  ]
};
```

## 🛠️ Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Smooth Scrolling**: Lenis
- **UI Components**: shadcn/ui
- **Routing**: React Router DOM
- **State Management**: React Query (TanStack Query)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gaurav-gadhari-premium-showcase
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
npm run dev
```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📝 Configuration

### Adding New Projects

1. **Add project data** to `src/lib/siteConfig.ts`:
   ```typescript
   {
     id: "new-project",
     title: "New Project",
     description: "Project description",
     image: newProjectImage,
     path: "/project/new-project",
     stats: [...],
     achievements: [...],
     technologies: [...],
     challenges: [...],
     solutions: [...]
   }
   ```

2. **Add project image** to `src/assets/`

3. **Import the image** in `siteConfig.ts`

### Adding New Skills

1. **Add skill data** to `src/lib/siteConfig.ts`:
   ```typescript
   {
     name: "New Skill",
     icon: NewIcon,
     hasDetail: true
   }
   ```

2. **Add skill details** to the `skillData` object in `SkillDetail.tsx`

## 🎨 Customization

### Colors & Theme
- Edit CSS variables in `src/index.css`
- Modify Tailwind config in `tailwind.config.ts`

### Animations
- Adjust animation settings in `src/lib/siteConfig.ts`
- Modify scroll behavior in `src/hooks/useLenisScroll.ts`

### Performance
- Tune scroll settings in `useLenisScroll.ts`
- Optimize images and assets
- Monitor performance with built-in utilities

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ♿ Accessibility

- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: Semantic HTML and ARIA labels
- **Reduced Motion**: Respects user preferences
- **Color Contrast**: WCAG AA compliant
- **Focus Management**: Clear focus indicators

## 🚀 Performance Features

### Smooth Scrolling
- **Lenis Integration**: Hardware-accelerated smooth scrolling
- **Device Detection**: Adaptive settings for different devices
- **Performance Monitoring**: Real-time FPS tracking
- **Battery Optimization**: Intelligent power management

### Animation Performance
- **Hardware Acceleration**: GPU-optimized transforms
- **Reduced Motion**: Accessibility-first animations
- **Efficient Rendering**: Optimized re-renders
- **Memory Management**: Proper cleanup and disposal

## 🔧 Development

### Code Quality
- **ESLint**: Code linting and formatting
- **TypeScript**: Type safety and IntelliSense
- **Prettier**: Consistent code formatting

### Build Process
- **Vite**: Fast development and optimized builds
- **Tree Shaking**: Unused code elimination
- **Code Splitting**: Automatic route-based splitting
- **Asset Optimization**: Image and font optimization

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Contact

For questions or collaboration opportunities:
- **Email**: gaurav@example.com
- **Website**: https://gauravgadhari.com

---

Built with ❤️ using modern web technologies for optimal performance and user experience.
