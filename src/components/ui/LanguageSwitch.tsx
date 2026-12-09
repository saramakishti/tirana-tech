"use client";

import { useEffect, type MouseEvent } from "react";
import { localePath, locales, type Locale } from "@/lib/i18n";
import styles from "./LanguageSwitch.module.css";

type Labels = { label: string; en: string; sq: string; enName: string; sqName: string };

const STORAGE_KEY = "txt-scroll";

/** Every top-level block of the page carries data-section, so we can land in the same spot. */
function currentSection() {
  const all = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
  let found = all[0];
  for (const el of all) {
    if (el.getBoundingClientRect().top <= 1) found = el;
  }
  return found;
}

export function LanguageSwitch({ current, t }: { current: Locale; t: Labels }) {
  // Restore position after arriving from the other language.
  useEffect(() => {
    let saved: { key: string; frac: number } | null = null;
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
      saved = raw ? JSON.parse(raw) : null;
    } catch {
      return;
    }
    if (!saved) return;
    const { key, frac } = saved;
    // Wait for web fonts so text reflow doesn't move the target after we scroll.
    document.fonts.ready.then(() => {
      const el = document.querySelector<HTMLElement>(`[data-section="${key}"]`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + frac * el.offsetHeight, behavior: "instant" });
    });
  }, []);

  function onSwitch(e: MouseEvent<HTMLAnchorElement>) {
    const el = currentSection();
    if (!el) return;
    const rect = el.getBoundingClientRect();
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          key: el.dataset.section,
          frac: rect.height ? Math.min(Math.max(-rect.top / rect.height, 0), 1) : 0,
        }),
      );
    } catch {
      // Storage unavailable: land on the section anchor instead.
      if (el.id) e.currentTarget.hash = el.id;
    }
  }

  return (
    <nav aria-label={t.label} className={styles.switch}>
      {locales.map((l) =>
        l === current ? (
          <span key={l} className={`label ${styles.item} ${styles.current}`} aria-current="page">
            {t[l]}
          </span>
        ) : (
          <a
            key={l}
            href={localePath[l]}
            hrefLang={l}
            lang={l}
            className={`label ${styles.item}`}
            onClick={onSwitch}
          >
            <span className={styles.sr}>{l === "en" ? t.enName : t.sqName}</span>
            <span aria-hidden="true">{t[l]}</span>
          </a>
        ),
      )}
    </nav>
  );
}
