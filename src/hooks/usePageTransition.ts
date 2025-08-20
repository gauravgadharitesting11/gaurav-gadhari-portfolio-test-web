import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const usePageTransition = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      // Initial animation when component mounts - using shorter duration
      gsap.fromTo(containerRef.current,
        {
          opacity: 0,
          y: 20 // Reduced distance for smoother animation
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.4, // Reduced duration for better performance
          ease: 'power2.out',
          clearProps: 'y' // Clear transform after animation
        }
      );
    }

    // Cleanup animation when component unmounts - using shorter duration
    return () => {
      if (containerRef.current) {
        gsap.to(containerRef.current, {
          opacity: 0,
          y: -20, // Reduced distance
          duration: 0.2, // Faster cleanup
          ease: 'power2.in'
        });
      }
    };
  }, []);

  return containerRef;
};
