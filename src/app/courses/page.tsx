import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Courses & Training" };

export default function Page() {
  return <InfoPage path="/courses" />;
}
