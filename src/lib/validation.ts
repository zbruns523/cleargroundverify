// src/lib/validation.ts
import { z } from "zod";

export const RegisterSchema = z.object({
  email: z.string().email().max(320),
  password: z.string().min(6).max(200),
  name: z.string().trim().min(1).max(200).optional().or(z.literal("")),
});

export const LoginSchema = z.object({
  email: z.string().email().max(320),
  password: z.string().min(6).max(200),
});

export const ContactSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().email().max(320),
  message: z.string().trim().min(1).max(5000),
});

export const OrderSafeSchema = z.object({
  plan: z.string().min(1).max(50),
  purpose: z.string().trim().max(200).optional(),
  payer: z.enum(["reviewer", "applicant"]).optional(),
  applicantName: z.string().trim().max(200).optional(),
  applicantEmail: z.string().email().max(320).optional(),
  applicantAddress: z.string().trim().max(500).optional(),
  applicantLast4: z.string().regex(/^\d{4}$/).optional(),
  reviewerEmail: z.string().email().max(320).optional(),
});

export const OrderSensitiveSchema = z.object({
  fullName: z.string().trim().min(1).max(200),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), // ISO date (YYYY-MM-DD)
  ssn: z.string().regex(/^\d{3}-?\d{2}-?\d{4}$/),
  address: z.string().trim().min(1).max(500),
  email: z.string().email().max(320),
  purpose: z.string().trim().max(200).optional(),
  plan: z.string().min(1).max(50).optional(),
});

export const OrderSubmitSchema = z.object({
  safeForDB: OrderSafeSchema,
  sensitiveForVendor: OrderSensitiveSchema,
});