import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { Hero } from "./sections/Hero";
import { WhatHappens } from "./sections/WhatHappens";
import { WhoItsFor } from "./sections/WhoItsFor";
import { When } from "./sections/When";
import { GetInvolved } from "./sections/GetInvolved";
import { Remind } from "./sections/Remind";
import { Footer } from "./sections/Footer";

export function LandingPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <Hero t={t.hero} langSwitch={t.langSwitch} locale={locale} />
      <WhatHappens t={t.what} />
      <WhoItsFor t={t.who} />
      <When t={t.when} />
      <GetInvolved t={t.involve} />
      <Remind t={t.remind} />
      <Footer t={t.footer} />
    </>
  );
}
