import { z } from "zod";

export const contactSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(4000, "Message must be 4000 characters or fewer."),
  name: z
    .string()
    .trim()
    .min(1, "Name is required.")
    .max(120, "Name must be 120 characters or fewer."),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
