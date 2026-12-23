"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

interface ContactFormProps {
  defaultService?: string;
  sourcePage?: string;
}

export function ContactForm({
  defaultService = "",
  sourcePage = "/contact",
}: ContactFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [serviceInterest, setServiceInterest] = useState(defaultService);
  const [message, setMessage] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!privacyAccepted) {
      setError("Please acknowledge our privacy notice to continue.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          company,
          serviceInterest,
          message,
          privacyAccepted,
          sourcePage,
          companyWebsiteHoneypot: honeypot,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "Please check your details and try again.");
        return;
      }
      setSuccess(true);
    } catch {
      setError("A network error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="bg-[#F6F5F1] border border-black/10 rounded-[6px] p-8 space-y-4">
        <div className="w-10 h-10 rounded-full bg-[#C2302A] text-white flex items-center justify-center">
          <Check className="w-5 h-5" />
        </div>
        <h3 className="font-display text-[22px] font-semibold text-[#111110]">
          Message received
        </h3>
        <p className="text-[15px] leading-relaxed text-[#4A4945]">
          Thank you, {fullName}. We have received your message and will respond
          within one working day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-hp">Website</label>
        <input
          id="contact-hp"
          type="text"
          tabIndex={-1}
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[14px] font-medium text-[#111110] mb-1.5"
          >
            Full name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 border border-black/20 rounded-[4px] bg-white text-[15px] focus:border-[#C2302A] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-[14px] font-medium text-[#111110] mb-1.5"
          >
            Email address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-black/20 rounded-[4px] bg-white text-[15px] focus:border-[#C2302A] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[14px] font-medium text-[#111110] mb-1.5"
          >
            Phone (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 border border-black/20 rounded-[4px] bg-white text-[15px] focus:border-[#C2302A] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-company"
            className="block text-[14px] font-medium text-[#111110] mb-1.5"
          >
            Company (optional)
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full px-4 py-3 border border-black/20 rounded-[4px] bg-white text-[15px] focus:border-[#C2302A] focus:outline-none"
          />
        </div>
      </div>

      {!defaultService && (
        <div>
          <label
            htmlFor="contact-service"
            className="block text-[14px] font-medium text-[#111110] mb-1.5"
          >
            Area of interest (optional)
          </label>
          <input
            id="contact-service"
            type="text"
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            placeholder="e.g. Web design, SEO, Paid advertising"
            className="w-full px-4 py-3 border border-black/20 rounded-[4px] bg-white text-[15px] focus:border-[#C2302A] focus:outline-none"
          />
        </div>
      )}

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[14px] font-medium text-[#111110] mb-1.5"
        >
          How can we help? *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-3 border border-black/20 rounded-[4px] bg-white text-[15px] focus:border-[#C2302A] focus:outline-none resize-y"
        />
      </div>

      <label className="flex items-start gap-3 text-[13px] text-[#4A4945] cursor-pointer">
        <input
          type="checkbox"
          checked={privacyAccepted}
          onChange={(e) => setPrivacyAccepted(e.target.checked)}
          className="mt-0.5 accent-[#C2302A]"
        />
        <span>
          I acknowledge the{" "}
          <Link
            href="/privacy-policy"
            className="underline underline-offset-2 text-[#111110]"
          >
            Privacy Policy
          </Link>{" "}
          and consent to Magni Digitech replying to this message. *
        </span>
      </label>

      {error && (
        <p
          role="alert"
          className="text-[14px] font-medium text-[#C2302A] bg-[#C2302A]/5 border border-[#C2302A]/20 rounded-[4px] px-4 py-3"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 bg-[#111110] text-white text-[15px] font-medium px-7 py-3.5 rounded-[4px] hover:bg-[#C2302A] disabled:opacity-60 transition-colors cursor-pointer"
      >
        {submitting ? "Sending..." : "Send message"}
        <ArrowUpRight className="w-4 h-4" />
      </button>
    </form>
  );
}
