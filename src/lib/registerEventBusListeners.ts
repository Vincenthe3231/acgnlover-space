import { EventTopic, on } from "@/lib/eventBus";

/**
 * Central place for app-wide event subscriptions (keep feature-specific logic in feature modules when possible).
 * Call once from the client root (e.g. Providers) before emitting bootstrap events.
 */
export function registerEventBusListeners(): () => void {
  const unsubs: (() => void)[] = [];

  if (process.env.NODE_ENV === "development") {
    unsubs.push(
      on(EventTopic.appReady, (payload) => {
        console.debug("[eventBus]", EventTopic.appReady, payload);
      }),
    );
  }

  return () => {
    for (const u of unsubs) u();
  };
}
