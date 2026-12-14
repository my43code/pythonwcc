import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&";

export default function useTextScramble(finalText, duration = 1200) {
  const [display, setDisplay] = useState(finalText);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (!ref.current || !finalText) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { setDisplay(finalText); return; }

    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !started.current) {
        started.current = true;
        scramble();
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(ref.current);

    function scramble() {
      const len = finalText.length;
      const steps = Math.ceil(duration / 30);
      let step = 0;
      const interval = setInterval(() => {
        step++;
        const progress = step / steps;
        const resolved = Math.floor(progress * len);
        let result = "";
        for (let i = 0; i < len; i++) {
          if (finalText[i] === " ") { result += " "; continue; }
          result += i < resolved ? finalText[i] : CHARS[Math.floor(Math.random() * CHARS.length)];
        }
        setDisplay(result);
        if (step >= steps) {
          clearInterval(interval);
          setDisplay(finalText);
        }
      }, 30);
    }

    return () => observer.disconnect();
  }, [finalText, duration]);

  return [display, ref];
}
