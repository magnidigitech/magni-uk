import { buildMetadata } from "@/lib/seo";
import { projects } from "@/data/projects";
import { WorkFilterGrid } from "@/components/WorkFilterGrid";
import { FinalCta } from "@/components/FinalCta";

export const metadata = buildMetadata({
  title: "Our Work — Portfolio & Case Studies",
  description:
    "Explore websites, e-commerce storefronts, and digital platforms delivered by Magni Digitech across education, hospitality, real estate, and technology.",
  path: "/work",
  keywords: [
    "web design portfolio",
    "digital agency case studies",
    "Magni Digitech work",
    "website development examples",
  ],
});

export default function WorkPage() {
  return (
    <>
      <section className="pt-16 pb-16 md:pt-24 md:pb-20 border-b border-black/10">
        <div className="container-editorial">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-6">
            Our work
          </p>
          <h1 className="heading-hero max-w-[14ch] text-[#111110]">
            Selected digital
            <br />
            projects.
          </h1>
          <p className="mt-7 text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed text-[#4A4945] max-w-2xl">
            Websites, storefronts, and digital platforms delivered internationally
            across India and Canada. Case study imagery includes editorial
            development previews pending final approved live captures.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-editorial">
          <WorkFilterGrid projects={projects} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
