import { z } from "zod";

export const productTypes = [
  "Softgel",
  "Hard Capsule",
  "Powder",
  "Oil",
  "Other",
] as const;

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Please enter a valid email."),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone or WhatsApp number.")
    .max(20),
  productType: z.enum(productTypes, {
    error: "Please select a product type.",
  }),
  quantity: z.string().trim().max(80).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short message about your needs.")
    .max(2000),
  consent: z.literal(true, {
    error: "Please confirm you agree to be contacted.",
  }),
  /** Honeypot — bots fill this; humans leave it empty */
  hp_field: z.string().optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
