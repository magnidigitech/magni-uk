import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getInsightBySlug, insights } from "@/data/insights";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildMetadata,
} from "@/lib/seo";
import { FinalCta } from "@/components/FinalCta";

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    image: article.image.endsWith(".svg") ? undefined : article.image,
    keywords: [article.category, "digital marketing UK", "Edinburgh business", "Magni Digitech"],
  });
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
    { name: article.title, path: `/insights/${article.slug}` },
  ]);
  const articleJsonLd = buildArticleJsonLd({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    image: article.image,
    publishedAt: article.publishedAt,
    category: article.category,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="container-editorial max-w-4xl">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-[14px] text-[#4A4945] hover:text-[#111110] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            All insights
          </Link>

          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#C2302A] mb-4">
            {article.category} · {article.readTime}
          </p>

          <h1 className="font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#111110]">
            {article.title}
          </h1>

          <p className="mt-6 text-[18px] leading-relaxed text-[#4A4945]">
            {article.excerpt}
          </p>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-[#ECEAE3] my-10">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="space-y-10 text-[17px] leading-[1.75] text-[#4A4945]">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em] text-[#111110]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 pt-2 pl-1">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C2302A] mt-3 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>

      <FinalCta />
    </>
  );
}
