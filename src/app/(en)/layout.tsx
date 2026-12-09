import { RootDocument } from "@/components/RootDocument";
import { getMetadata } from "@/lib/dictionaries";

export const metadata = getMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
