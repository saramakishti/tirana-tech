import type { Dictionary } from "@/lib/dictionaries";
import styles from "./WhoItsFor.module.css";

export function WhoItsFor({ t }: { t: Dictionary["who"] }) {
  const last = t.roles.length - 1;
  return (
    <section className="sec" data-section="who">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <span className="label kicker">{t.kicker}</span>
          <h2 className="h2">{t.heading}</h2>
        </div>
        <ul className={styles.roles}>
          {t.roles.map((r, i) => (
            // The last card breaks the grid: offset and rotated, on pink.
            <li key={r.name} className={i === last ? styles.off : undefined}>
              <span className="label">{r.label}</span>
              <b>{r.name}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
