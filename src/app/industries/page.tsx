import { buildMetadata } from "@/lib/seo";
import { IndustriesShowcase } from "@/components/IndustriesShowcase";
import { FinalCta } from "@/components/FinalCta";

export const metadata = buildMetadata({
  title: "Industries",
  description:
    "Discover how Magni Digitech supports hospitality, healthcare, education, real estate, retail, professional services, technology, and local businesses.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <section className="pt-16 pb-16 md:pt-24 md:pb-20 border-b border-black/10">
        <div className="container-editorial">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-6">
            Industries
          </p>
          <h1 className="heading-hero max-w-[15ch] text-[#111110]">
            Experience across
            <br />
            diverse sectors.
          </h1>
          <p className="mt-7 text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed text-[#4A4945] max-w-2xl">
            Every sector brings its own customer expectations, buying cycles, and
            trust signals. We adapt our creative and digital approach around how
            your buyers actually decide.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-editorial">
          <IndustriesShowcase />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
