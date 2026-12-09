import type { Dictionary } from "@/lib/dictionaries";
import styles from "./Footer.module.css";

export function Footer({ t }: { t: Dictionary["footer"] }) {
  return (
    <footer className={styles.footer} data-section="footer">
      <div className={`wrap ${styles.inner}`}>
        <span className="label">{t.left}</span>
        <span className="label">{t.right}</span>
      </div>
    </footer>
  );
}
