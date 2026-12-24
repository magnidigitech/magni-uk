import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import {
  buildBreadcrumbJsonLd,
  buildCaseStudyJsonLd,
  buildMetadata,
} from "@/lib/seo";
import { FinalCta } from "@/components/FinalCta";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({
    title: `${project.title} — ${project.industry} Case Study`,
    description: project.summary,
    path: `/work/${project.slug}`,
    image: project.image.endsWith(".svg") ? undefined : project.image,
    keywords: [
      project.title,
      project.industry,
      ...project.services,
      "case study",
      "Magni Digitech portfolio",
    ],
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) notFound();

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: project.title, path: `/work/${project.slug}` },
  ]);
  const caseStudyJsonLd = buildCaseStudyJsonLd({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
    image: project.image,
    client: project.client,
    industry: project.industry,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />

      {/* Case Study Hero */}
      <section className="pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="container-editorial">
          <div className="flex items-center gap-2 text-[13px] text-[#6E6C66] mb-6">
            <Link href="/work" className="hover:text-[#111110]">
              Work
            </Link>
            <span>/</span>
            <span className="text-[#C2302A] font-medium">{project.client}</span>
          </div>

          <h1 className="heading-hero max-w-[16ch] text-[#111110]">
            {project.title}
          </h1>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-black/15 py-6 text-[14px]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6E6C66] mb-1">
                Sector
              </p>
              <p className="font-medium text-[#111110]">{project.industry}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6E6C66] mb-1">
                Location
              </p>
              <p className="font-medium text-[#111110]">{project.country}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6E6C66] mb-1">
                Services
              </p>
              <p className="font-medium text-[#111110]">
                {project.services.join(", ")}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6E6C66] mb-1">
                Live Website
              </p>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#C2302A] hover:text-[#9E2520]"
              >
                Visit site
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Media */}
      <section className="pb-16 md:pb-24">
        <div className="container-editorial">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-[#ECEAE3]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-3 text-[12px] text-[#6E6C66]">{project.note}</p>
        </div>
      </section>

      {/* Editorial Narrative */}
      <section className="py-12 md:py-20 border-t border-black/10">
        <div className="container-editorial space-y-16">
          {[
            { label: "Overview", content: project.overview },
            { label: "The challenge", content: project.challenge },
            { label: "Our approach", content: project.approach },
            { label: "Implementation", content: project.implementation },
          ].map((block) => (
            <div
              key={block.label}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <h2 className="font-display text-[22px] font-semibold text-[#111110]">
                  {block.label}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="text-[17px] leading-[1.7] text-[#4A4945] max-w-2xl">
                  {block.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deliverables & Tech */}
      <section className="py-16 md:py-24 bg-[#F6F5F1] border-y border-black/10">
        <div className="container-editorial grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-4">
              Deliverables
            </p>
            <ul className="space-y-3 text-[16px] text-[#111110]">
              {project.deliverables.map((d) => (
                <li
                  key={d}
                  className="py-2.5 border-b border-black/10 flex items-center gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C2302A]" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-4">
              Observed Outcomes &amp; Stack
            </p>
            <div className="space-y-6">
              {project.outcomes.map((o) => (
                <div key={o.label} className="border-b border-black/10 pb-4">
                  <p className="font-display text-[19px] font-semibold text-[#111110]">
                    {o.label}
                  </p>
                  <p className="text-[14px] leading-relaxed text-[#4A4945] mt-1">
                    {o.note}
                  </p>
                </div>
              ))}
              <div className="flex flex-wrap gap-2 pt-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[13px] font-medium px-3 py-1.5 bg-white border border-black/15 rounded-[4px] text-[#111110]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Project Navigation */}
      <section className="py-16 md:py-24">
        <div className="container-editorial">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#6E6C66] mb-4">
            Next project
          </p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-black/15 pt-8"
          >
            <div>
              <p className="text-[13px] text-[#6E6C66] mb-1">
                {nextProject.industry} · {nextProject.country}
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3.4vw,3rem)] font-semibold tracking-[-0.03em] text-[#111110] group-hover:text-[#C2302A] transition-colors">
                {nextProject.title}
              </h2>
            </div>
            <ArrowRight className="w-7 h-7 text-[#111110] group-hover:text-[#C2302A] group-hover:translate-x-1.5 transition-all shrink-0" />
          </Link>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
