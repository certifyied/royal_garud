import type { Metadata } from "next";
import { audiences } from "@/data/site";
import { wrap } from "@/lib/styles";
import { PageHero } from "@/components/Section";
import { Icon } from "@/components/Icon";
import { Link } from "@/components/Link";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = { title: "Contact Us" };

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const { type } = await searchParams;
  const id = Array.isArray(type) ? type[0] : type;
  const audience = audiences.find((a) => a.id === id) ?? audiences[0];
  return (
    <>
      <PageHero
        label="Contact Us"
        title="Connect with Royal Garud."
        intro="Choose the enquiry that best matches your needs, whether you’re exploring training, a career, recruitment support or a partnership."
      />
      <section className="bg-ivory py-14 sm:py-20">
        <div className={`${wrap} grid gap-8 md:grid-cols-[220px_1fr] lg:grid-cols-[270px_1fr]`}>
          <nav
            aria-label="Enquiry types"
            className="flex flex-wrap content-start gap-2 md:flex-col"
          >
            {audiences.map((a) => (
              <Link
                key={a.id}
                to={`/contact?type=${a.id}`}
                scroll={false}
                active={a.id === audience.id}
                className={`flex min-h-11 items-center justify-between gap-2 rounded-[3px] border px-4 text-sm font-bold ${a.id === audience.id ? "border-navy bg-navy text-white" : "border-[#bfc2c4] bg-white hover:border-navy"}`}
              >
                {a.name}
                <Icon name="arrow" size={15} />
              </Link>
            ))}
          </nav>
          <EnquiryForm key={audience.id} audience={audience} />
        </div>
      </section>
    </>
  );
}
