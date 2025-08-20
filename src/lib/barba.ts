import { gsap } from 'gsap';

// Simple page transition utility without Barba.js
export const initPageTransitions = () => {
  // This will be handled by our custom hook instead
  console.log('Page transitions initialized');
};

// Helper function to navigate programmatically
export const navigateTo = (url: string) => {
  window.location.href = url;
};

// Helper function to go back
export const goBack = () => {
  window.history.back();
};
