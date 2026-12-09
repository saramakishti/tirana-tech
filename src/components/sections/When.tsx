import type { Dictionary } from "@/lib/dictionaries";
import { Timeline } from "./Timeline";
import styles from "./When.module.css";

export function When({ t }: { t: Dictionary["when"] }) {
  return (
    <section className="sec band-blue" id="when" data-section="when">
      <div className="wrap">
        <span className="label kicker">{t.kicker}</span>
        <h2 className="h2">{t.heading}</h2>
        <p className={styles.intro}>{t.intro}</p>
        <Timeline t={t} />
      </div>
    </section>
  );
}
