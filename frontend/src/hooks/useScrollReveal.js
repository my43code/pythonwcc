import { useEffect, useRef } from "react";

const REVEAL_SELECTORS = ".reveal, .reveal-left, .reveal-right, .reveal-scale, .img-clip-reveal, .footer-reveal, .stagger-children, .blur-in, .bounce-in, .text-reveal-up, .divider-slide";

export default function useScrollReveal(options = {}) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      element.querySelectorAll(REVEAL_SELECTORS).forEach(el => el.classList.add("revealed"));
      return;
    }
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: options.threshold || 0.12, rootMargin: options.rootMargin || "0px 0px -40px 0px" },
    );
    element.querySelectorAll(REVEAL_SELECTORS).forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin, options.contentKey]);
  return ref;
}
