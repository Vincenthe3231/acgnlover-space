export const queryKeys = {
  auth: {
    user: ["auth", "user"] as const,
    profile: ["auth", "profile"] as const,
  },
  telemetry: {
    visit: ["telemetry", "visit"] as const,
  },
} as const;
