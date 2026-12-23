import { z } from "zod";

export const projectServicesOptions = [
  "Branding",
  "Social media",
  "Paid advertising",
  "Website development",
  "E-commerce",
  "Content production",
  "Software development",
  "AI automation",
  "Multiple services",
  "Something else",
] as const;

export const budgetRangeOptions = [
  "Under £500",
  "£500 – £1,000",
  "£1,000 – £2,500",
  "£2,500 – £5,000",
  "£5,000 – £10,000",
  "£10,000+",
  "Let's discuss",
] as const;

export const budgetTypeOptions = ["project", "monthly"] as const;

export const timelineOptions = [
  "As soon as possible",
  "Within a month",
  "Within three months",
  "Just exploring",
] as const;

export const projectEnquirySchema = z.object({
  services: z
    .array(z.string().min(1).max(80))
    .min(1, "Please select at least one service."),
  businessName: z
    .string()
    .trim()
    .min(2, "Please enter your business name.")
    .max(120),
  website: z
    .string()
    .trim()
    .max(200)
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => {
        if (!val) return true;
        try {
          const normalized = val.startsWith("http") ? val : `https://${val}`;
          new URL(normalized);
          return true;
        } catch {
          return false;
        }
      },
      { message: "Please enter a valid website URL." }
    ),
  industry: z
    .string()
    .trim()
    .min(2, "Please tell us your industry.")
    .max(100),
  location: z
    .string()
    .trim()
    .min(2, "Please enter your location.")
    .max(100),
  budgetRange: z.string().min(1, "Please select an estimated budget."),
  budgetType: z.enum(budgetTypeOptions),
  timeline: z.string().min(1, "Please select when you would like to begin."),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  description: z
    .string()
    .trim()
    .min(10, "Please share a brief description of your project (at least 10 characters).")
    .max(3000),
  privacyAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Please acknowledge our privacy notice to proceed.",
    }),
  }),
  marketingConsent: z.boolean().optional().default(false),
  sourcePage: z.string().trim().max(120).optional().default("/start-a-project"),
  companyWebsiteHoneypot: z.string().max(0).optional().default(""),
});

export type ProjectEnquiryInput = z.infer<typeof projectEnquirySchema>;

export const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  serviceInterest: z.string().trim().max(120).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please include a short message (at least 10 characters).")
    .max(2500),
  privacyAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Please acknowledge our privacy notice to continue.",
    }),
  }),
  sourcePage: z.string().trim().max(120).optional().default("/contact"),
  companyWebsiteHoneypot: z.string().max(0).optional().default(""),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
