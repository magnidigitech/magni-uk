import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "Draft cookie policy for Magni Digitech UK detailing essential, analytics, and marketing cookies and consent choices.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <section className="pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="container-editorial max-w-3xl space-y-8">
        <div className="bg-[#F6F5F1] border-l-2 border-[#C2302A] p-4 text-[13px] text-[#4A4945]">
          <strong>Draft notice:</strong> This policy is a draft requiring formal
          review alongside final analytics configuration prior to launch.
        </div>

        <h1 className="heading-section text-[#111110]">Cookie Policy</h1>

        <div className="space-y-6 text-[16px] leading-[1.7] text-[#4A4945]">
          <p>
            {siteConfig.legalEntityName} uses minimal cookies and browser
            storage on {siteConfig.siteUrl} to keep the website reliable and
            respect your privacy preferences.
          </p>

          <h2 className="font-display text-[22px] font-semibold text-[#111110] pt-2">
            Essential cookies
          </h2>
          <p>
            Used to remember your cookie consent choices and protect core site
            functionality. These are always active.
          </p>

          <h2 className="font-display text-[22px] font-semibold text-[#111110] pt-2">
            Analytics cookies (optional)
          </h2>
          <p>
            Where enabled and accepted by you, tools such as Google Analytics 4
            or Microsoft Clarity help us understand page performance in
            aggregate. Non-essential scripts do not load until you grant
            consent.
          </p>

          <h2 className="font-display text-[22px] font-semibold text-[#111110] pt-2">
            Marketing cookies (optional)
          </h2>
          <p>
            Where enabled and accepted by you, advertising measurement tags such
            as Meta Pixel help measure campaign effectiveness. You can update or
            withdraw your preferences at any time using the &ldquo;Cookie
            Preferences&rdquo; link in the footer.
          </p>
        </div>
      </div>
    </section>
  );
}
