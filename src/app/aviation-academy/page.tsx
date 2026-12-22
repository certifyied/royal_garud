import type { Metadata } from "next";
import { divisions } from "@/data/site";
import { DivisionPage } from "@/components/DivisionPage";

export const metadata: Metadata = { title: "Aviation Academy" };

export default function Page() {
  return <DivisionPage division={divisions[0]} />;
}
