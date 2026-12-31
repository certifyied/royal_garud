"use client";

import { useEffect, useRef, useState } from "react";
import type { MarqueeNotification } from "@/data/site";
import { brand, divisions, divisionPath } from "@/data/site";
import { wrap, gold } from "@/lib/styles";
import { Icon } from "./Icon";
import { Link } from "./Link";
import { CTA, Eyebrow } from "./Section";

/* =========================================
   HERO BACKGROUND FRAMES
========================================= */

const HERO_FRAMES = [
  {
    src: "/aviation/hero.webp",
    alt: "Commercial aircraft ascending through golden-hour clouds",
  },
  {
    src: "/aviation/hero-orbit.jpg",
    alt: "Camera banking around the aircraft nose and wing",
  },
  {
    src: "/aviation/hero-cockpit-entry.jpg",
    alt: "Approaching the illuminated flight deck windshield",
  },
  {
    src: "/aviation/hero-pilot-backview.jpg",
    alt: "Pilot back-view inside the cockpit overlooking the horizon",
  },
];

/* =========================================
   HERO CONTENT
========================================= */

const HERO_BEATS = [
  {
    index: "01",
    label: "Exterior Ascent",
    eyebrow: "Excellence in Aviation",
    titleTop: "Precision that",
    titleGold: "rises above.",
    subtitle:
      "L’excellence prend son envol. — Excellence takes flight.",
    body:
      "A unified aviation enterprise connecting education, talent acquisition and institutional partnerships under one corporate identity.",
  },
  {
    index: "02",
    label: "The Spirit of Garud",
    eyebrow: "The Spirit of Garud",
    titleTop: "Heritage, discipline",
    titleGold: "& global vision.",
    subtitle:
      "Royal prestige · Garud courage · Aviation opportunity.",
    body:
      "Inspired by Garuda, we pursue high professional standards, global collaboration and the transformative potential of human talent.",
  },
  {
    index: "03",
    label: "Inside the Flight Deck",
    eyebrow: "Three Strategic Divisions",
    titleTop: "One identity.",
    titleGold: "Three divisions.",
    subtitle:
      "Aviation Academy · Placement Cell · Aviation Solutions.",
    body:
      "From practical cabin and airport training to pan-India workforce coordination and college partnerships, every pathway is built for industry readiness.",
  },
];

/* =========================================
   FRAME OPACITY CALCULATION
========================================= */

function frameOpacity(
  progress: number,
  index: number,
  total: number
): number {
  const step = 1 / (total - 1);
  const center = index * step;
  const dist = Math.abs(progress - center);

  if (index === 0 && progress <= center) return 1;

  if (index === total - 1 && progress >= center) return 1;

  return Math.max(0, Math.min(1, 1 - dist / step));
}

/* =========================================
   HERO SCROLLYTELLING COMPONENT
========================================= */

export function HeroScrollytelling({
  notifications,
}: {
  notifications: MarqueeNotification[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  /* =========================================
     SCROLL ANIMATION
  ========================================= */

  useEffect(() => {
    const mq = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    setReducedMotion(mq.matches);

    const onMqChange = () => {
      setReducedMotion(mq.matches);
    };

    mq.addEventListener("change", onMqChange);

    let rafId = 0;

    const updateScroll = () => {
      const el = trackRef.current;

      if (!el) return;

      const rect = el.getBoundingClientRect();

      const totalScrollable = Math.max(
        1,
        el.offsetHeight - window.innerHeight
      );

      const current = Math.min(
        Math.max(-rect.top, 0),
        totalScrollable
      );

      setProgress(current / totalScrollable);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);

      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll, {
      passive: true,
    });

    return () => {
      mq.removeEventListener("change", onMqChange);

      window.removeEventListener("scroll", onScroll);

      window.removeEventListener("resize", onScroll);

      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const activeBeatIndex =
    progress < 0.33 ? 0 : progress < 0.67 ? 1 : 2;

  const activeBeat = HERO_BEATS[activeBeatIndex];

  /* =========================================
     SCROLL TO MAIN CONTENT
  ========================================= */

  const scrollToMain = () => {
    const target = document.getElementById("main-content");

    if (target) {
      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <>
      {/* =========================================
          CINEMATIC HERO SECTION
      ========================================= */}

      <section
        ref={trackRef}
        aria-labelledby="hero-title"
        className={`relative bg-[#0b1729] text-white ${
          reducedMotion
            ? "min-h-[680px]"
            : "h-[260vh]"
        }`}
      >
        <div
          className={`${
            reducedMotion
              ? "relative min-h-[680px]"
              : "sticky top-0 h-[100dvh]"
          } isolate flex items-center overflow-hidden
            pt-[100px] pb-6
            lg:pt-[120px] lg:pb-8`}
        >
          {/* =========================================
              CINEMATIC BACKGROUND IMAGES
          ========================================= */}

          <div
            className="absolute inset-0 -z-20 overflow-hidden"
            aria-hidden="true"
          >
            {HERO_FRAMES.map((frame, i) => {
              const opacity = reducedMotion
                ? i === 0
                  ? 1
                  : 0
                : frameOpacity(
                    progress,
                    i,
                    HERO_FRAMES.length
                  );

              const scale = reducedMotion
                ? 1
                : 1 + progress * 0.08 + i * 0.015;

              return (
                <img
                  key={frame.src}
                  src={frame.src}
                  alt=""
                  loading={i === 0 ? "eager" : "lazy"}
                  style={{
                    opacity,
                    transform: `scale(${scale.toFixed(4)})`,
                  }}
                  className="absolute inset-0 size-full object-cover will-change-[opacity,transform]"
                />
              );
            })}
          </div>

          {/* =========================================
              PREMIUM DARK OVERLAY
          ========================================= */}

          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,18,34,0.90) 0%, rgba(8,18,34,0.70) 42%, rgba(8,18,34,0.26) 78%, rgba(8,18,34,0.14) 100%), linear-gradient(0deg, rgba(8,18,34,0.78) 0%, transparent 40%)",
            }}
          />

          {/* =========================================
              HERO CONTENT
          ========================================= */}

          <div className={`${wrap} relative z-10 w-full`}>
            <div
              key={activeBeat.index}
              className="max-w-[680px] motion-safe:animate-[arrive_.45s_ease-out_both]"
            >
              {/* Eyebrow Heading */}

              <Eyebrow light>
                {activeBeat.eyebrow}
              </Eyebrow>

              {/* Main Hero Heading */}

              <h1
                id="hero-title"
                className="mt-5 font-display text-[clamp(2.35rem,4.5vw,4.2rem)] leading-[1.08] font-semibold tracking-[-0.045em]"
              >
                {activeBeat.titleTop}

                <br />

                <span className={gold}>
                  {activeBeat.titleGold}
                </span>
              </h1>

              {/* Hero Subtitle */}

              <p className="mt-5 max-w-[580px] text-[clamp(1rem,1.35vw,1.22rem)] leading-snug font-semibold tracking-[-0.01em] text-[#f5e7c7]">
                {activeBeat.subtitle}
              </p>

              {/* Hero Description */}

              <p className="mt-3 max-w-[520px] text-[15px] leading-[1.7] text-[#e6eaf0] sm:text-base">
                {activeBeat.body}
              </p>

              {/* =========================================
                  CALL TO ACTION BUTTONS
              ========================================= */}

              <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-8 lg:gap-4">
                <CTA to="/divisions">
                  Explore Our Divisions
                </CTA>

                <CTA to="/contact" variant="light">
                  Connect With Us
                </CTA>
              </div>
            </div>

            {/* =========================================
                SCROLL PROGRESS INDICATOR
            ========================================= */}

            <div
              aria-hidden="true"
              className="mt-7 flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-white/85 lg:mt-9 lg:gap-4"
            >
              {/* Slide Number */}

              <span className={gold}>
                {activeBeat.index}
              </span>

              {/* Progress Bar */}

              <div className="h-1 w-20 shrink-0 overflow-hidden rounded-full bg-white/20 sm:w-32">
                <div
                  className="h-full bg-gold transition-[width] duration-150"
                  style={{
                    width: `${Math.max(
                      10,
                      Math.round(progress * 100)
                    )}%`,
                  }}
                />
              </div>

              {/* Slide Label */}

              <span className="uppercase">
                {activeBeat.label}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          LIVE UPDATES MARQUEE
      ========================================= */}

      <section
        aria-label="Latest aviation updates"
        className="relative z-30 border-b border-[#ecece6] bg-white text-navy"
      >
        <div
          className={`${wrap} flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:gap-6`}
        >
          {/* Live Updates Label */}

          <div className="flex shrink-0 items-center gap-2.5">
            <span
              className="inline-block size-2 animate-pulse rounded-full bg-gold"
              aria-hidden="true"
            />

            <span className="text-xs font-bold tracking-[0.18em] text-[#795b24] uppercase">
              Live Updates
            </span>
          </div>

          {/* Marquee Content */}

          <div className="marquee-viewport relative min-w-0 flex-1 overflow-hidden">
            <div className="marquee-track flex w-max items-center gap-8">
              {[...notifications, ...notifications].map(
                (item, idx) => (
                  <Link
                    key={`${item.id}-${idx}`}
                    to={item.link_url || "/careers"}
                    className="inline-flex items-center gap-2.5 text-sm text-[#434e5e] transition-colors hover:text-navy"
                  >
                    <span className="rounded-[2px] border border-gold/60 bg-ivory px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#795b24] uppercase">
                      {item.badge}
                    </span>

                    <span className="font-semibold text-navy">
                      {item.title}:
                    </span>

                    <span>{item.message}</span>
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Scroll to Main Content */}

          <button
            type="button"
            onClick={scrollToMain}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-[3px] border border-navy/25 bg-ivory px-3.5 py-1.5 text-xs font-bold tracking-wider text-navy uppercase transition-colors hover:border-gold hover:bg-gold lg:self-auto"
          >
            Scroll to Main Content

            <Icon name="down" size={14} />
          </button>
        </div>
      </section>

      {/* =========================================
          THREE STRATEGIC DIVISIONS
      ========================================= */}

      <nav
        aria-label="Business divisions"
        className="border-b border-white/12 bg-[#14243b] text-white"
      >
        <div className={`${wrap} grid md:grid-cols-3`}>
          {divisions.map((d, i) => (
            <Link
              key={d.id}
              to={divisionPath(d.id)}
              className="group flex min-h-[88px] items-center gap-4 border-b border-white/14 py-4 transition-colors last:border-b-0 hover:bg-white/5 md:min-h-[108px] md:border-r md:border-b-0 md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0 xl:gap-5 xl:px-8"
            >
              {/* Division Icon */}

              <span className="grid size-12 shrink-0 place-items-center rounded-[3px] border border-gold/45 text-[#e0bd76]">
                <Icon name={d.id} size={23} />
              </span>

              {/* Division Name */}

              <span className="min-w-0 grow">
                <span className="block font-display text-base font-bold">
                  {d.shortName}
                </span>

                <span className="mt-0.5 block text-sm text-[#ced7e4]">
                  {d.category}
                </span>
              </span>

              {/* Division Arrow */}

              <span
                className={`${gold} shrink-0 transition-transform group-hover:translate-x-1`}
              >
                <Icon name="arrow" size={17} />
              </span>

              <span className="sr-only">
                Division {i + 1}
              </span>
            </Link>
          ))}
        </div>
      </nav>

      <span className="sr-only">
        {brand.legalName}
      </span>
    </>
  );
}