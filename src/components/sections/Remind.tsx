import type { Dictionary } from "@/lib/dictionaries";
import { Sticker } from "../ui/Sticker";
import { RemindForm } from "./RemindForm";
import styles from "./Remind.module.css";

export function Remind({ t }: { t: Dictionary["remind"] }) {
  return (
    <section className={`sec band-pink ${styles.remind}`} id="remind" data-section="remind">
      {t.sticker && (
        <Sticker tone="blue" rotate="4deg" className={styles.sticker}>
          {t.sticker}
        </Sticker>
      )}
      <div className={`wrap ${styles.grid}`}>
        <div>
          <span className="label kicker">{t.kicker}</span>
          <h2 className="h2">{t.heading}</h2>
          <p>{t.body}</p>
        </div>
        <div>
          <RemindForm t={t} />
        </div>
      </div>
    </section>
  );
}
