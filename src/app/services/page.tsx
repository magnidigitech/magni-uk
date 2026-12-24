import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { services, type ServiceDivision } from "@/data/services";
import { FinalCta } from "@/components/FinalCta";

export const metadata = buildMetadata({
  title: "Digital Marketing, Web Design & Technology Services",
  description:
    "Explore branding, social media marketing, Google & Meta paid advertising, SEO, web design, e-commerce, custom software, and AI automation for UK businesses.",
  path: "/services",
  keywords: [
    "digital marketing services Edinburgh",
    "web design services Scotland",
    "SEO services Edinburgh",
    "PPC management UK",
    "branding agency Scotland",
    "AI automation services UK",
  ],
});

const divisions: ServiceDivision[] = ["Creative", "Marketing", "Technology"];

export default function ServicesPage() {
  return (
    <>
      <section className="pt-16 pb-20 md:pt-24 md:pb-28 border-b border-black/10">
        <div className="container-editorial">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-6">
            Services
          </p>
          <h1 className="heading-hero max-w-[15ch] text-[#111110]">
            Creative, marketing
            <br />
            and technology,
            <br />
            aligned.
          </h1>
          <p className="mt-8 text-[clamp(1.0625rem,1.5vw,1.3rem)] leading-relaxed text-[#4A4945] max-w-2xl">
            Every capability is designed to support the others—so your brand,
            website, search visibility, and campaigns work together commercially.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-editorial space-y-24">
          {divisions.map((division, idx) => {
            const list = services.filter((s) => s.division === division);
            return (
              <div
                key={division}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 border-t border-black/15 pt-12"
              >
                <div className="lg:col-span-4 space-y-3">
                  <span className="text-[13px] font-semibold text-[#C2302A]">
                    0{idx + 1}
                  </span>
                  <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold tracking-[-0.03em] text-[#111110]">
                    {division}
                  </h2>
                </div>
                <div className="lg:col-span-8 divide-y divide-black/10 border-t lg:border-t-0 border-black/10">
                  {list.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group py-7 first:pt-0 flex items-start justify-between gap-6 block"
                    >
                      <div className="space-y-2">
                        <h3 className="font-display text-[clamp(1.35rem,2vw,1.75rem)] font-semibold tracking-[-0.02em] text-[#111110] group-hover:text-[#C2302A] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-[15px] leading-relaxed text-[#4A4945] max-w-xl">
                          {service.shortDescription}
                        </p>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-[#111110] mt-1 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C2302A]" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
