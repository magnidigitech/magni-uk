"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/data/site-data";
import { editorialEase } from "./MotionPrimitives";

export function IndustriesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = industries[activeIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      <div className="lg:col-span-7 border-t border-black/15">
        {industries.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.name}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className="w-full text-left py-5 border-b border-black/15 flex items-center justify-between gap-4 group cursor-pointer"
            >
              <span
                className={`font-display text-[clamp(1.25rem,2.1vw,1.85rem)] font-medium tracking-[-0.02em] transition-colors ${
                  isActive
                    ? "text-[#C2302A]"
                    : "text-[#111110] group-hover:text-[#C2302A]"
                }`}
              >
                {item.name}
              </span>
              <ArrowUpRight
                className={`w-5 h-5 shrink-0 transition-all ${
                  isActive
                    ? "text-[#C2302A] translate-x-0.5 -translate-y-0.5"
                    : "text-[#6E6C66] opacity-50"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-5 lg:sticky lg:top-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: editorialEase }}
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[6px] bg-[#ECEAE3]">
              <Image
                src={active.image}
                alt={active.name}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="mt-5 space-y-2">
              <p className="font-display text-[20px] font-semibold text-[#111110]">
                {active.name}
              </p>
              <p className="text-[15px] leading-relaxed text-[#4A4945]">
                {active.description}
              </p>
              <Link
                href={`/work/${active.projectSlug}`}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#C2302A] hover:text-[#9E2520] pt-1"
              >
                View related work
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
