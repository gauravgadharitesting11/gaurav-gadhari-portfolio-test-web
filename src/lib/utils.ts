import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Scroll performance utilities
export const scrollUtils = {
  // Check if device supports smooth scrolling
  supportsSmoothScrolling: () => {
    return 'scrollBehavior' in document.documentElement.style;
  },

  // Check if user prefers reduced motion
  prefersReducedMotion: () => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  // Check if device is mobile/touch
  isTouchDevice: () => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  },

  // Get optimal scroll settings based on device and preferences
  getOptimalScrollSettings: () => {
    const isTouch = scrollUtils.isTouchDevice();
    const prefersReducedMotion = scrollUtils.prefersReducedMotion();
    
    return {
      duration: prefersReducedMotion ? 0.1 : (isTouch ? 1.0 : 1.2),
      wheelMultiplier: isTouch ? 0.8 : 1.0,
      touchMultiplier: isTouch ? 1.5 : 2.0,
      lerp: prefersReducedMotion ? 0.5 : 0.1,
      smoothWheel: !prefersReducedMotion,
    };
  },

  // Debounce function for scroll events
  debounce: (func: Function, wait: number) => {
    let timeout: NodeJS.Timeout;
    return function executedFunction(...args: any[]) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function for scroll events
  throttle: (func: Function, limit: number) => {
    let inThrottle: boolean;
    return function executedFunction(...args: any[]) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Smooth scroll to element with offset
  scrollToElement: (element: HTMLElement, offset: number = 0) => {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  },

  // Check if element is in viewport
  isInViewport: (element: HTMLElement, threshold: number = 0.1) => {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    
    return (
      rect.top <= windowHeight * (1 - threshold) &&
      rect.bottom >= windowHeight * threshold
    );
  },

  // Optimize element for smooth animations
  optimizeForAnimation: (element: HTMLElement) => {
    element.style.willChange = 'transform, opacity';
    element.style.transform = 'translateZ(0)';
    element.style.backfaceVisibility = 'hidden';
  },

  // Reset element optimization
  resetAnimationOptimization: (element: HTMLElement) => {
    element.style.willChange = 'auto';
    element.style.transform = '';
    element.style.backfaceVisibility = '';
  }
};

// Performance monitoring utilities
export const performanceUtils = {
  // Monitor frame rate
  monitorFrameRate: (callback: (fps: number) => void) => {
    let frameCount = 0;
    let lastTime = performance.now();
    
    const countFrames = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        callback(fps);
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(countFrames);
    };
    
    requestAnimationFrame(countFrames);
  },

  // Check if device can handle smooth animations
  canHandleSmoothAnimations: () => {
    const isLowEndDevice = navigator.hardwareConcurrency <= 4;
    const isSlowConnection = navigator.connection?.effectiveType === 'slow-2g' || 
                           navigator.connection?.effectiveType === '2g';
    
    return !isLowEndDevice && !isSlowConnection;
  }
};
