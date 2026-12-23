"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/data/services";
import { openCookiePreferences } from "./CookieConsent";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111110] text-white border-t border-white/10">
      <div className="container-editorial pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" showRegion />
            <p className="text-[15px] leading-relaxed text-white/65 max-w-sm">
              A creative, marketing and technology agency helping businesses grow
              through design and digital experiences.
            </p>
            <div className="pt-2 space-y-1.5 text-[14px]">
              <p className="text-white/80">{siteConfig.locationShort}</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-block text-white hover:text-[#FFCC29] transition-colors"
              >
                {siteConfig.email}
              </a>
              {siteConfig.phone && (
                <p>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </p>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/45 mb-5">
              Navigation
            </p>
            <ul className="space-y-3 text-[14px]">
              {[
                { label: "Work", href: "/work" },
                { label: "Services", href: "/services" },
                { label: "Industries", href: "/industries" },
                { label: "About", href: "/about" },
                { label: "Insights", href: "/insights" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/45 mb-5">
              Services
            </p>
            <ul className="space-y-3 text-[14px]">
              {services.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Region */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/45 mb-5">
                Connect
              </p>
              <ul className="space-y-3 text-[14px]">
                {siteConfig.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-white/75 hover:text-white transition-colors"
                    >
                      {social.label}
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/45 mb-3">
                Region
              </p>
              <div className="flex items-center gap-3 text-[13px]">
                <a
                  href={siteConfig.siteUrl}
                  className="text-white font-medium border-b border-[#FFCC29] pb-0.5"
                >
                  United Kingdom
                </a>
                <span className="text-white/30">|</span>
                <a
                  href={siteConfig.globalUrl}
                  rel="noopener noreferrer"
                  className="text-white/65 hover:text-white transition-colors"
                >
                  Global
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-white/55">
          <div className="space-y-1">
            <p>
              &copy; {year} {siteConfig.legalEntityName}. All rights reserved.
            </p>
            {(siteConfig.companyNumber || siteConfig.vatNumber) && (
              <p className="text-[12px] text-white/40">
                {siteConfig.companyNumber && `Company No: ${siteConfig.companyNumber}`}
                {siteConfig.companyNumber && siteConfig.vatNumber && " · "}
                {siteConfig.vatNumber && `VAT: ${siteConfig.vatNumber}`}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
