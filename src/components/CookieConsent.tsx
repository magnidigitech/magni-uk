"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { siteConfig } from "@/lib/site-config";

const STORAGE_KEY = "magni_uk_cookie_consent_v1";
const OPEN_EVENT = "magni:open-cookie-preferences";

export interface ConsentState {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export function openCookiePreferences() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT));
  }
}

export function CookieConsent() {
  const [consent, setConsent] = useState<ConsentState | null>(null);
  const [visible, setVisible] = useState(false);
  const [managing, setManaging] = useState(false);
  const [analyticsChoice, setAnalyticsChoice] = useState(false);
  const [marketingChoice, setMarketingChoice] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ConsentState;
        setConsent(parsed);
        setAnalyticsChoice(Boolean(parsed.analytics));
        setMarketingChoice(Boolean(parsed.marketing));
      } else {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    const handleOpen = () => {
      setManaging(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_EVENT, handleOpen);
  }, []);

  const persist = (analytics: boolean, marketing: boolean) => {
    const next: ConsentState = {
      essential: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
    };
    setConsent(next);
    setAnalyticsChoice(analytics);
    setMarketingChoice(marketing);
    setVisible(false);
    setManaging(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <>
      {/* Load optional analytics strictly after explicit user consent */}
      {consent?.analytics && siteConfig.analytics.ga4Id && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.analytics.ga4Id}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${siteConfig.analytics.ga4Id}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consent?.analytics && siteConfig.analytics.clarityId && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${siteConfig.analytics.clarityId}");
          `}
        </Script>
      )}

      {consent?.marketing && siteConfig.analytics.metaPixelId && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${siteConfig.analytics.metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {visible && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Cookie preferences"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-[440px] z-50 bg-white border border-black/15 rounded-[6px] shadow-[0_20px_50px_rgba(17,17,16,0.14)] p-5"
        >
          <p className="font-display text-[16px] font-semibold text-[#111110]">
            Your privacy choices
          </p>
          <p className="text-[13px] leading-relaxed text-[#4A4945] mt-1.5">
            We use essential cookies to keep this site working smoothly. With your
            permission, we may also use analytics and marketing cookies. Read our{" "}
            <Link
              href="/cookie-policy"
              className="underline underline-offset-2 text-[#111110]"
            >
              Cookie Policy
            </Link>
            .
          </p>

          {managing && (
            <div className="mt-4 pt-4 border-t border-black/10 space-y-3 text-[13px]">
              <label className="flex items-start justify-between gap-3">
                <span>
                  <span className="font-medium text-[#111110] block">Essential</span>
                  <span className="text-[#6E6C66]">Always active for core site security and preferences.</span>
                </span>
                <input type="checkbox" checked disabled className="mt-1 accent-[#111110]" />
              </label>

              <label className="flex items-start justify-between gap-3 cursor-pointer">
                <span>
                  <span className="font-medium text-[#111110] block">Analytics</span>
                  <span className="text-[#6E6C66]">Helps us understand site usage anonymously.</span>
                </span>
                <input
                  type="checkbox"
                  checked={analyticsChoice}
                  onChange={(e) => setAnalyticsChoice(e.target.checked)}
                  className="mt-1 accent-[#C2302A]"
                />
              </label>

              <label className="flex items-start justify-between gap-3 cursor-pointer">
                <span>
                  <span className="font-medium text-[#111110] block">Marketing</span>
                  <span className="text-[#6E6C66]">Supports campaign measurement across ad platforms.</span>
                </span>
                <input
                  type="checkbox"
                  checked={marketingChoice}
                  onChange={(e) => setMarketingChoice(e.target.checked)}
                  className="mt-1 accent-[#C2302A]"
                />
              </label>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {managing ? (
              <>
                <button
                  type="button"
                  onClick={() => persist(analyticsChoice, marketingChoice)}
                  className="flex-1 bg-[#111110] text-white text-[13px] font-medium px-4 py-2 rounded-[4px] hover:bg-[#C2302A] transition-colors cursor-pointer"
                >
                  Save preferences
                </button>
                <button
                  type="button"
                  onClick={() => persist(false, false)}
                  className="border border-black/20 text-[#111110] text-[13px] font-medium px-4 py-2 rounded-[4px] hover:bg-[#F6F5F1] transition-colors cursor-pointer"
                >
                  Reject all
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => persist(true, true)}
                  className="flex-1 bg-[#111110] text-white text-[13px] font-medium px-3.5 py-2 rounded-[4px] hover:bg-[#C2302A] transition-colors cursor-pointer"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => persist(false, false)}
                  className="flex-1 border border-black/20 text-[#111110] text-[13px] font-medium px-3.5 py-2 rounded-[4px] hover:bg-[#F6F5F1] transition-colors cursor-pointer"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => setManaging(true)}
                  className="w-full text-center text-[13px] font-medium text-[#4A4945] hover:text-[#111110] py-1.5 underline underline-offset-4 cursor-pointer"
                >
                  Manage Preferences
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
