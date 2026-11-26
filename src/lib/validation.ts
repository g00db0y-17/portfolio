import { z } from 'zod';

export const SERVICE_OPTIONS = [
  'AI Solutions',
  'Video Editing',
  'Digital Marketing',
  'Virtual Assistance',
  'Web Development',
  'Multiple Services / Consultation',
] as const;

export const BUDGET_OPTIONS = [
  'Prefer not to specify',
  'Under $500',
  '$500 – $1,500',
  '$1,500 – $3,500',
  '$3,500+',
] as const;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email address is too long.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please provide a short subject line.')
    .max(150, 'Subject must be 150 characters or fewer.'),
  serviceRequired: z.enum(SERVICE_OPTIONS, {
    message: 'Please select the service you need.',
  }),
  projectBudget: z.string().trim().max(60).optional(),
  message: z
    .string()
    .trim()
    .min(15, 'Please share a few details about your project (at least 15 characters).')
    .max(4000, 'Message must be 4,000 characters or fewer.'),
  // Spam honeypot field — real users never populate this
  website: z.string().max(0, 'Invalid submission.').optional(),
  // Timestamp sent when the form mounted for basic bot-speed detection
  formLoadedAt: z.number().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
