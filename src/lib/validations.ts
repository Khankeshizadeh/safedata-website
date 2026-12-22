import { z } from "zod";

/**
 * Contact form schema — shared between client (form) and server (future API).
 * Validation messages are keys into the contactPage.form.errors namespace so
 * the same schema works for both locales.
 */
export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "contactPage.form.errors.fullNameMin"),
  company: z.string().trim().optional().or(z.literal("")),
  email: z
    .string()
    .trim()
    .min(1, "contactPage.form.errors.emailInvalid")
    .email("contactPage.form.errors.emailInvalid"),
  phone: z
    .string()
    .trim()
    .min(1, "contactPage.form.errors.phoneInvalid")
    .regex(
      /^[+\d][\d\s\-()]{5,}$/,
      "contactPage.form.errors.phoneInvalid",
    ),
  serviceCategory: z
    .string()
    .trim()
    .min(1, "contactPage.form.errors.categoryRequired"),
  projectDescription: z
    .string()
    .trim()
    .min(20, "contactPage.form.errors.descriptionMin"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const contactFormDefaultValues: ContactFormValues = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  serviceCategory: "",
  projectDescription: "",
};
