import { useEffect } from 'react';

/**
 * Robust scroll reveal hook using IntersectionObserver + MutationObserver
 * 
 * Guarantees that elements rendered on mount AND elements rendered dynamically
 * (e.g. when filtering categories in Portfolio) are observed and revealed.
 * Fully compliant with prefers-reduced-motion.
 */
export function useScrollReveal() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      document.querySelectorAll('.reveal-item, .section').forEach((el) => {
        el.classList.add('revealed');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -20px 0px'
      }
    );

    const observeAll = () => {
      const elements = document.querySelectorAll('.reveal-item:not(.revealed), .section:not(.revealed)');
      elements.forEach((el) => {
        // If element is already within the viewport, reveal immediately
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('revealed');
        } else {
          observer.observe(el);
        }
      });
    };

    observeAll();

    // Observe DOM mutations so filtered items are observed automatically
    const mutationObserver = new MutationObserver(() => {
      observeAll();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}
