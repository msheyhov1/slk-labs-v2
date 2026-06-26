"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/* Reveal — «оседание» при входе в вид (IntersectionObserver + .in).
   Грамматика всего сайта: контент собирается, а не «фейдится» абы как.
   Есть safety-net, который форсит видимость, если IO не сработал. */
type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  delay?: number; // секунды
  className?: string;
  style?: React.CSSProperties;
};

export function Reveal({ children, as, delay = 0, className, style }: RevealProps) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("in");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);

    // safety-net: если IO молчит — показать через 1.4s
    const fallback = window.setTimeout(() => el.classList.add("in"), 1400);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={className}
      style={{ ...(delay ? { ["--reveal-delay" as string]: `${delay}s` } : {}), ...style }}
    >
      {children}
    </Tag>
  );
}
