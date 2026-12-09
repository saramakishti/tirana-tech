import type { Dictionary } from "@/lib/dictionaries";
import styles from "./WhatHappens.module.css";

export function WhatHappens({ t }: { t: Dictionary["what"] }) {
  return (
    <section className="sec band-pink" id="what" data-section="what">
      <div className="wrap">
        <span className="label kicker">{t.kicker}</span>
        <h2 className={`h2 ${styles.heading}`}>
          {/* One sentence over each column: talks / workshops. */}
          {t.heading.split(/(?<=[.?!])\s+/).map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        <div className={styles.two}>
          <article>
            <h3 className="label">{t.talksTitle}</h3>
            <p>{t.talksBody}</p>
          </article>
          <article>
            <h3 className="label">{t.workshopsTitle}</h3>
            <p>{t.workshopsBody}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
