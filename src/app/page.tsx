import type { Metadata } from "next";
import { brand, info } from "@/data/site";
import {
  getActiveJobNotifications,
  getActiveNotifications,
  getPublishedCourses,
  getPublishedTestimonials,
} from "@/lib/supabase/queries";
import { wrap, gold, muted, heading } from "@/lib/styles";
import { Icon } from "@/components/Icon";
import { Link } from "@/components/Link";
import { Photo } from "@/components/Photo";
import { CTA, Eyebrow, TopicList, EnquireBand } from "@/components/Section";
import { DivisionCards } from "@/components/DivisionCards";
import { HeroScrollytelling } from "@/components/HeroScrollytelling";
import { SubscriberBand } from "@/components/SubscriberBand";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Precision That Rises Above",
};

export default async function Home() {
  const [notifications, courses, jobs, testimonials] = await Promise.all([
    getActiveNotifications(),
    getPublishedCourses(),
    getActiveJobNotifications(),
    getPublishedTestimonials(),
  ]);

  const featuredCourses = courses.slice(0, 3);
  const featuredJobs = jobs.slice(0, 3);

  return (
    <>
      <HeroScrollytelling notifications={notifications} />

      {/* Main Content Anchor */}
      <div id="main-content" className="scroll-mt-20">
        {/* 1. The Foundation of Our Identity — Pure White for seamless cloud transition */}
        <section className="bg-white py-18 sm:py-24">
          <div className={wrap}>
            <Reveal>
              <div className="grid gap-6 md:grid-cols-[1.13fr_1fr] md:gap-16">
                <div>
                  <Eyebrow>The Foundation of Our Identity</Eyebrow>
                  <h2 className={`${heading} mt-5 max-w-[650px]`}>
                    An identity without boundaries.
                  </h2>
                </div>
                <div className="md:self-end">
                  <p className={`max-w-[535px] text-base leading-[1.8] ${muted}`}>
                    {brand.legalName} is conceived as a parent organisation with the flexibility to
                    establish, develop and manage multiple business verticals under one unified
                    corporate identity — representing not merely what we do today, but the
                    possibilities we intend to create tomorrow.
                  </p>
                  <Link
                    to="/about"
                    className="mt-3 inline-flex min-h-11 items-center gap-3 text-sm font-bold text-navy hover:text-[#795b24]"
                  >
                    Discover Our Identity & Principles <Icon name="arrow" size={17} />
                  </Link>
                </div>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {brand.nameElements.map((item, idx) => (
                <Reveal key={item.word} delay={idx * 100}>
                  <article className="h-full rounded-[4px] border border-[#deded8] border-t-2 border-t-gold bg-ivory p-7 transition-transform duration-300 hover:-translate-y-1">
                    <p className="text-xs font-bold tracking-[0.18em] text-[#795b24] uppercase">
                      {item.meaning}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                      {item.word}
                    </h3>
                    <p className={`mt-3 text-base leading-relaxed ${muted}`}>{item.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Corporate Structure — Three Strategic Divisions */}
        <section className="border-t border-[#ecece6] bg-ivory py-18 sm:py-24">
          <div className={wrap}>
            <Reveal>
              <Eyebrow>Our Corporate Structure</Eyebrow>
              <h2 className={`${heading} mt-5`}>One parent identity. Multiple areas of expertise.</h2>
            </Reveal>
            <Reveal delay={120}>
              <DivisionCards />
            </Reveal>
          </div>
        </section>

        {/* 3. Featured Courses (Royal Garud Aviation Academy) */}
        <section className="border-t border-[#deded8] bg-white py-18 sm:py-24">
          <div className={wrap}>
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Eyebrow>Aviation Academy</Eyebrow>
                  <h2 className={`${heading} mt-5`}>Career-oriented training programmes.</h2>
                </div>
                <CTA to="/courses" variant="dark">
                  View All Courses
                </CTA>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {featuredCourses.map((course, idx) => (
                <Reveal key={course.id} delay={idx * 100}>
                  <article className="flex h-full flex-col rounded-[4px] border border-[#deded8] bg-ivory p-7 transition-transform duration-300 hover:-translate-y-1">
                    <span className="text-xs font-bold tracking-[0.16em] text-[#795b24] uppercase">
                      {course.category}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight">
                      {course.title}
                    </h3>
                    <p className={`mt-3 flex-1 text-base leading-relaxed ${muted}`}>
                      {course.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#deded8] pt-4 text-sm font-semibold">
                      <span>{course.fee_display ?? "Enquire for Details"}</span>
                      <Link
                        to={`/contact?type=student&course=${encodeURIComponent(course.title)}`}
                        className="inline-flex items-center gap-1.5 text-navy hover:text-[#795b24]"
                      >
                        Enquire <Icon name="arrow" size={14} />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Core Values & Defining Principles */}
        <section className="bg-navy py-18 text-white sm:py-24">
          <div className={wrap}>
            <Reveal>
              <Eyebrow light>Our Core Values</Eyebrow>
              <h2 className={`${heading} mt-5 max-w-[740px]`}>
                Standards that define every engagement.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {brand.coreValues.map((val, i) => (
                <Reveal key={val.title} delay={(i % 3) * 90}>
                  <article className="border-t border-white/25 pt-6">
                    <span className={`text-sm font-bold ${gold}`}>0{i + 1}</span>
                    <h3 className="mt-4 font-display text-xl font-bold">{val.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-[#d4deeb]">
                      {val.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Latest Job Notifications (Placement Cell Feed) */}
        <section className={`${wrap} py-18 sm:py-24`}>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>Placement Cell · Job Notifications</Eyebrow>
                <h2 className={`${heading} mt-5`}>Active aviation career pathways.</h2>
              </div>
              <CTA to="/careers" variant="dark">
                All Career Notifications
              </CTA>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredJobs.map((job, idx) => (
              <Reveal key={job.id} delay={idx * 100}>
                <article className="flex h-full flex-col rounded-[4px] border border-[#deded8] border-l-4 border-l-gold bg-white p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold tracking-wider text-[#795b24] uppercase">
                    <span>{job.category}</span>
                    <span>{job.location}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold">{job.title}</h3>
                  <p className={`mt-3 flex-1 text-base leading-relaxed ${muted}`}>{job.summary}</p>
                  <Link
                    to="/contact?type=job-seeker"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-[#795b24]"
                  >
                    Apply / Enquire <Icon name="arrow" size={15} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 6. Vision, Mission & Philosophy */}
        <section className="bg-ivory py-18 sm:py-24">
          <div className={wrap}>
            <Reveal>
              <Eyebrow>Vision, Mission & Philosophy</Eyebrow>
              <h2 className={`${heading} mt-5`}>What guides Royal Garud</h2>
            </Reveal>
            <Reveal delay={100}>
              <TopicList topics={info["/about"].topics} />
            </Reveal>
          </div>
        </section>

        {/* 7. Institutional & Industry Partnerships */}
        <section
          className={`${wrap} grid items-center gap-8 py-18 md:grid-cols-2 md:gap-14 sm:py-24`}
        >
          <Reveal>
            <Photo
              name="solutions"
              alt="Professionals meeting in a boardroom overlooking an airport"
              className="aspect-[1.45] w-full rounded-[4px] object-cover"
            />
          </Reveal>
          <Reveal delay={120}>
            <div>
              <Eyebrow>Royal Garud Aviation Solutions</Eyebrow>
              <h2 className={`${heading} mt-5`}>Build aviation capability together.</h2>
              <p className={`mt-5 mb-6 max-w-xl text-base leading-relaxed ${muted}`}>
                {info["/partnerships"].intro}
              </p>
              <CTA to="/partnerships" variant="dark">
                Explore Partnerships
              </CTA>
            </div>
          </Reveal>
        </section>

        {/* 8. Testimonials */}
        <section className="border-t border-[#deded8] bg-white py-18 sm:py-24">
          <div className={wrap}>
            <Reveal>
              <Eyebrow>Voices & Perspectives</Eyebrow>
              <h2 className={`${heading} mt-5`}>Trusted by learners and partners.</h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonials.slice(0, 3).map((t, idx) => (
                <Reveal key={t.id} delay={idx * 100}>
                  <blockquote className="flex h-full flex-col justify-between rounded-[4px] border border-[#deded8] bg-ivory p-7 transition-transform duration-300 hover:-translate-y-1">
                    <p className="text-base leading-relaxed text-navy">“{t.quote}”</p>
                    <footer className="mt-5 border-t border-[#deded8] pt-4">
                      <p className="font-display text-sm font-bold">{t.author_name}</p>
                      <p className={`text-xs ${muted}`}>
                        {t.role_or_batch} · {t.division}
                      </p>
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Subscriber Signup */}
        <Reveal>
          <SubscriberBand />
        </Reveal>

        {/* 10. Enquire CTA Band */}
        <EnquireBand />
      </div>
    </>
  );
}
