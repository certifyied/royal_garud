import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = { title: "About Us" };

export default function Page() {
  return <InfoPage path="/about" />;
}
