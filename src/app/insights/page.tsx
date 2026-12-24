import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { insights } from "@/data/insights";
import { FinalCta } from "@/components/FinalCta";

export const metadata = buildMetadata({
  title: "Insights — UK Web Design, SEO & Digital Marketing Guides",
  description:
    "Practical guides on UK website costs, Google Ads vs Meta Ads, and local SEO for Edinburgh and Scottish businesses—written in plain British English.",
  path: "/insights",
  keywords: [
    "business website cost UK",
    "Google Ads vs Meta Ads local business",
    "local SEO Edinburgh",
    "digital marketing guides Scotland",
  ],
});

export default function InsightsPage() {
  return (
    <>
      <section className="pt-16 pb-16 md:pt-24 md:pb-20 border-b border-black/10">
        <div className="container-editorial">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-6">
            Insights
          </p>
          <h1 className="heading-hero max-w-[15ch] text-[#111110]">
            Practical thinking
            <br />
            for UK businesses.
          </h1>
          <p className="mt-7 text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed text-[#4A4945] max-w-2xl">
            Straightforward articles covering web design, paid media, local
            search, and digital strategy—free from invented statistics or hype.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-editorial grid grid-cols-1 md:grid-cols-3 gap-10">
          {insights.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group block"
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
                <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6E6C66]">
                  {article.category} · {article.readTime}
                </p>
                <h2 className="font-display text-[22px] leading-snug font-semibold text-[#111110] group-hover:text-[#C2302A] transition-colors">
                  {article.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#4A4945]">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
