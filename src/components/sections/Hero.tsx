import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { Button } from "../ui/Button";
import { Halftone } from "../ui/Halftone";
import { LanguageSwitch } from "../ui/LanguageSwitch";
import { Sticker } from "../ui/Sticker";
import styles from "./Hero.module.css";

type Props = {
  t: Dictionary["hero"];
  langSwitch: Dictionary["langSwitch"];
  locale: Locale;
};

export function Hero({ t, langSwitch, locale }: Props) {
  return (
    <header className={styles.hero} data-section="hero">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.mast}>
          <span className="label">{t.brand}</span>
          <div className={styles.mastEnd}>
            {t.tagline && <span className={`label ${styles.tagline}`}>{t.tagline}</span>}
            <LanguageSwitch current={locale} t={langSwitch} />
          </div>
        </div>
        <div className={styles.grid}>
          <div>
            <h1 className={styles.display}>{t.headline}</h1>
            <p className={styles.lead}>{t.lead}</p>
            <div className={styles.actions}>
              <Button href="#remind">{t.ctaRemind}</Button>
              <a className={styles.textLink} href="#get-involved">
                {t.ctaInvolve}
              </a>
            </div>
          </div>
          <CrossingArt t={t} />
        </div>
      </div>
      {t.sticker && (
        <Sticker tone="pink" rotate="-4deg" className={styles.sticker}>
          {t.sticker}
        </Sticker>
      )}
    </header>
  );
}

/**
 * Pink TIRANA bar and blue TECH bar crossing, overprinted with multiply.
 * The TIRANA line breaks around the crossing so only TECH sits in the overprint;
 * the gap (2 × 52) is wider than the blue bar's footprint on the pink one (~80).
 */
const CROSS_GAP = 52;

function CrossingArt({ t }: { t: Dictionary["hero"] }) {
  const parts = t.artTirana.split(" · ");
  const half = Math.ceil(parts.length / 2);
  const tiranaLeft = parts.slice(0, half).join(" · ");
  const tiranaRight = parts.slice(half).join(" · ");
  return (
    <div className={styles.art} role="img" aria-label={t.artLabel}>
      <Halftone className={styles.tone} />
      <svg viewBox="0 0 460 460" aria-hidden="true">
        <g transform="rotate(32 230 230)">
          <rect className={styles.p} x="-70" y="194" width="600" height="72" />
          <text className={styles.tInk} x={230 - CROSS_GAP} y="238" textAnchor="end">
            {tiranaLeft}
          </text>
          <text className={styles.tInk} x={230 + CROSS_GAP} y="238" textAnchor="start">
            {tiranaRight}
          </text>
        </g>
        <g transform="rotate(-32 230 230)">
          <rect className={styles.b} x="-70" y="194" width="600" height="72" />
          <text className={styles.tPaper} x="230" y="238" textAnchor="middle" textLength="560" lengthAdjust="spacing">
            {t.artTech}
          </text>
        </g>
      </svg>
    </div>
  );
}
