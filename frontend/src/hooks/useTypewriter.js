import { useEffect, useRef, useState } from "react";

export default function useTypewriter(texts, { speed = 55, deleteSpeed = 30, pause = 2200, loop = true } = {}) {
  const [display, setDisplay] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const started = useRef(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!texts.length) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { setDisplay(texts[0]); return; }

    if (!ref.current) { started.current = true; }
    else {
      const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
        }
      }, { threshold: 0.2 });
      observer.observe(ref.current);
      return () => observer.disconnect();
    }
  }, [texts]);

  useEffect(() => {
    if (!texts.length || !started.current) return;
    const current = texts[textIndex % texts.length];

    if (!deleting && charIndex <= current.length) {
      const timer = setTimeout(() => {
        setDisplay(current.slice(0, charIndex));
        setCharIndex(c => c + 1);
      }, charIndex === current.length ? pause : speed + Math.random() * 40);
      return () => clearTimeout(timer);
    }

    if (!deleting && charIndex > current.length) {
      if (!loop && textIndex === texts.length - 1) return;
      setDeleting(true);
      setCharIndex(current.length);
    }

    if (deleting && charIndex >= 0) {
      const timer = setTimeout(() => {
        setDisplay(current.slice(0, charIndex));
        setCharIndex(c => c - 1);
      }, deleteSpeed);
      return () => clearTimeout(timer);
    }

    if (deleting && charIndex < 0) {
      setDeleting(false);
      setCharIndex(0);
      setTextIndex(i => (i + 1) % texts.length);
    }
  }, [texts, textIndex, charIndex, deleting, speed, deleteSpeed, pause, loop]);

  return [display, ref];
}
