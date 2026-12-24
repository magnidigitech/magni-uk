import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { projects } from "@/data/projects";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { ContactForm } from "@/components/ContactForm";
import { FinalCta } from "@/components/FinalCta";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.title} in Edinburgh & UK`,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
    keywords: [
      service.title,
      `${service.title} Edinburgh`,
      `${service.title} Scotland`,
      `${service.title} UK`,
      `${service.division} agency Edinburgh`,
    ],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = projects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );
  const relatedServices = services.filter((s) =>
    service.relatedServiceSlugs.includes(s.slug)
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);
  const serviceJsonLd = buildServiceJsonLd({
    name: service.title,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
    serviceType: service.title,
  });
  const faqJsonLd = buildFaqJsonLd(service.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="pt-16 pb-20 md:pt-24 md:pb-28 border-b border-black/10">
        <div className="container-editorial">
          <div className="flex items-center gap-2 text-[13px] text-[#6E6C66] mb-6">
            <Link href="/services" className="hover:text-[#111110]">
              Services
            </Link>
            <span>/</span>
            <span className="text-[#C2302A] font-medium">{service.title}</span>
          </div>
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#6E6C66] mb-4">
            {service.heroEyebrow}
          </p>
          <h1 className="heading-hero max-w-[16ch] text-[#111110]">
            {service.heroHeadline}
          </h1>
          <p className="mt-8 text-[clamp(1.0625rem,1.5vw,1.3rem)] leading-relaxed text-[#4A4945] max-w-2xl">
            {service.heroDescription}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href={`/start-a-project`}
              className="group inline-flex items-center gap-2 bg-[#C2302A] text-white text-[15px] font-medium px-7 py-4 rounded-[4px] hover:bg-[#9E2520] transition-colors"
            >
              Start a project
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href="#enquire"
              className="text-[15px] font-medium text-[#111110] underline underline-offset-4 hover:text-[#C2302A]"
            >
              Ask a question
            </a>
          </div>
        </div>
      </section>

      {/* Customer Problems */}
      <section className="py-20 md:py-24 bg-[#F6F5F1] border-b border-black/10">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="heading-sub text-[#111110]">
              Common challenges we solve
            </h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-black/10">
            {service.problems.map((problem, idx) => (
              <div key={problem} className="py-5 first:pt-0 flex gap-5">
                <span className="text-[13px] font-semibold text-[#C2302A] tabular-nums mt-1">
                  0{idx + 1}
                </span>
                <p className="text-[17px] leading-relaxed text-[#111110]">
                  {problem}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings & Deliverables */}
      <section className="py-20 md:py-28">
        <div className="container-editorial space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {service.offerings.map((item) => (
              <div
                key={item.title}
                className="border-t border-black/15 pt-6 space-y-2.5"
              >
                <h3 className="font-display text-[22px] font-semibold text-[#111110]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4A4945]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#111110] text-white rounded-[6px] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#FFCC29] mb-2">
                Deliverables
              </p>
              <h2 className="font-display text-[26px] font-semibold">
                What you receive
              </h2>
            </div>
            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[15px] text-white/85">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFCC29] mt-2 shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-24 bg-[#F6F5F1] border-y border-black/10">
        <div className="container-editorial">
          <h2 className="heading-section text-[#111110] mb-12">Our process.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-black/15">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="py-8 sm:pr-6 border-b lg:border-b-0 lg:border-r border-black/15 lg:last:border-r-0 lg:px-6 lg:first:pl-0"
              >
                <span className="text-[13px] font-semibold text-[#C2302A]">
                  {step.step}
                </span>
                <h3 className="font-display text-[20px] font-semibold mt-4 text-[#111110]">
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

      {/* Relevant Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="container-editorial">
            <h2 className="heading-section text-[#111110] mb-12">
              Relevant work.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-[#ECEAE3]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[12px] uppercase tracking-[0.12em] text-[#6E6C66]">
                        {project.industry} · {project.country}
                      </p>
                      <h3 className="font-display text-[21px] font-semibold text-[#111110] group-hover:text-[#C2302A] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-5 h-5 shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs & Enquiry */}
      <section
        id="enquire"
        className="py-20 md:py-28 bg-[#F6F5F1] border-t border-black/10"
      >
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6 space-y-8">
            <h2 className="heading-sub text-[#111110]">
              Frequently asked questions
            </h2>
            <div className="divide-y divide-black/15 border-t border-b border-black/15">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="list-none flex items-center justify-between gap-4 font-display text-[17px] font-semibold text-[#111110] cursor-pointer">
                    <span>{faq.question}</span>
                    <span className="text-[#C2302A] text-[20px] leading-none group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#4A4945]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            {relatedServices.length > 0 && (
              <div className="pt-4">
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#6E6C66] mb-3">
                  Related services
                </p>
                <div className="flex flex-wrap gap-3">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/services/${rel.slug}`}
                      className="text-[14px] font-medium text-[#111110] border border-black/20 px-3.5 py-2 rounded-[4px] hover:border-[#C2302A] hover:text-[#C2302A] transition-colors"
                    >
                      {rel.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 bg-white border border-black/10 rounded-[6px] p-7 md:p-10">
            <h2 className="font-display text-[24px] font-semibold text-[#111110] mb-2">
              Discuss {service.title.toLowerCase()}
            </h2>
            <p className="text-[14px] text-[#4A4945] mb-6">
              Share a few details and we will reply within one working day.
            </p>
            <ContactForm
              defaultService={service.title}
              sourcePage={`/services/${service.slug}`}
            />
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
