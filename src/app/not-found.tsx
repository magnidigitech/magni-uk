import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-28 md:py-36">
      <div className="container-editorial max-w-2xl">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#C2302A] mb-5">
          404 — Page not found
        </p>
        <h1 className="heading-section text-[#111110]">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-6 text-[17px] leading-relaxed text-[#4A4945]">
          The link you followed may have moved or no longer exists. Head back to
          our homepage or explore our selected work.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#111110] text-white text-[15px] font-medium px-6 py-3.5 rounded-[4px] hover:bg-[#C2302A] transition-colors"
          >
            Back to home
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/work"
            className="text-[15px] font-medium text-[#111110] underline underline-offset-4 hover:text-[#C2302A]"
          >
            View our work
          </Link>
        </div>
      </div>
    </section>
  );
}
