"use client";

import { useEffect, useRef, useState } from "react";

const ScrollMotionEffect = ({
  children,
  effect,
  duration = 500,
  className = "",
}) => {
  const ref = useRef(null);
  const [phase, setPhase] = useState("idle"); // "idle" | "hidden" | "revealed"

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Only animate elements that start below the initial viewport to protect LCP/FCP
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    setPhase("hidden");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("revealed");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getHiddenTransform = () => {
    if (effect === "fade-right") return "-translate-x-4";
    if (effect === "fade-left") return "translate-x-4";
    return "translate-y-4";
  };

  const transitionMs = Math.min(Number(duration) || 500, 600);

  const motionClasses =
    phase === "hidden"
      ? `opacity-0 ${getHiddenTransform()}`
      : phase === "revealed"
        ? "opacity-100 translate-x-0 translate-y-0 transition-all ease-out"
        : "opacity-100";

  return (
    <div
      ref={ref}
      style={
        phase === "revealed"
          ? { transitionDuration: `${transitionMs}ms` }
          : undefined
      }
      className={`${motionClasses} ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollMotionEffect;
