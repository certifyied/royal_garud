import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Institutional Partnerships" };

export default function Page() {
  return <InfoPage path="/partnerships" />;
}
