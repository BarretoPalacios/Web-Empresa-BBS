import { useEffect, useRef } from "react";

/**
 * Envoltorio que activa la animación .rv cuando el elemento entra en pantalla.
 * Se puede usar con cualquier etiqueta: <Reveal as="article" className="card">.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  children,
  style,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("in");
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          entry.target.classList.add("in");
          window.setTimeout(() => entry.target.classList.add("dn"), 1500);
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`rv ${className}`.trim()}
      style={{ ...style, "--d": `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
