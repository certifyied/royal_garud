import type { ReactNode } from "react";
import { wrap, gold, muted, button } from "@/lib/styles";
import { Icon } from "./Icon";
import { Link } from "./Link";
import { Photo } from "./Photo";

export function CTA({
  to,
  children,
  variant = "gold",
}: {
  to: string;
  children: ReactNode;
  variant?: "gold" | "light" | "dark";
}) {
  const tone =
    variant === "light"
      ? "border-white/60 text-white hover:bg-white hover:text-navy"
      : variant === "dark"
        ? "border-navy text-navy hover:bg-navy hover:text-white"
        : "border-gold bg-gold text-[#111b2b] hover:border-[#ebce91] hover:bg-[#ebce91]";
  return (
    <Link to={to} className={`${button} ${tone}`}>
      {children}
      <Icon name="arrow" size={17} />
    </Link>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 text-sm font-bold tracking-[.16em] uppercase ${light ? gold : "text-[#795b24]"}`}
    >
      <span className="h-px w-7 shrink-0 bg-gold" />
      {children}
    </div>
  );
}

export function EnquireBand() {
  return (
    <section className="border-t border-gold/45 bg-[#e9dfc9] py-12">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-6`}>
        <div>
          <Eyebrow>Enquiries</Eyebrow>
          <h2 className="mt-2 font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight font-semibold tracking-[-.045em]">
            What’s your next step in aviation?
          </h2>
        </div>
        <CTA to="/contact" variant="dark">
          Connect With Us
        </CTA>
      </div>
    </section>
  );
}

export function PageHero({
  label,
  title,
  intro,
  image,
}: {
  label: string;
  title: string;
  intro: string;
  image?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-[76px] text-white">
      {image && (
        <>
          <Photo
            key={image}
            name={image}
            alt=""
            priority
            className="absolute inset-0 -z-20 size-full object-cover object-[center_36%] md:left-1/3 md:w-2/3"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#101e35_20%,#101e35e8_52%,#101e3540)]" />
        </>
      )}
      <div className={`${wrap} py-16 sm:py-23`}>
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-3 text-sm text-[#e6eaf0]"
        >
          <Link
            to="/"
            className="inline-flex min-h-11 items-center underline decoration-gold underline-offset-4"
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{label}</span>
        </nav>
        <Eyebrow light>{label}</Eyebrow>
        <h1 className="mt-5 max-w-[850px] font-display text-[clamp(2.75rem,7vw,6.25rem)] leading-[1.01] font-semibold tracking-[-.065em]">
          {title}
        </h1>
        <p className="mt-5 max-w-[650px] text-base leading-[1.75] text-[#e6eaf0] sm:text-lg">
          {intro}
        </p>
      </div>
    </section>
  );
}

export function TopicList({ topics }: { topics: string[][] }) {
  return (
    <div className="mt-8 grid gap-5 md:grid-cols-3">
      {topics.map(([title, text]) => (
        <article
          key={title}
          className="rounded-[4px] border border-[#deded8] border-t-2 border-t-gold bg-white p-6"
        >
          <h3 className="font-display text-xl font-bold tracking-tight">{title}</h3>
          <p className={`mt-3 text-base leading-relaxed ${muted}`}>{text}</p>
        </article>
      ))}
    </div>
  );
}
