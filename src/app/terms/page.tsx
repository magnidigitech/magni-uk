import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Terms and Conditions",
  description:
    "Draft website terms and conditions for Magni Digitech UK. Pending formal review and contracting entity confirmation before launch.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="container-editorial max-w-3xl space-y-8">
        <div className="bg-[#F6F5F1] border-l-2 border-[#C2302A] p-4 text-[13px] text-[#4A4945]">
          <strong>Draft notice:</strong> This document is a draft template.
          Confirm exact contracting entity details, governing law, and legal
          wording before public launch.
        </div>

        <h1 className="heading-section text-[#111110]">
          Terms and Conditions
        </h1>

        <div className="space-y-6 text-[16px] leading-[1.7] text-[#4A4945]">
          <p>
            By accessing {siteConfig.siteUrl}, you agree to use this website for
            lawful informational and enquiry purposes only.
          </p>
          <h2 className="font-display text-[22px] font-semibold text-[#111110] pt-2">
            1. Scope of information
          </h2>
          <p>
            Content published on this website provides an overview of services
            offered under the {siteConfig.legalEntityName} brand. All project
            scopes, fees, deliverables, and ownership terms are confirmed in
            separate written agreements prior to commencement.
          </p>
          <h2 className="font-display text-[22px] font-semibold text-[#111110] pt-2">
            2. Portfolio &amp; intellectual property
          </h2>
          <p>
            Brand marks, original copy, and design elements displayed on this
            website belong to {siteConfig.legalEntityName} or their respective
            owners and may not be reproduced without permission.
          </p>
          <h2 className="font-display text-[22px] font-semibold text-[#111110] pt-2">
            3. Contact
          </h2>
          <p>
            For questions regarding these terms, contact{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="underline text-[#111110]"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
