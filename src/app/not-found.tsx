import { wrap } from "@/lib/styles";
import { PageHero, CTA } from "@/components/Section";

export default function NotFound() {
  return (
    <>
      <PageHero
        label="Page not found"
        title="This page isn’t available."
        intro="The page may have moved or the address may be incorrect."
      />
      <div className={`${wrap} py-12`}>
        <CTA to="/" variant="dark">
          Return Home
        </CTA>
      </div>
    </>
  );
}
