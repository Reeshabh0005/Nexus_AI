import "./transitions.css";

// The same opening animation for every page and engine.
export function pageMotion(reduced) {
  if (reduced) return { initial: false, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.1 } };
  return {
    initial: { opacity: 0, y: 24, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -12, transition: { duration: 0.15 } },
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  };
}