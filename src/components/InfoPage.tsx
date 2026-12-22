import { info, type InfoPath } from "@/data/site";
import { wrap } from "@/lib/styles";
import { PageHero, TopicList, CTA } from "./Section";

export function InfoPage({ path }: { path: InfoPath }) {
  const page = info[path];
  return (
    <>
      <PageHero label={page.label} title={page.title} intro={page.intro} />
      <section className={`${wrap} py-14 sm:py-20`}>
        <h2 className="font-display text-3xl font-bold tracking-tight">
          {path === "/about" ? "What guides our work" : "What to know"}
        </h2>
        <TopicList topics={page.topics} />
        <div className="mt-8 flex flex-wrap gap-3">
          <CTA to={page.cta} variant="dark">
            {page.action}
          </CTA>
          {path === "/careers" && (
            <CTA to="/contact?type=employer" variant="dark">
              Employer enquiry
            </CTA>
          )}
        </div>
      </section>
    </>
  );
}
