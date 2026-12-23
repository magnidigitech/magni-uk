import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Draft privacy notice for Magni Digitech UK explaining how enquiry data is handled. Subject to formal legal review before launch.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="container-editorial max-w-3xl space-y-8">
        <div className="bg-[#F6F5F1] border-l-2 border-[#C2302A] p-4 text-[13px] text-[#4A4945]">
          <strong>Draft notice:</strong> This document is a working draft
          prepared for development review and must be confirmed with legal
          counsel and exact contracting entity details prior to public launch.
        </div>

        <h1 className="heading-section text-[#111110]">Privacy Policy</h1>

        <div className="space-y-6 text-[16px] leading-[1.7] text-[#4A4945]">
          <p>
            This privacy policy explains how {siteConfig.legalEntityName}{" "}
            collects, uses, and protects personal information submitted through{" "}
            {siteConfig.siteUrl}.
          </p>

          <h2 className="font-display text-[22px] font-semibold text-[#111110] pt-2">
            1. Information we collect
          </h2>
          <p>
            When you submit a contact message or project enquiry, we collect the
            details you choose to provide—such as your name, email address,
            telephone number, business name, location, budget range, and project
            description.
          </p>

          <h2 className="font-display text-[22px] font-semibold text-[#111110] pt-2">
            2. How we use your information
          </h2>
          <p>
            We use enquiry data solely to review your request, reply to you, and
            prepare relevant proposals. Optional marketing emails are sent only
            where you have actively opted in. We never send personal enquiry
            details to analytics platforms.
          </p>

          <h2 className="font-display text-[22px] font-semibold text-[#111110] pt-2">
            3. Storage &amp; security
          </h2>
          <p>
            Enquiries may be stored securely in a protected PostgreSQL database
            and transmitted via encrypted transactional email services solely
            for business correspondence.
          </p>

          <h2 className="font-display text-[22px] font-semibold text-[#111110] pt-2">
            4. Your rights &amp; contact
          </h2>
          <p>
            Under UK GDPR, you may request access to, correction of, or deletion
            of your personal information at any time by contacting{" "}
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
