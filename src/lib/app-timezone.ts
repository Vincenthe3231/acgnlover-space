/** Malaysia Standard Time (UTC+8). Use for display and Intl formatting. */
export const APP_TIME_ZONE = "Asia/Kuala_Lumpur" as const;

export function formatInAppTimeZone(
  input: string | number | Date,
  options?: Intl.DateTimeFormatOptions,
): string {
  return new Date(input).toLocaleString("en-MY", {
    timeZone: APP_TIME_ZONE,
    ...options,
  });
}
