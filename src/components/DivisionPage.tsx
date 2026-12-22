import type { Division } from "@/data/site";
import { wrap, heading } from "@/lib/styles";
import { PageHero, Eyebrow, CTA, EnquireBand } from "./Section";
import { Icon } from "./Icon";

export function DivisionPage({ division }: { division: Division }) {
  return (
    <>
      <PageHero
        label={division.category}
        title={`Royal Garud ${division.name}`}
        intro={division.description}
        image={division.id}
      />
      <section className={`${wrap} py-16 sm:py-22`}>
        <Eyebrow>Capabilities</Eyebrow>
        <h2 className={`${heading} mt-5`}>How we can help.</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {division.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-3 border border-[#deded8] bg-ivory p-5 font-semibold"
            >
              <span className="text-[#795b24]">
                <Icon name={division.id} />
              </span>
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <CTA to={division.next} variant="dark">
            {division.action}
          </CTA>
        </div>
      </section>
      <EnquireBand />
    </>
  );
}
