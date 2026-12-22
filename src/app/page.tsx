import type { Metadata } from "next";
import { divisions, divisionPath, info } from "@/data/site";
import { wrap, gold, muted, heading } from "@/lib/styles";
import { Icon } from "@/components/Icon";
import { Link } from "@/components/Link";
import { Photo } from "@/components/Photo";
import { CTA, Eyebrow, TopicList, EnquireBand } from "@/components/Section";
import { DivisionCards } from "@/components/DivisionCards";

export const metadata: Metadata = {
  title: "Precision That Rises Above",
};

function Hero() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[665px] items-center overflow-hidden bg-[#0b1729] pt-[76px] text-white lg:min-h-[690px]"
      >
        <Photo
          name="hero"
          alt=""
          priority
          className="absolute inset-0 -z-20 size-full object-cover object-[61%_center] lg:object-[center_49%]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,18,34,.92),rgba(8,18,34,.76)_35%,rgba(8,18,34,.23)_73%,rgba(8,18,34,.11)),linear-gradient(0deg,rgba(8,18,34,.8),transparent_36%)]" />
        <div className={`${wrap} relative py-20 sm:py-24`}>
          <div className="max-w-[720px] motion-safe:animate-[arrive_.75s_ease-out_both]">
            <Eyebrow light>Royal Garud Aviation Ventures</Eyebrow>
            <h1
              id="hero-title"
              className="mt-6 font-display text-[clamp(3.1rem,7.05vw,7.15rem)] leading-[.96] font-semibold tracking-[-.07em]"
            >
              Precision that
              <br />
              <span className={gold}>rises above.</span>
            </h1>
            <p className="mt-7 max-w-[625px] text-[clamp(1.06rem,1.6vw,1.42rem)] leading-snug font-semibold tracking-[-.018em]">
              Building pathways across aviation, education and industry.
            </p>
            <p className="mt-3.5 max-w-[520px] text-[15px] leading-[1.75] text-[#e6eaf0] sm:text-base">
              Royal Garud Aviation Ventures Pvt. Ltd. brings together professional training, talent
              development and strategic institutional partnerships under one corporate identity.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTA to="/divisions">Explore Our Divisions</CTA>
              <CTA to="/contact" variant="light">
                Connect With Us
              </CTA>
            </div>
          </div>
          <div className="absolute right-[5.55%] bottom-2 hidden items-center gap-3 text-xs font-bold tracking-[.18em] text-white sm:flex">
            <span className={gold}>01</span>
            <span className="h-px w-12 bg-gold" /> THE GROUP
          </div>
        </div>
      </section>
      <nav
        aria-label="Business divisions"
        className="border-y border-white/12 bg-[#14243b] text-white"
      >
        <div className={`${wrap} grid md:grid-cols-3`}>
          {divisions.map((d, i) => (
            <Link
              key={d.id}
              to={divisionPath(d.id)}
              className="group flex min-h-[82px] items-center gap-4 border-b border-white/14 py-4 transition-colors last:border-b-0 hover:bg-white/5 md:min-h-[104px] md:border-r md:border-b-0 md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0 xl:gap-5 xl:px-8"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-[3px] border border-gold/45 text-[#e0bd76]">
                <Icon name={d.id} size={23} />
              </span>
              <span className="min-w-0 grow">
                <span className="block font-display text-base font-bold">{d.name}</span>
                <span className="mt-0.5 block text-sm text-[#ced7e4]">{d.category}</span>
              </span>
              <span className={`${gold} shrink-0 transition-transform group-hover:translate-x-1`}>
                <Icon name="arrow" size={17} />
              </span>
              <span className="sr-only">Division {i + 1}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <section className="bg-ivory py-18 sm:py-24">
        <div className={`${wrap} grid gap-6 md:grid-cols-[1.13fr_1fr] md:gap-16`}>
          <div>
            <Eyebrow>About Royal Garud</Eyebrow>
            <h2 className={`${heading} mt-5 max-w-[650px]`}>
              One vision. <br className="hidden sm:block" />
              Three distinct divisions.
            </h2>
          </div>
          <div className="md:self-end">
            <p className={`max-w-[535px] text-base leading-[1.8] ${muted}`}>
              Royal Garud Aviation Ventures is an aviation-focused group connecting education,
              talent and industry. Our three divisions help people prepare for aviation careers and
              give employers and institutions a partner in developing their workforce.
            </p>
            <Link
              to="/about"
              className="mt-3 inline-flex min-h-11 items-center gap-3 text-sm font-bold text-navy hover:text-[#795b24]"
            >
              Discover Our Story <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className={`${wrap} py-18 sm:py-24`}>
        <Eyebrow>Our business divisions</Eyebrow>
        <h2 className={`${heading} mt-5`}>From ambition to industry.</h2>
        <DivisionCards />
      </section>
      <section className="bg-navy py-18 text-white sm:py-24">
        <div className={wrap}>
          <Eyebrow light>Our expertise</Eyebrow>
          <h2 className={`${heading} mt-5 max-w-[740px]`}>Why choose Royal Garud?</h2>
          <div className="mt-9 grid gap-8 md:grid-cols-3">
            {[
              [
                "Industry-aligned training",
                "Build practical skills around the service, communication and professional standards aviation employers expect.",
              ],
              [
                "Career and recruitment support",
                "Get help preparing for aviation roles, or work with our Placement Cell to find talent for your organisation.",
              ],
              [
                "Programme collaboration",
                "Work with us to design training around your learners, teams and institutional goals.",
              ],
            ].map(([title, text], i) => (
              <article key={title} className="border-t border-white/25 pt-6">
                <span className={`text-sm font-bold ${gold}`}>0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#d4deeb]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ivory py-18 sm:py-24">
        <div className={wrap}>
          <Eyebrow>Vision, mission & philosophy</Eyebrow>
          <h2 className={`${heading} mt-5`}>What guides our work</h2>
          <TopicList topics={info["/about"].topics} />
        </div>
      </section>
      <section
        className={`${wrap} grid items-center gap-8 py-18 md:grid-cols-2 md:gap-14 sm:py-24`}
      >
        <Photo
          name="solutions"
          alt="Professionals meeting in a boardroom overlooking an airport"
          className="aspect-[1.45] w-full rounded-[4px] object-cover"
        />
        <div>
          <Eyebrow>Institutional & industry partnerships</Eyebrow>
          <h2 className={`${heading} mt-5`}>Build aviation capability together.</h2>
          <p className={`mt-5 mb-6 max-w-xl text-base leading-relaxed ${muted}`}>
            {info["/partnerships"].intro}
          </p>
          <CTA to="/partnerships" variant="dark">
            Explore Partnerships
          </CTA>
        </div>
      </section>
      <EnquireBand />
    </>
  );
}
