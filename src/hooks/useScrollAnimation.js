import { useEffect } from 'react';

/**
 * useScrollAnimation — attaches an IntersectionObserver to every element
 * with the class `fade-in-section`. When an element enters the viewport
 * it receives the `visible` class, triggering the CSS fade-up animation.
 */
export default function useScrollAnimation() {
  useEffect(() => {
    const elements = document.querySelectorAll('.fade-in-section');

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Once visible, stop observing — animation only fires once
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
