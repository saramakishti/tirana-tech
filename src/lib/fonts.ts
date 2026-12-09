import { Bricolage_Grotesque, Space_Mono } from "next/font/google";

// Variable font: covers the 400/700/800 weights in use and keeps the optical-size
// axis the reference loads (opsz 12..96). next/font only allows `axes` on the
// full variable weight, so a 400/700/800 static subset would lose opsz.
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-bricolage",
});

export const spaceMono = Space_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-space-mono",
});
