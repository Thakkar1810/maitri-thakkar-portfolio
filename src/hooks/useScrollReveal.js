import { useEffect, useRef, useState } from 'react';

export function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: options.threshold ?? 0,
        rootMargin: options.rootMargin ?? '0px 0px -40px 0px'
      }
    );

    observer.observe(element);
    // Safety: never leave a tall section (e.g. Projects on phone) invisible.
    // If any part of the section has entered the screen, show it.
    const fallback = setInterval(() => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setIsVisible(true);
        clearInterval(fallback);
      }
    }, 400);
    return () => {
      observer.disconnect();
      clearInterval(fallback);
    };
  }, [options.threshold, options.rootMargin]);

  return [ref, isVisible];
}
