import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildMetadata({
  title: "Contact Magni Digitech UK — Edinburgh, Scotland",
  description:
    "Get in touch with Magni Digitech UK to discuss branding, web design, paid advertising, SEO, e-commerce, or custom software projects across Scotland and the UK.",
  path: "/contact",
  keywords: [
    "contact digital agency Edinburgh",
    "web design enquiry Scotland",
    "Magni Digitech UK email",
  ],
});

export default function ContactPage() {
  return (
    <section className="pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A] mb-5">
                Contact
              </p>
              <h1 className="heading-hero max-w-[10ch] text-[#111110]">
                Let&apos;s talk.
              </h1>
              <p className="mt-6 text-[17px] leading-relaxed text-[#4A4945] max-w-md">
                Have a specific project in mind or just want a clear, honest
                view on your digital priorities? Send us a note and we will
                reply within one working day.
              </p>
            </div>

            <div className="border-t border-black/15 pt-8 space-y-5 text-[15px]">
              <div>
                <p className="text-[12px] uppercase tracking-[0.12em] text-[#6E6C66] mb-1">
                  Email
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-[#111110] hover:text-[#C2302A] transition-colors"
                >
                  {siteConfig.email}
                </a>
              </div>

              {siteConfig.phone && (
                <div>
                  <p className="text-[12px] uppercase tracking-[0.12em] text-[#6E6C66] mb-1">
                    Telephone
                  </p>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="font-medium text-[#111110] hover:text-[#C2302A]"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              )}

              <div>
                <p className="text-[12px] uppercase tracking-[0.12em] text-[#6E6C66] mb-1">
                  Presence
                </p>
                <p className="text-[#111110]">{siteConfig.locationFull}</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/start-a-project"
                className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#C2302A] hover:text-[#9E2520]"
              >
                Prefer our guided project brief?
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F6F5F1] border border-black/10 rounded-[6px] p-7 md:p-11">
            <h2 className="font-display text-[24px] font-semibold text-[#111110] mb-6">
              Send a message
            </h2>
            <ContactForm sourcePage="/contact" />
          </div>
        </div>
      </div>
    </section>
  );
}
