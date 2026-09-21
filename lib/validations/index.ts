import { z } from 'zod';
import { BUDGETS, INTERESTS, TRAVELLER_TYPES } from '@/lib/constants';

/* ---------- Trip planner ---------- */
export const plannerSchema = z.object({
  days: z.union([z.literal(3), z.literal(5), z.literal(7), z.literal(14)], {
    errorMap: () => ({ message: 'Choose how long you are travelling' }),
  }),
  budget: z.enum(BUDGETS, { errorMap: () => ({ message: 'Choose a budget' }) }),
  interests: z.array(z.enum(INTERESTS)).min(1, 'Pick at least one interest').max(6),
  travellers: z.enum(TRAVELLER_TYPES, { errorMap: () => ({ message: 'Choose who is travelling' }) }),
});

/* ---------- Auth ---------- */
const emailField = z.string().trim().email('Enter a valid email address');
const passwordField = z.string().min(8, 'Use at least 8 characters');

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Enter your password'),
});

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Enter your name').max(80),
    email: emailField,
    password: passwordField,
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const forgotSchema = z.object({ email: emailField });

export const resetSchema = z
  .object({ password: passwordField, confirmPassword: z.string() })
  .refine((v) => v.password === v.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const profileSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your name').max(80),
});

/* ---------- Reviews ---------- */
export const reviewSchema = z.object({
  destinationSlug: z.string().min(1).max(80),
  rating: z.number().int().min(1, 'Pick a star rating').max(5),
  comment: z.string().trim().min(10, 'Tell us a little more (10+ characters)').max(1000),
});

export const reviewFormSchema = reviewSchema.omit({ destinationSlug: true });

/* ---------- Admin: destination form ---------- */
export const destinationFormSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and dashes'),
  province: z.string().trim().min(2).max(60),
  tagline: z.string().trim().min(2).max(140),
  description: z.string().trim().min(20).max(2000),
  categories: z.string().trim().max(200),
  priceFrom: z.number().int().min(0).max(100000),
  bestTime: z.string().trim().min(2).max(80),
  lat: z.number().min(5).max(11),
  lng: z.number().min(79).max(83),
});

export type PlannerValues = z.infer<typeof plannerSchema>;
export type ReviewFormValues = z.infer<typeof reviewFormSchema>;
export type DestinationFormValues = z.infer<typeof destinationFormSchema>;
