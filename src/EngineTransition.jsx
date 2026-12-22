import "./transitions.css";

// One simple slide for every page.
export function pageMotion(reduced) {
  if (reduced) return { initial: false, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.1 } };
  return {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -24, transition: { duration: 0.12 } },
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  };
}
