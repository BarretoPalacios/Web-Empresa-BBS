import { useEffect, useRef, useState } from "react";

/**
 * Número que cuenta desde 0 hasta `value` cuando aparece en pantalla.
 * Ejemplo: <Counter value={51800} prefix="S/ " />
 */
export default function Counter({
  as: Tag = "div",
  value = 0,
  prefix = "",
  suffix = "",
  className = "",
  duration = 1600,
}) {
  const ref = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setCurrent(value);
      return undefined;
    }

    let frame = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCurrent(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <Tag ref={ref} className={className}>
      {prefix}
      {current.toLocaleString("en-US")}
      {suffix}
    </Tag>
  );
}
