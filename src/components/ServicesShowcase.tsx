"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { serviceDivisions } from "@/data/services";
import { projects } from "@/data/projects";
import { editorialEase } from "./MotionPrimitives";

export function ServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDivision = serviceDivisions[activeIndex];
  const previewProject =
    projects.find((p) => p.slug === activeDivision.previewProjectSlug) ??
    projects[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      <div className="lg:col-span-7 border-t border-black/15">
        {serviceDivisions.map((division, idx) => {
          const isOpen = idx === activeIndex;
          return (
            <div
              key={division.number}
              className="border-b border-black/15"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-expanded={isOpen}
                className="w-full py-7 md:py-9 flex items-center justify-between gap-6 text-left group cursor-pointer"
              >
                <div className="flex items-baseline gap-5 md:gap-8">
                  <span
                    className={`text-[14px] font-medium tabular-nums transition-colors ${
                      isOpen ? "text-[#C2302A]" : "text-[#6E6C66]"
                    }`}
                  >
                    {division.number}
                  </span>
                  <span className="font-display text-[clamp(1.75rem,3.4vw,3rem)] font-semibold tracking-[-0.03em] leading-none text-[#111110] group-hover:text-[#C2302A] transition-colors">
                    {division.name}
                  </span>
                </div>

                <span
                  className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? "bg-[#111110] border-[#111110] text-white"
                      : "border-black/20 text-[#111110] group-hover:border-[#111110]"
                  }`}
                >
                  {isOpen ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: editorialEase }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 pl-0 md:pl-[calc(14px+2rem+0.5rem)] space-y-6">
                      <p className="text-[16px] md:text-[17px] leading-relaxed text-[#4A4945] max-w-xl">
                        {division.summary}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] text-[#111110]">
                        {division.items.map((item) => (
                          <li key={item} className="flex items-center gap-2.5">
                            <span className="w-1 h-1 rounded-full bg-[#C2302A] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={division.primaryHref}
                        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#C2302A] hover:text-[#9E2520] group pt-1"
                      >
                        Explore {division.name.toLowerCase()} services
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Dynamic Project Preview */}
      <div className="lg:col-span-5 lg:sticky lg:top-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={previewProject.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: editorialEase }}
          >
            <Link href={`/work/${previewProject.slug}`} className="block group">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[6px] bg-[#ECEAE3]">
                <Image
                  src={previewProject.image}
                  alt={previewProject.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] uppercase tracking-[0.12em] text-[#6E6C66]">
                    Related work · {previewProject.industry}
                  </p>
                  <p className="font-display text-[19px] font-semibold text-[#111110] mt-0.5 group-hover:text-[#C2302A] transition-colors">
                    {previewProject.title}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#111110] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
