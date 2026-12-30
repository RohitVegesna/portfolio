import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

// Animates the leading number of a value such as "1300+" or "12+ Years".
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    const match = value.match(/^(\d+)(.*)$/);
    if (!node || !match || reducedMotion) return;

    const [, target, suffix] = match;
    if (!inView) {
      node.textContent = `0${suffix}`;
      return;
    }

    const controls = animate(0, Number(target), {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (current) => {
        node.textContent = `${Math.round(current)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [value, inView, reducedMotion]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
