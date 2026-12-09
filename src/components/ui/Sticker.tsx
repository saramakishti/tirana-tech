"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { markObserverStarted } from "@/lib/motion";
import styles from "./Sticker.module.css";

type Props = {
  tone: "pink" | "blue";
  /** Resting rotation, e.g. "-4deg". Stays within -6° to 6°. */
  rotate: string;
  className?: string;
  children: ReactNode;
};

/** Rotated Space Mono label that wobbles once (±3°) when it scrolls into view. */
export function Sticker({ tone, rotate, className, children }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    let io: IntersectionObserver | undefined;
    try {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add(styles.in);
              io?.unobserve(e.target);
            }
          }
        },
        { threshold: 0.15 },
      );
      io.observe(el);
      markObserverStarted();
    } catch {
      // No wobble; the sticker is visible regardless.
    }
    return () => io?.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`label ${styles.sticker} ${styles[tone]} ${className ?? ""}`}
      style={{ "--r": rotate } as CSSProperties}
    >
      {children}
    </span>
  );
}
