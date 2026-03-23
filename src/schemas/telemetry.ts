import { z } from "zod";

export const visitTelemetryResponseSchema = z.object({
  ok: z.boolean(),
  recordedAt: z.string().optional(),
  skipped: z.boolean().optional(),
  reason: z.string().optional(),
  error: z.string().optional(),
  ip: z.string().optional(),
});

export type VisitTelemetryResponse = z.infer<typeof visitTelemetryResponseSchema>;
