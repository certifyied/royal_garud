import type { Metadata } from "next";
import { wrap, heading } from "@/lib/styles";
import { PageHero, Eyebrow, EnquireBand } from "@/components/Section";
import { DivisionCards } from "@/components/DivisionCards";

export const metadata: Metadata = { title: "Our Divisions" };

export default function Divisions() {
  return (
    <>
      <PageHero
        label="Our Divisions"
        title="Three divisions. One group."
        intro="Explore how Royal Garud connects aviation education, recruitment and institutional development."
        image="hero"
      />
      <section className={`${wrap} py-16`}>
        <Eyebrow>Our operating businesses</Eyebrow>
        <h2 className={`${heading} mt-5`}>Find the right division.</h2>
        <DivisionCards />
      </section>
      <EnquireBand />
    </>
  );
}
