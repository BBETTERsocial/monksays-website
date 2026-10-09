"use client";

import { useEffect, useRef, type CSSProperties, type Ref } from "react";
import { cn } from "@/lib/cn";

type RevealProps = {
  children?: React.ReactNode;
  className?: string;
  /** Render a semantically correct element inside ul / ol parents */
  as?: "div" | "li" | "span";
  /** Stagger in milliseconds */
  delay?: number;
  /** "up" rises into place, "fade" only fades, "line" draws a rule from the left */
  variant?: "up" | "fade" | "line";
};

export function Reveal({
  children,
  className = "",
  as = "div",
  delay = 0,
  variant = "up",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -6% 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const classes = cn(
    variant === "line" ? "reveal-line" : "reveal",
    variant === "fade" && "reveal-fade",
    className,
  );

  const style = delay
    ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties)
    : undefined;

  if (as === "li") {
    return (
      <li ref={ref as Ref<HTMLLIElement>} className={classes} style={style}>
        {children}
      </li>
    );
  }

  if (as === "span") {
    return (
      <span ref={ref as Ref<HTMLSpanElement>} className={classes} style={style}>
        {children}
      </span>
    );
  }

  return (
    <div ref={ref as Ref<HTMLDivElement>} className={classes} style={style}>
      {children}
    </div>
  );
}
