import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * Scroll-triggered reveal. Content is fully visible by default and is never hidden while waiting:
 * entering the viewport only plays a short one-off entrance animation, so a failed observer or
 * missing JS leaves everything at full opacity.
 */
export function Reveal({ as: Tag = "div", className = "", delay = 0, children }: { as?: ElementType; className?: string; delay?: number; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"idle" | "shown">("idle");
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const io = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) { setState("shown"); io.disconnect(); } });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} data-reveal={state} style={{ animationDelay: `${Math.min(delay, 160)}ms` }} className={`reveal ${className}`}>{children}</Tag>;
}
