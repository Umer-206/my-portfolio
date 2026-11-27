import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";

interface UseCountUpOptions {
  duration?: number;
  amount?: number;
}

/**
 * Counts from 0 to `target` the first time the element is `amount` visible.
 *
 * The real number is the initial value, so the pre-rendered HTML (what
 * crawlers and no-JS visitors read) shows "13", not "0". Once hydrated, the
 * counter resets to 0 only while it is off-screen, so the reset is never seen.
 */
export const useCountUp = <T extends HTMLElement>(
  target: number,
  { duration = 1.2, amount = 0.6 }: UseCountUpOptions = {},
) => {
  const ref = useRef<T>(null);
  const [value, setValue] = useState(target);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let controls: ReturnType<typeof animate> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= amount) {
          observer.disconnect();
          controls = animate(0, target, {
            duration,
            ease: "easeOut",
            onUpdate: (v) => setValue(Math.round(v)),
          });
        } else if (!entry.isIntersecting) {
          setValue(0);
        }
      },
      { threshold: [0, amount] },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      controls?.stop();
    };
  }, [target, duration, amount]);

  return { ref, value };
};
