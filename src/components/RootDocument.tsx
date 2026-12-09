import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { bricolage, spaceMono } from "@/lib/fonts";
import { BOOT_SCRIPT } from "@/lib/motion";
import "@/app/globals.css";

/** Shared <html>/<body> for both language root layouts. */
export function RootDocument({ lang, children }: { lang: Locale; children: ReactNode }) {
  return (
    <html
      lang={lang}
      className={`${bricolage.variable} ${spaceMono.variable}`}
      // The boot script adds classes to <html> before React hydrates.
      suppressHydrationWarning
    >
      <body>
        {/* Runs before first paint: marks JS on, arms the 2.5s show-everything fallback. */}
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
