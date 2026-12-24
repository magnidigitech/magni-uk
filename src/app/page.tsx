import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { projects, verifiedClients } from "@/data/projects";
import { insights } from "@/data/insights";
import {
  approachSteps,
  portfolioResults,
  verifiedTestimonials,
} from "@/data/site-data";
import { CountUp, Reveal } from "@/components/MotionPrimitives";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { IndustriesShowcase } from "@/components/IndustriesShowcase";
import { FinalCta } from "@/components/FinalCta";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Magni Digitech UK — Digital Marketing & Web Design Agency Edinburgh",
  description:
    "Independent creative, digital marketing and technology agency in Edinburgh, Scotland. Branding, websites, e-commerce, SEO, Google & Meta ads, and custom software for UK businesses.",
  path: "",
  keywords: [
    "digital marketing agency Edinburgh",
    "web design Edinburgh",
    "SEO agency Edinburgh",
    "website development Scotland",
    "branding agency Edinburgh",
    "PPC agency Edinburgh",
    "digital marketing West Lothian",
  ],
});

export default function HomePage() {
  return (
    <>
      {/* SECTION 01 — HERO */}
      <section className="pt-14 pb-16 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28 border-b border-black/10">
        <div className="container-editorial">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 text-[13px] md:text-[14px] font-medium text-[#4A4945] mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C2302A]" />
              Independent digital agency · Edinburgh, Scotland
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="heading-hero max-w-[15ch] text-[#111110]">
              We build brands,
              <br />
              digital experiences
              <br />
              and better businesses.
            </h1>
          </Reveal>

          <div className="mt-9 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal delay={0.1} className="lg:col-span-6">
              <p className="text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-[1.6] text-[#4A4945] max-w-xl">
                From branding and websites to advertising and technology, we help
                businesses attract customers, grow their presence and achieve
                measurable results.
              </p>
            </Reveal>

            <Reveal
              delay={0.14}
              className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-4 sm:gap-6"
            >
              <Link
                href="/start-a-project"
                className="group inline-flex items-center gap-2 bg-[#C2302A] text-white text-[15px] font-medium px-7 py-4 rounded-[4px] hover:bg-[#9E2520] transition-colors"
              >
                Start a project
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href="#selected-work"
                className="group inline-flex items-center gap-2 text-[15px] font-medium text-[#111110] hover:text-[#C2302A] transition-colors py-2"
              >
                Explore our work
                <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </Reveal>
          </div>

          {/* Curated Portfolio Visual Showcase */}
          <Reveal delay={0.18} className="mt-14 md:mt-18">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
              <Link
                href="/work/st-anns-college-for-women"
                className="md:col-span-8 group relative aspect-[16/10] overflow-hidden rounded-[6px] bg-[#ECEAE3]"
              >
                <Image
                  src="/projects/st-anns-college.jpg"
                  alt="St. Ann's College for Women institutional website preview"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5 md:p-7 flex items-end justify-between">
                  <div>
                    <p className="text-[12px] uppercase tracking-[0.12em] text-white/80">
                      Education · India
                    </p>
                    <p className="font-display text-[19px] md:text-[22px] font-semibold text-white mt-0.5">
                      St. Ann&apos;s College for Women
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-white shrink-0" />
                </div>
              </Link>

              <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-5">
                <Link
                  href="/work/bahubali-indian-cuisine"
                  className="group relative aspect-[16/10] overflow-hidden rounded-[6px] bg-[#ECEAE3]"
                >
                  <Image
                    src="/projects/bahubali-cuisine.svg"
                    alt="Bahubali Indian Cuisine website preview"
                    fill
                    priority
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4">
                    <p className="font-display text-[15px] md:text-[16px] font-semibold text-white">
                      Bahubali Indian Cuisine
                    </p>
                  </div>
                </Link>

                <Link
                  href="/work/restobird"
                  className="group relative aspect-[16/10] overflow-hidden rounded-[6px] bg-[#ECEAE3]"
                >
                  <Image
                    src="/projects/restobird.svg"
                    alt="RestoBird hospitality operations platform preview"
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4">
                    <p className="font-display text-[15px] md:text-[16px] font-semibold text-white">
                      RestoBird
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 02 — SELECTED CLIENTS */}
      <section className="py-12 md:py-16 bg-[#F6F5F1] border-b border-black/10">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#6E6C66]">
              Selected international clients &amp; projects
            </p>
            <p className="text-[12px] text-[#6E6C66]">
              Delivered across India &amp; Canada
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-x-6 gap-y-6 items-center">
            {verifiedClients.map((client) => (
              <div
                key={client.name}
                className="group py-2 text-[#4A4945] hover:text-[#C2302A] transition-colors"
              >
                <p className="font-display text-[14px] md:text-[15px] font-semibold leading-snug tracking-[-0.015em]">
                  {client.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.1em] text-[#6E6C66] mt-0.5">
                  {client.sector}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03 — AGENCY INTRODUCTION */}
      <section className="py-20 md:py-28 lg:py-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-5">
                Who we are
              </p>
              <h2 className="heading-section text-[#111110]">
                Creative thinking.
                <br />
                Commercial results.
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 lg:pl-8 space-y-8">
              <p className="text-[clamp(1.15rem,1.8vw,1.6rem)] leading-[1.5] text-[#111110] font-normal tracking-[-0.01em]">
                Magni Digitech brings strategy, design, marketing and technology
                together to help businesses grow. With experience working across
                India and Canada, we are now bringing our expertise to businesses
                across the UK.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-8 border-t border-black/10">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#111110] hover:text-[#C2302A] transition-colors"
                >
                  About Magni Digitech
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <span className="text-[14px] text-[#6E6C66]">
                  Founded October 2024 · Founder based in Edinburgh
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 04 — FEATURED WORK (Asymmetric Editorial Layout) */}
      <section
        id="selected-work"
        className="py-20 md:py-28 lg:py-32 bg-[#F6F5F1] border-y border-black/10"
      >
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 md:mb-18">
            <Reveal>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-4">
                Portfolio
              </p>
              <h2 className="heading-section text-[#111110]">Selected work.</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                href="/work"
                className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#111110] border-b border-black/30 pb-1 hover:text-[#C2302A] hover:border-[#C2302A] transition-colors"
              >
                View all work
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14 md:gap-y-20">
            {projects.map((project, idx) => {
              const colSpan =
                idx === 0 || idx === 4
                  ? "md:col-span-7"
                  : idx === 1 || idx === 5
                  ? "md:col-span-5"
                  : "md:col-span-6";
              const aspect =
                idx === 0 || idx === 4
                  ? "aspect-[16/10]"
                  : idx === 2
                  ? "aspect-[4/3]"
                  : "aspect-[16/11]";

              return (
                <Reveal key={project.slug} delay={(idx % 2) * 0.08} className={colSpan}>
                  <Link href={`/work/${project.slug}`} className="group block">
                    <div
                      className={`relative ${aspect} w-full overflow-hidden rounded-[6px] bg-[#ECEAE3]`}
                    >
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-5 flex items-start justify-between gap-6">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium uppercase tracking-[0.11em] text-[#6E6C66]">
                          <span>{project.industry}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.country}</span>
                        </div>
                        <h3 className="font-display text-[clamp(1.35rem,2.1vw,1.9rem)] font-semibold tracking-[-0.025em] text-[#111110] group-hover:text-[#C2302A] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-[14px] text-[#4A4945]">
                          {project.services.join(" · ")}
                        </p>
                      </div>
                      <span className="mt-1 inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/15 text-[#111110] group-hover:bg-[#C2302A] group-hover:border-[#C2302A] group-hover:text-white transition-colors shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 05 — SERVICES */}
      <section className="py-20 md:py-28 lg:py-36">
        <div className="container-editorial">
          <Reveal className="max-w-3xl mb-14 md:mb-18">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-4">
              Capabilities
            </p>
            <h2 className="heading-section text-[#111110]">
              Everything your business
              <br />
              needs to grow.
            </h2>
          </Reveal>
          <ServicesShowcase />
        </div>
      </section>

      {/* SECTION 06 — RESULTS */}
      <section className="py-20 md:py-28 bg-[#111110] text-white">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#FFCC29] mb-4">
                Verified track record
              </p>
              <h2 className="heading-section text-white">
                Our work in numbers.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="max-w-md">
              <p className="text-[14px] leading-relaxed text-white/65">
                Historical outcomes recorded across our international portfolio
                (India &amp; Canada). Shared transparently as context—not as
                UK-specific claims.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/15">
            {portfolioResults.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 0.06}
                className="py-8 sm:py-10 sm:pr-8 border-b border-white/15 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:px-8 lg:first:pl-0"
              >
                <p className="font-display text-[clamp(2.75rem,4.5vw,4rem)] font-semibold tracking-[-0.04em] leading-none text-white tabular-nums">
                  <CountUp
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </p>
                <p className="mt-4 text-[16px] font-medium text-white">
                  {stat.label}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-white/55">
                  {stat.context}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — INDUSTRIES */}
      <section className="py-20 md:py-28 lg:py-36 border-b border-black/10">
        <div className="container-editorial">
          <Reveal className="max-w-3xl mb-14">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-4">
              Sectors
            </p>
            <h2 className="heading-section text-[#111110]">
              Experience across industries.
            </h2>
          </Reveal>
          <IndustriesShowcase />
        </div>
      </section>

      {/* SECTION 08 — OUR APPROACH */}
      <section className="py-20 md:py-28 lg:py-36 bg-[#F6F5F1]">
        <div className="container-editorial">
          <Reveal className="max-w-3xl mb-14 md:mb-18">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-4">
              Process
            </p>
            <h2 className="heading-section text-[#111110]">How we work.</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-5 border-t border-black/15">
            {approachSteps.map((step, idx) => (
              <Reveal
                key={step.number}
                delay={idx * 0.05}
                className="py-8 md:pr-6 border-b md:border-b-0 md:border-r border-black/15 md:last:border-r-0 md:px-6 md:first:pl-0 flex flex-col justify-between gap-8"
              >
                <span className="text-[13px] font-semibold tabular-nums text-[#C2302A]">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#111110]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#4A4945]">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — TESTIMONIALS (Gracefully hidden until genuine approved content exists) */}
      {verifiedTestimonials.length > 0 && (
        <section className="py-20 md:py-28 border-t border-black/10">
          <div className="container-editorial">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-8">
              Client words
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {verifiedTestimonials.map((item) => (
                <blockquote
                  key={item.author}
                  className="border-t border-black/15 pt-8 space-y-6"
                >
                  <p className="font-display text-[22px] leading-snug text-[#111110]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="text-[14px] text-[#4A4945]">
                    <span className="font-semibold text-[#111110]">
                      {item.author}
                    </span>{" "}
                    — {item.role}, {item.organisation}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 10 — INSIGHTS */}
      <section className="py-20 md:py-28 lg:py-36 border-t border-black/10">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <Reveal>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-4">
                Insights
              </p>
              <h2 className="heading-section text-[#111110]">
                Thinking &amp; practical guides.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                href="/insights"
                className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#111110] border-b border-black/30 pb-1 hover:text-[#C2302A] hover:border-[#C2302A] transition-colors"
              >
                All insights
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {insights.slice(0, 3).map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.07}>
                <Link
                  href={`/insights/${article.slug}`}
                  className="group block h-full"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-[#ECEAE3]">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5 space-y-2.5">
                    <div className="flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[#6E6C66]">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-display text-[21px] leading-[1.25] font-semibold tracking-[-0.02em] text-[#111110] group-hover:text-[#C2302A] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#4A4945]">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — FINAL CTA */}
      <FinalCta />
    </>
  );
}
