import type { Metadata } from "next";
import { getPublishedGallery } from "@/lib/supabase/queries";
import { wrap, muted } from "@/lib/styles";
import { PageHero, EnquireBand } from "@/components/Section";

export const metadata: Metadata = {
  title: "Gallery",
};

export default async function GalleryPage() {
  const items = await getPublishedGallery();
  return (
    <>
      <PageHero
        label="Gallery"
        title="Inside Royal Garud."
        intro="A visual overview of our corporate identity, aviation training environment, placement readiness and institutional collaborations."
        image="hero"
      />
      <section className={`${wrap} py-18 sm:py-24`}>
        <div className="grid gap-8 md:grid-cols-2">
          {items.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-[4px] border border-[#deded8] bg-white"
            >
              <img
                src={item.image_url}
                alt={item.title}
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="p-6">
                <span className="text-xs font-bold tracking-[0.16em] text-[#795b24] uppercase">
                  {item.category}
                </span>
                <h2 className="mt-1 font-display text-xl font-bold">{item.title}</h2>
                <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <EnquireBand />
    </>
  );
}
