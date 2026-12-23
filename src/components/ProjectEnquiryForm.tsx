"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  budgetRangeOptions,
  projectServicesOptions,
  timelineOptions,
} from "@/lib/validation";
import { editorialEase } from "./MotionPrimitives";

const TOTAL_STEPS = 5;

interface FormState {
  services: string[];
  businessName: string;
  website: string;
  industry: string;
  location: string;
  budgetRange: string;
  budgetType: "project" | "monthly";
  timeline: string;
  fullName: string;
  email: string;
  phone: string;
  description: string;
  privacyAccepted: boolean;
  marketingConsent: boolean;
  companyWebsiteHoneypot: string;
}

const initialState: FormState = {
  services: [],
  businessName: "",
  website: "",
  industry: "",
  location: "",
  budgetRange: "",
  budgetType: "project",
  timeline: "",
  fullName: "",
  email: "",
  phone: "",
  description: "",
  privacyAccepted: false,
  marketingConsent: false,
  companyWebsiteHoneypot: "",
};

export function ProjectEnquiryForm({
  preselectedService,
}: {
  preselectedService?: string;
}) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>({
    ...initialState,
    services: preselectedService ? [preselectedService] : [],
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
    setError(null);
  };

  const validateStep = (targetStep: number): string | null => {
    if (targetStep === 1 && form.services.length === 0) {
      return "Please select at least one service to continue.";
    }
    if (targetStep === 2) {
      if (form.businessName.trim().length < 2)
        return "Please enter your business name.";
      if (form.industry.trim().length < 2)
        return "Please enter your industry.";
      if (form.location.trim().length < 2)
        return "Please enter your location.";
    }
    if (targetStep === 3 && !form.budgetRange) {
      return "Please select an estimated budget range.";
    }
    if (targetStep === 4 && !form.timeline) {
      return "Please select when you would like to begin.";
    }
    if (targetStep === 5) {
      if (form.fullName.trim().length < 2)
        return "Please enter your full name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
        return "Please enter a valid email address.";
      if (form.description.trim().length < 10)
        return "Please provide a brief project description (at least 10 characters).";
      if (!form.privacyAccepted)
        return "Please acknowledge our privacy notice before submitting.";
    }
    return null;
  };

  const handleNext = () => {
    const message = validateStep(step);
    if (message) {
      setError(message);
      return;
    }
    setError(null);
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const handleBack = () => {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const message = validateStep(5);
    if (message) {
      setError(message);
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          sourcePage: "/start-a-project",
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        setError(
          result.error ||
            "We could not submit your enquiry right now. Please check your details and try again."
        );
        return;
      }

      setSubmittedRef(result.referenceId || "RECEIVED");
    } catch {
      setError(
        "A network error occurred. Please try again or email uk@magnidigitech.com."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="bg-[#F6F5F1] border border-black/10 rounded-[6px] p-8 md:p-12 space-y-6">
        <div className="w-12 h-12 rounded-full bg-[#C2302A] text-white flex items-center justify-center">
          <Check className="w-6 h-6" />
        </div>
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] text-[#111110]">
          Thank you, {form.fullName}.
        </h2>
        <p className="text-[16px] leading-relaxed text-[#4A4945] max-w-xl">
          We have received your enquiry for{" "}
          <strong className="text-[#111110]">{form.businessName}</strong>. We
          will review your brief and reply to{" "}
          <strong className="text-[#111110]">{form.email}</strong> within one
          working day.
        </p>
        <div className="pt-4 border-t border-black/10 text-[14px] text-[#4A4945] space-y-1">
          <p>
            <span className="text-[#6E6C66]">Reference:</span>{" "}
            <span className="font-medium text-[#111110]">
              {submittedRef.slice(0, 8).toUpperCase()}
            </span>
          </p>
          <p>
            <span className="text-[#6E6C66]">Services:</span>{" "}
            {form.services.join(", ")}
          </p>
          <p>
            <span className="text-[#6E6C66]">Budget:</span> {form.budgetRange} (
            {form.budgetType})
          </p>
        </div>
        <div className="pt-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-[#C2302A] hover:text-[#9E2520]"
          >
            Explore our work while you wait
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const progress = (step / TOTAL_STEPS) * 100;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsiteHoneypot">Website</label>
        <input
          id="companyWebsiteHoneypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyWebsiteHoneypot}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              companyWebsiteHoneypot: e.target.value,
            }))
          }
        />
      </div>

      {/* Progress Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[13px] font-medium">
          <span className="text-[#C2302A]">
            Step {step} of {TOTAL_STEPS}
          </span>
          <span className="text-[#6E6C66]">{Math.round(progress)}% complete</span>
        </div>
        <div className="h-[2px] w-full bg-black/10 overflow-hidden">
          <motion.div
            className="h-full bg-[#C2302A]"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35, ease: editorialEase }}
          />
        </div>
      </div>

      {/* Animated Step Body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.25, ease: editorialEase }}
          className="space-y-6"
        >
          {step === 1 && (
            <fieldset className="space-y-6">
              <legend className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold tracking-[-0.025em] text-[#111110]">
                What do you need help with?
              </legend>
              <p className="text-[15px] text-[#4A4945]">
                Select one or more options.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {projectServicesOptions.map((option) => {
                  const selected = form.services.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => toggleService(option)}
                      aria-pressed={selected}
                      className={`px-5 py-4 rounded-[4px] border text-left text-[15px] font-medium flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#111110] border-[#111110] text-white"
                          : "bg-white border-black/15 text-[#111110] hover:border-black/40"
                      }`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="w-4 h-4 text-[#FFCC29]" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold tracking-[-0.025em] text-[#111110]">
                Tell us about your business.
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="businessName"
                    className="block text-[14px] font-medium text-[#111110] mb-2"
                  >
                    Business name *
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    required
                    value={form.businessName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, businessName: e.target.value }))
                    }
                    placeholder="e.g. Lothian Coffee Roasters"
                    className="w-full px-4 py-3.5 border border-black/20 rounded-[4px] text-[15px] bg-white focus:border-[#C2302A] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="website"
                    className="block text-[14px] font-medium text-[#111110] mb-2"
                  >
                    Website (optional)
                  </label>
                  <input
                    id="website"
                    type="text"
                    value={form.website}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, website: e.target.value }))
                    }
                    placeholder="https://example.co.uk"
                    className="w-full px-4 py-3.5 border border-black/20 rounded-[4px] text-[15px] bg-white focus:border-[#C2302A] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="industry"
                    className="block text-[14px] font-medium text-[#111110] mb-2"
                  >
                    Industry *
                  </label>
                  <input
                    id="industry"
                    type="text"
                    required
                    value={form.industry}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, industry: e.target.value }))
                    }
                    placeholder="e.g. Hospitality, Healthcare, Retail"
                    className="w-full px-4 py-3.5 border border-black/20 rounded-[4px] text-[15px] bg-white focus:border-[#C2302A] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="location"
                    className="block text-[14px] font-medium text-[#111110] mb-2"
                  >
                    Location *
                  </label>
                  <input
                    id="location"
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, location: e.target.value }))
                    }
                    placeholder="e.g. Edinburgh, Glasgow, West Lothian, London"
                    className="w-full px-4 py-3.5 border border-black/20 rounded-[4px] text-[15px] bg-white focus:border-[#C2302A] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold tracking-[-0.025em] text-[#111110]">
                What is your estimated budget?
              </h2>

              <div className="inline-flex border border-black/20 rounded-[4px] p-1 bg-[#F6F5F1]">
                {(["project", "monthly"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, budgetType: type }))
                    }
                    className={`px-4 py-2 text-[14px] font-medium rounded-[3px] transition-colors cursor-pointer ${
                      form.budgetType === type
                        ? "bg-white text-[#111110] shadow-xs"
                        : "text-[#4A4945] hover:text-[#111110]"
                    }`}
                  >
                    {type === "project" ? "One-off project" : "Monthly budget"}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {budgetRangeOptions.map((option) => {
                  const selected = form.budgetRange === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setForm((prev) => ({ ...prev, budgetRange: option }));
                        setError(null);
                      }}
                      aria-pressed={selected}
                      className={`px-5 py-4 rounded-[4px] border text-left text-[15px] font-medium flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#111110] border-[#111110] text-white"
                          : "bg-white border-black/15 text-[#111110] hover:border-black/40"
                      }`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="w-4 h-4 text-[#FFCC29]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold tracking-[-0.025em] text-[#111110]">
                When would you like to begin?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {timelineOptions.map((option) => {
                  const selected = form.timeline === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setForm((prev) => ({ ...prev, timeline: option }));
                        setError(null);
                      }}
                      aria-pressed={selected}
                      className={`px-5 py-4 rounded-[4px] border text-left text-[15px] font-medium flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#111110] border-[#111110] text-white"
                          : "bg-white border-black/15 text-[#111110] hover:border-black/40"
                      }`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="w-4 h-4 text-[#FFCC29]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold tracking-[-0.025em] text-[#111110]">
                Your details.
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[14px] font-medium text-[#111110] mb-2"
                  >
                    Full name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    className="w-full px-4 py-3.5 border border-black/20 rounded-[4px] text-[15px] bg-white focus:border-[#C2302A] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[14px] font-medium text-[#111110] mb-2"
                  >
                    Email address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full px-4 py-3.5 border border-black/20 rounded-[4px] text-[15px] bg-white focus:border-[#C2302A] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="phone"
                    className="block text-[14px] font-medium text-[#111110] mb-2"
                  >
                    Phone number (optional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="w-full px-4 py-3.5 border border-black/20 rounded-[4px] text-[15px] bg-white focus:border-[#C2302A] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="description"
                    className="block text-[14px] font-medium text-[#111110] mb-2"
                  >
                    Project description *
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    required
                    value={form.description}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Share your goals, current challenges, or anything else helpful..."
                    className="w-full px-4 py-3.5 border border-black/20 rounded-[4px] text-[15px] bg-white focus:border-[#C2302A] focus:outline-none resize-y"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <label className="flex items-start gap-3 text-[14px] text-[#4A4945] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.privacyAccepted}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        privacyAccepted: e.target.checked,
                      }))
                    }
                    className="mt-1 accent-[#C2302A]"
                  />
                  <span>
                    I have read and acknowledge the{" "}
                    <Link
                      href="/privacy-policy"
                      className="underline underline-offset-2 text-[#111110]"
                    >
                      Privacy Policy
                    </Link>{" "}
                    and understand my details will be used to respond to this
                    enquiry. *
                  </span>
                </label>

                <label className="flex items-start gap-3 text-[14px] text-[#4A4945] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.marketingConsent}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        marketingConsent: e.target.checked,
                      }))
                    }
                    className="mt-1 accent-[#C2302A]"
                  />
                  <span>
                    Optional: I would like to receive occasional insights and
                    updates from Magni Digitech UK.
                  </span>
                </label>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {error && (
        <p
          role="alert"
          className="text-[14px] font-medium text-[#C2302A] bg-[#C2302A]/5 border border-[#C2302A]/20 rounded-[4px] px-4 py-3"
        >
          {error}
        </p>
      )}

      {/* Navigation Controls */}
      <div className="flex items-center justify-between gap-4 pt-6 border-t border-black/10">
        {step > 1 ? (
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-[15px] font-medium text-[#4A4945] hover:text-[#111110] cursor-pointer py-3"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        ) : (
          <span />
        )}

        {step < TOTAL_STEPS ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 bg-[#111110] text-white text-[15px] font-medium px-7 py-3.5 rounded-[4px] hover:bg-[#C2302A] transition-colors cursor-pointer"
          >
            Continue
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 bg-[#C2302A] text-white text-[15px] font-medium px-8 py-3.5 rounded-[4px] hover:bg-[#9E2520] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {submitting ? "Submitting..." : "Submit enquiry"}
            <ArrowUpRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </form>
  );
}
