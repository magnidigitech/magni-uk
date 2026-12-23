import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function FinalCta() {
  return (
    <section className="bg-[#C2302A] text-white py-24 md:py-32">
      <div className="container-editorial">
        <div className="max-w-4xl">
          <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#FFCC29] mb-6">
            Edinburgh &amp; United Kingdom
          </p>
          <h2 className="font-display text-[clamp(2.4rem,5.4vw,5.2rem)] leading-[0.98] tracking-[-0.035em] font-semibold">
            Let&apos;s build something
            <br />
            great together.
          </h2>
          <p className="mt-7 text-[clamp(1.0625rem,1.5vw,1.3rem)] leading-relaxed text-white/85 max-w-2xl">
            Tell us about your business, your challenges and what you want to
            achieve.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <Link
              href="/start-a-project"
              className="group inline-flex items-center justify-center gap-2 bg-white text-[#111110] text-[15px] font-medium px-7 py-4 rounded-[4px] hover:bg-[#FFCC29] transition-colors"
            >
              Start a conversation
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={`mailto:${siteConfig.email}`}
              className="text-[15px] font-medium text-white underline underline-offset-4 hover:text-[#FFCC29] transition-colors"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
