"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

export function WorkFilterGrid({ projects }: { projects: ProjectItem[] }) {
  const industries = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.industry))),
  ];
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((p) => p.industry === selected);

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center gap-2.5 border-b border-black/10 pb-6">
        {industries.map((industry) => {
          const active = industry === selected;
          return (
            <button
              key={industry}
              type="button"
              onClick={() => setSelected(industry)}
              aria-pressed={active}
              className={`px-4 py-2 text-[13px] font-medium rounded-[4px] transition-colors cursor-pointer ${
                active
                  ? "bg-[#111110] text-white"
                  : "bg-[#F6F5F1] text-[#4A4945] hover:text-[#111110] hover:bg-[#ECEAE3]"
              }`}
            >
              {industry}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="group block"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#ECEAE3]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#6E6C66]">
                  {project.industry} · {project.country}
                </p>
                <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-semibold tracking-[-0.025em] text-[#111110] group-hover:text-[#C2302A] transition-colors">
                  {project.title}
                </h2>
                <p className="text-[15px] text-[#4A4945] leading-relaxed max-w-xl">
                  {project.summary}
                </p>
              </div>
              <span className="mt-1 inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/15 shrink-0 group-hover:bg-[#C2302A] group-hover:border-[#C2302A] group-hover:text-white transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
