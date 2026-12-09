import { RootDocument } from "@/components/RootDocument";
import { getMetadata } from "@/lib/dictionaries";

export const metadata = getMetadata("sq");

export default function AlbanianLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="sq">{children}</RootDocument>;
}
