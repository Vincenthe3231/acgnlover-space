import { visitTelemetryResponseSchema, type VisitTelemetryResponse } from "@/schemas/telemetry";

export async function recordVisit(path: string): Promise<VisitTelemetryResponse> {
  const res = await fetch("/api/telemetry/visit", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path }),
  });

  let json: unknown;
  try {
    json = await res.json();
  } catch {
    throw new Error("Telemetry response not JSON");
  }
  const parsed = visitTelemetryResponseSchema.safeParse(json);
  if (!parsed.success) {
    throw new Error("Invalid telemetry response");
  }
  return parsed.data;
}
