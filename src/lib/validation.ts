import { z } from "zod";

export const timingOptions = [
  "Immediately",
  "Within 30 days",
  "Within 90 days",
  "Exploring for later",
] as const;

export const investmentOptions = [
  "$1,000–$5,000",
  "$5,000–$10,000",
  "$10,000–$25,000",
  "$25,000–$50,000",
  "$50,000–$100,000",
  "Above $100,000",
  "Not sure yet",
] as const;

export const applicationSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120, "Please keep your name under 120 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(254, "Please keep your email under 254 characters."),
  phone: z.string().trim().min(5, "Please enter your phone number.").max(40, "Please keep your phone number under 40 characters."),
  profession: z
    .string()
    .trim()
    .min(2, "Please describe your profession or business.")
    .max(160, "Please keep this under 160 characters."),
  website: z
    .union([z.string().trim().url("Enter a valid URL.").max(500, "Please keep the URL under 500 characters."), z.literal("")])
    .optional(),
  currentOffer: z
    .string()
    .trim()
    .min(10, "Please briefly describe your current offer.")
    .max(3000, "Please keep your answer under 3,000 characters."),
  targetAudience: z
    .string()
    .trim()
    .min(10, "Please describe who you serve.")
    .max(3000, "Please keep your answer under 3,000 characters."),
  biggestChallenge: z
    .string()
    .trim()
    .min(10, "Please describe your biggest challenge.")
    .max(3000, "Please keep your answer under 3,000 characters."),
  desiredResult: z
    .string()
    .trim()
    .min(10, "Please describe the result you want.")
    .max(3000, "Please keep your answer under 3,000 characters."),
  timing: z.enum(timingOptions, {
    errorMap: () => ({ message: "Please select a timeline." }),
  }),
  investmentRange: z.enum(investmentOptions, {
    errorMap: () => ({ message: "Please select an investment range." }),
  }),
  consent: z
    .boolean()
    .refine(Boolean, "You must consent before submitting."),
  websiteTrap: z.string().max(0).optional(),
});

export type ApplicationValues = z.infer<typeof applicationSchema>;
