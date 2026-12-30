import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Delivery Policy",
};

export default function DeliveryPolicyPage() {
  return <InfoPage path="/delivery-policy" />;
}
