import { z } from "zod";

export const passcodeSchema = z
  .string()
  .min(1, "Enter your passcode")
  .max(128, "That passcode is too long");

export const adminSessionStatusSchema = z.object({
  expiresAt: z.coerce.date(),
});

export const adminSessionSchema = adminSessionStatusSchema.extend({
  token: z.string().min(1),
});

export const adminSessionEnvelopeSchema = z.object({
  ok: z.literal(true),
  data: adminSessionSchema,
});

export const adminSessionStatusEnvelopeSchema = z.object({
  ok: z.literal(true),
  data: adminSessionStatusSchema,
});

export const apiErrorSchema = z.object({
  ok: z.literal(false),
  message: z.string(),
});

export type AdminSession = z.infer<typeof adminSessionSchema>;
