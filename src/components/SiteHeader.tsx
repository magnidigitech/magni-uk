"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Globe, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site-config";
import { editorialEase } from "./MotionPrimitives";

const navLinks = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services", hasMega: true },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

const groupedServices = [
  {
    division: "Creative",
    items: services.filter((s) => s.division === "Creative"),
  },
  {
    division: "Marketing",
    items: services.filter((s) => s.division === "Marketing"),
  },
  {
    division: "Technology",
    items: services.filter((s) => s.division === "Technology"),
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement | null>(null);
  const regionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setRegionOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setRegionOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
      if (regionRef.current && !regionRef.current.contains(e.target as Node)) {
        setRegionOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || megaOpen
            ? "bg-white/95 backdrop-blur-md border-b border-black/10"
            : "bg-white/80 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="container-editorial h-[72px] flex items-center justify-between gap-6">
          <BrandLogo variant="dark" showRegion />

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {navLinks.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              if (item.hasMega) {
                return (
                  <div
                    key={item.href}
                    ref={megaRef}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setMegaOpen((v) => !v)}
                      aria-expanded={megaOpen}
                      className={`inline-flex items-center gap-1 py-2 text-[14px] font-medium transition-colors cursor-pointer ${
                        isActive || megaOpen
                          ? "text-[#111110]"
                          : "text-[#4A4945] hover:text-[#111110]"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          megaOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {megaOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.22, ease: editorialEase }}
                          className="fixed left-0 right-0 top-[72px] bg-white border-b border-black/10 shadow-[0_24px_60px_rgba(17,17,16,0.08)]"
                        >
                          <div className="container-editorial py-10">
                            <div className="grid grid-cols-12 gap-10">
                              <div className="col-span-3 pr-6 border-r border-black/10 flex flex-col justify-between">
                                <div>
                                  <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#6E6C66] mb-3">
                                    Capabilities
                                  </p>
                                  <p className="text-[15px] leading-relaxed text-[#4A4945]">
                                    Strategy, design, marketing, and technology
                                    brought together under one disciplined roof.
                                  </p>
                                </div>
                                <Link
                                  href="/services"
                                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#C2302A] hover:text-[#9E2520] mt-8 group"
                                >
                                  View all services
                                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </Link>
                              </div>

                              <div className="col-span-9 grid grid-cols-3 gap-8">
                                {groupedServices.map((group) => (
                                  <div key={group.division}>
                                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6E6C66] mb-4">
                                      {group.division}
                                    </p>
                                    <ul className="space-y-4">
                                      {group.items.map((service) => (
                                        <li key={service.slug}>
                                          <Link
                                            href={`/services/${service.slug}`}
                                            className="block group"
                                          >
                                            <span className="text-[15px] font-medium text-[#111110] group-hover:text-[#C2302A] transition-colors inline-flex items-center gap-1">
                                              {service.title}
                                            </span>
                                            <p className="text-[13px] text-[#6E6C66] leading-snug mt-0.5">
                                              {service.shortDescription}
                                            </p>
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-[14px] font-medium transition-colors ${
                    isActive
                      ? "text-[#111110]"
                      : "text-[#4A4945] hover:text-[#111110]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#C2302A]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-5">
            <div ref={regionRef} className="relative">
              <button
                type="button"
                onClick={() => setRegionOpen((v) => !v)}
                aria-expanded={regionOpen}
                aria-label="Select region"
                className="inline-flex items-center gap-1.5 text-[13px] text-[#4A4945] hover:text-[#111110] transition-colors cursor-pointer py-1.5"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>UK</span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform ${
                    regionOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {regionOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-white border border-black/10 rounded-md shadow-[0_12px_32px_rgba(17,17,16,0.08)] py-1.5"
                  >
                    <a
                      href={siteConfig.siteUrl}
                      className="flex items-center justify-between px-3.5 py-2 text-[13px] font-medium text-[#111110] bg-[#F6F5F1]"
                    >
                      <span>United Kingdom</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C2302A]" />
                    </a>
                    <a
                      href={siteConfig.globalUrl}
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3.5 py-2 text-[13px] text-[#4A4945] hover:text-[#111110] hover:bg-[#F6F5F1] transition-colors"
                    >
                      <span>Global</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/start-a-project"
              className="group inline-flex items-center gap-1.5 bg-[#111110] text-white text-[14px] font-medium px-5 py-2.5 rounded-[4px] hover:bg-[#C2302A] transition-colors duration-200"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#111110] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-screen Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-white pt-[72px] lg:hidden overflow-y-auto"
          >
            <div className="container-editorial py-10 flex flex-col justify-between min-h-[calc(100vh-72px)]">
              <nav aria-label="Mobile navigation" className="space-y-2">
                {[
                  { label: "Home", href: "/" },
                  { label: "Work", href: "/work" },
                  { label: "Services", href: "/services" },
                  { label: "Industries", href: "/industries" },
                  { label: "About", href: "/about" },
                  { label: "Insights", href: "/insights" },
                  { label: "Contact", href: "/contact" },
                ].map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.04 * index,
                      duration: 0.4,
                      ease: editorialEase,
                    }}
                  >
                    <Link
                      href={link.href}
                      className={`block py-3 font-display text-[clamp(2rem,8vw,2.75rem)] font-semibold tracking-[-0.03em] leading-none border-b border-black/10 ${
                        pathname === link.href
                          ? "text-[#C2302A]"
                          : "text-[#111110]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="pt-10 space-y-6">
                <Link
                  href="/start-a-project"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#C2302A] text-white text-[16px] font-medium py-4 rounded-[4px]"
                >
                  Start a project
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <div className="flex items-center justify-between text-[13px] text-[#6E6C66] pt-2 border-t border-black/10">
                  <span>Region</span>
                  <div className="flex items-center gap-4">
                    <a
                      href={siteConfig.siteUrl}
                      className="font-medium text-[#111110]"
                    >
                      United Kingdom
                    </a>
                    <a href={siteConfig.globalUrl} rel="noopener noreferrer">
                      Global ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
