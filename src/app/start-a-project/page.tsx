import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { ProjectEnquiryForm } from "@/components/ProjectEnquiryForm";

export const metadata = buildMetadata({
  title: "Start a Project — Request a Quote",
  description:
    "Tell Magni Digitech UK about your branding, website, SEO, advertising, or software goals using our quick five-step project enquiry.",
  path: "/start-a-project",
  keywords: [
    "web design quote Edinburgh",
    "start a digital project UK",
    "digital marketing enquiry Scotland",
  ],
});

export default function StartAProjectPage() {
  return (
    <section className="pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2302A]">
              Start a project
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold tracking-[-0.035em] leading-[1.02] text-[#111110]">
              Tell us what you&apos;re building.
            </h1>
            <p className="text-[16px] leading-relaxed text-[#4A4945]">
              A few quick steps help us prepare a thoughtful response before our
              first conversation. Takes around two minutes.
            </p>
            <div className="pt-6 border-t border-black/15 text-[14px] text-[#4A4945] space-y-1.5">
              <p>Prefer email directly?</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-[#111110] underline underline-offset-4 hover:text-[#C2302A]"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 bg-[#F6F5F1] border border-black/10 rounded-[6px] p-6 sm:p-8 md:p-12">
            <ProjectEnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
