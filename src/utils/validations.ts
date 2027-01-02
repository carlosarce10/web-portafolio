import { z } from 'zod';

/** Cada mensaje es una clave de i18next: se traduce al pintarlo. */
export const contactSchema = z.object({
  name: z.string().min(2, 'contact.errors.name'),
  email: z.string().email('contact.errors.email'),
  message: z.string().min(10, 'contact.errors.message'),
});

export type ContactForm = z.infer<typeof contactSchema>;
