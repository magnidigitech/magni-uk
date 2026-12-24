import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { FinalCta } from "@/components/FinalCta";
import { approachSteps } from "@/data/site-data";

export const metadata = buildMetadata({
  title: "About Magni Digitech UK — Founder-Led Digital Agency",
  description:
    "Meet founder Venkata Vivek Ghanta and learn about Magni Digitech UK's Edinburgh presence and international portfolio across India and Canada.",
  path: "/about",
  keywords: [
    "about Magni Digitech",
    "Venkata Vivek Ghanta",
    "digital agency Edinburgh",
    "independent digital agency Scotland",
  ],
});

const values = [
  {
    title: "Commercial clarity",
    description:
      "Design and marketing are investments. Every creative choice should serve comprehension, trust, and measurable business goals.",
  },
  {
    title: "Craft without bloat",
    description:
      "We prefer thoughtful typography, clean architecture, and honest messaging over buzzwords, cluttered dashboards, or decorative excess.",
  },
  {
    title: "Transparency first",
    description:
      "We state clearly where our track record comes from, keep tracking honest, and never inflate claims or hide behind vague jargon.",
  },
  {
    title: "Built to last",
    description:
      "From maintainable codebases to practical CMS workflows, we hand over systems your team can operate with confidence.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-16 pb-20 md:pt-24 md:pb-28 border-b border-black/10">
        <div className="container-editorial">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-6">
            About us
          </p>
          <h1 className="heading-hero max-w-[16ch] text-[#111110]">
            Creative minds.
            <br />
            Digital expertise.
            <br />
            A shared ambition.
          </h1>
          <p className="mt-8 text-[clamp(1.0625rem,1.5vw,1.3rem)] leading-relaxed text-[#4A4945] max-w-2xl">
            Magni Digitech is a creative, digital marketing and technology brand
            founded in October 2024. After delivering work across India and
            Canada, we are bringing our multidisciplinary approach to businesses
            across Edinburgh, Scotland and the wider United Kingdom.
          </p>
        </div>
      </section>

      {/* Story & International Context */}
      <section className="py-20 md:py-28">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="heading-section text-[#111110]">Our story.</h2>
          </div>
          <div className="lg:col-span-7 space-y-6 text-[17px] leading-[1.7] text-[#4A4945]">
            <p>
              Too many growing businesses are forced to juggle separate vendors:
              one team for the logo, another for the website, a freelancer for
              social media, and someone else to fix tracking when adverts stop
              converting.
            </p>
            <p>
              Magni Digitech was co-founded in October 2024 to bring those
              disciplines closer together—combining strategic thinking, visual
              craft, performance marketing, and practical software engineering
              under one roof.
            </p>
            <p>
              Our portfolio spans education, healthcare, hospitality, real
              estate, e-commerce, and restaurant technology projects delivered
              across India and Canada. Today, our founder is based in Edinburgh,
              Scotland, focusing on building thoughtful digital partnerships
              with UK businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Introduction */}
      <section className="py-20 md:py-28 bg-[#F6F5F1] border-y border-black/10">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A]">
              Founder
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold tracking-[-0.03em] leading-tight text-[#111110]">
              Venkata Vivek Ghanta
            </h2>
            <p className="text-[15px] text-[#6E6C66]">
              Co-founder, Magni Digitech · Based in Edinburgh, Scotland
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-[17px] leading-[1.7] text-[#4A4945]">
              Vivek brings together hands-on technology experience and
              commercial digital marketing. Before co-founding Magni Digitech in
              October 2024, he worked as an Azure Administrator at the
              University of Cincinnati, strengthening his foundation in cloud
              infrastructure, reliability, and systems thinking.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-4 border-t border-black/10 text-[15px] text-[#111110]">
              {[
                "Technology & cloud systems background",
                "Performance marketing & acquisition",
                "Website & software development",
                "Client strategy & creative direction",
                "International delivery across India & Canada",
                "Based in Edinburgh, Scotland",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C2302A] mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="container-editorial">
          <h2 className="heading-section text-[#111110] mb-14">What guides us.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12 border-t border-black/15 pt-12">
            {values.map((value, idx) => (
              <div key={value.title} className="space-y-3">
                <span className="text-[13px] font-semibold text-[#C2302A] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[#111110]">
                  {value.title}
                </h3>
                <p className="text-[16px] leading-relaxed text-[#4A4945] max-w-lg">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Approach */}
      <section className="py-20 md:py-28 bg-[#F6F5F1] border-t border-black/10">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <h2 className="heading-section text-[#111110]">
              How we work together.
            </h2>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#111110] hover:text-[#C2302A]"
            >
              View selected work
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 border-t border-black/15">
            {approachSteps.map((step) => (
              <div
                key={step.number}
                className="py-8 md:pr-6 border-b md:border-b-0 md:border-r border-black/15 md:last:border-r-0 md:px-6 md:first:pl-0"
              >
                <span className="text-[13px] font-semibold text-[#C2302A]">
                  {step.number}
                </span>
                <h3 className="font-display text-[21px] font-semibold mt-4 text-[#111110]">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#4A4945] mt-2">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
