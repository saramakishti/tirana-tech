import styles from "./Halftone.module.css";

/** Blue dot field (the one allowed gradient). Position it with className. */
export function Halftone({ className }: { className?: string }) {
  return <div aria-hidden="true" className={`${styles.dots} ${className ?? ""}`} />;
}
