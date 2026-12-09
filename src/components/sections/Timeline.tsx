"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { markObserverStarted, prefersReducedMotion } from "@/lib/motion";
import styles from "./Timeline.module.css";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** 2027 grid: 12 months with 4 quarterly blocks, revealed in sequence at 15% visibility. */
export function Timeline({ t }: { t: Dictionary["when"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const showAll = () => el.classList.add(styles.in);

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      showAll();
      markObserverStarted();
      return;
    }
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
      showAll();
    }
    return () => io?.disconnect();
  }, []);

  const detail =
    picked === null
      ? t.pickHint
      : t.quarterDetail
          .replace("{quarter}", t.quartersShort[picked])
          .replace("{from}", t.monthsFull[picked * 3])
          .replace("{to}", t.monthsFull[picked * 3 + 2]);

  return (
    <div ref={ref} className={`${styles.tl} ${styles.armed}`} role="group" aria-label={t.timelineLabel}>
      <span className={`label ${styles.m} ${styles.m0}`} aria-hidden="true" />
      {t.monthsFull.map((full, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`label ${styles.m} ${i === 0 ? styles.m1 : ""} ${
            picked !== null && Math.floor(i / 3) === picked ? styles.mOn : ""
          }`}
        >
          <span className={styles.f}>{full}</span>
          <span className={styles.s}>{t.monthsShort[i]}</span>
        </span>
      ))}

      <span className={`label ${styles.rowName}`}>
        {t.rowName}
        <small>{t.rowCount}</small>
      </span>
      {/* Tap a quarter: its months light up and the line below spells out what's known. */}
      {t.quarters.map((q, i) => (
        <button
          key={q}
          type="button"
          className={`label ${styles.q}`}
          style={order(i * 2)}
          aria-pressed={picked === i}
          aria-controls="tl-detail"
          onClick={() => setPicked(i)}
        >
          <span className={styles.f}>{q}</span>
          <span className={styles.s}>{t.quartersShort[i]}</span>
        </button>
      ))}

      <p id="tl-detail" className={`label ${styles.detail}`} aria-live="polite">
        {detail}
      </p>
      <span className={`label ${styles.yr}`}>{t.note}</span>
    </div>
  );
}
