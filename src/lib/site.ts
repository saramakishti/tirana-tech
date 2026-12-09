/** Contact address shown in the "Get involved" panel. Swap it here, once. */
export const CONTACT_EMAIL = "[YOUR EMAIL ADDRESS]";

/** Base URL for canonical and hreflang links. Set NEXT_PUBLIC_SITE_URL in production. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
