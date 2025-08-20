import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import { scrollUtils, performanceUtils } from "@/lib/utils";

export const useLenisScroll = () => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Only create one instance of Lenis
    if (!lenisRef.current) {
      // Get optimal settings based on device and preferences
      const settings = scrollUtils.getOptimalScrollSettings();
      const canHandleSmoothAnimations = performanceUtils.canHandleSmoothAnimations();
      
      lenisRef.current = new Lenis({
        duration: settings.duration,
        easing: (t) => {
          // Custom easing function for buttery smooth feel
          if (scrollUtils.prefersReducedMotion()) {
            return t; // Linear for reduced motion
          }
          // Use smoother easing for capable devices
          if (canHandleSmoothAnimations) {
            return 1 - Math.pow(1 - t, 3);
          }
          // Fallback easing for lower-end devices
          return 1 - Math.pow(1 - t, 2);
        },
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: settings.smoothWheel,
        wheelMultiplier: settings.wheelMultiplier,
        touchMultiplier: settings.touchMultiplier,
        infinite: false,
        lerp: settings.lerp,
        syncTouch: true,
        syncTouchLerp: 0.1,
        touchInertiaMultiplier: scrollUtils.isTouchDevice() ? 5 : 7,
      });

      function raf(time: number) {
        lenisRef.current?.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      // Performance optimization: Pause Lenis when tab is not visible
      const handleVisibilityChange = () => {
        if (document.hidden) {
          lenisRef.current?.stop();
        } else {
          lenisRef.current?.start();
        }
      };

      document.addEventListener('visibilitychange', handleVisibilityChange);

      // Cleanup function
      return () => {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        
        if (lenisRef.current) {
          lenisRef.current.destroy();
          lenisRef.current = null;
        }
      };
    }
  }, []);
};