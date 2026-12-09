import type { Dictionary } from "@/lib/dictionaries";
import { CONTACT_EMAIL } from "@/lib/site";
import { InvolveWays } from "./InvolveWays";
import styles from "./GetInvolved.module.css";

export function GetInvolved({ t }: { t: Dictionary["involve"] }) {
  return (
    <section className={`sec ${styles.involve}`} id="get-involved" data-section="get-involved">
      <div className="wrap">
        <span className="label kicker">{t.kicker}</span>
        <h2 className="h2">{t.heading}</h2>
        <p>{t.body}</p>
        <InvolveWays ways={[t.speak, t.sponsor, t.organize]} contact={t.contact} email={CONTACT_EMAIL} />
      </div>
    </section>
  );
}
